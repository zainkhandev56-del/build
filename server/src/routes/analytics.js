const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// Helper: build date filter for voucher
function buildDateFilter(dateFrom, dateTo) {
  const filter = {};
  if (dateFrom) filter.gte = new Date(dateFrom);
  if (dateTo) {
    const d = new Date(dateTo);
    d.setUTCHours(23, 59, 59, 999);
    filter.lte = d;
  }
  return Object.keys(filter).length > 0 ? filter : undefined;
}

// GET /api/analytics/summary — KPI cards
router.get('/summary', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId } = req.query;
    const voucherWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) voucherWhere.voucherDate = dateFilter;
    if (cityId) voucherWhere.cityId = parseInt(cityId);

    const vouchers = await prisma.voucher.findMany({ where: voucherWhere });
    const biltyCount = await prisma.bilty.count({
      where: {
        voucher: voucherWhere,
        status: { not: 'CANCELLED' },
      },
    });

    const totalRevenue = vouchers.reduce((s, v) => s + (v.grandTotal || 0), 0);
    const totalRent = vouchers.reduce((s, v) => s + (v.totalRent || 0), 0);
    const totalLabor = vouchers.reduce((s, v) => s + (v.totalLabor || 0), 0);

    // Cash recovery
    const recoveries = await prisma.cashRecovery.findMany({
      where: { voucher: voucherWhere },
    });
    const totalExpected = recoveries.reduce((s, r) => s + (r.expectedAmount || 0), 0);
    const totalReceived = recoveries.reduce((s, r) => s + (r.receivedAmount || 0), 0);
    const totalPending = recoveries.reduce((s, r) => s + (r.remaining || 0), 0);
    const recoveryRate = totalExpected > 0 ? Math.round((totalReceived / totalExpected) * 100) : 0;

    const activeCities = await prisma.city.count({ where: { isActive: true } });

    res.json({
      totalRevenue, totalRent, totalLabor,
      totalVouchers: vouchers.length,
      totalBilties: biltyCount,
      recoveryRate, totalPending, totalExpected, totalReceived,
      activeCities,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load summary.' });
  }
});

// GET /api/analytics/revenue-trend — Area/Line chart
router.get('/revenue-trend', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId, groupBy = 'day' } = req.query;
    const voucherWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) voucherWhere.voucherDate = dateFilter;
    if (cityId) voucherWhere.cityId = parseInt(cityId);

    const vouchers = await prisma.voucher.findMany({
      where: voucherWhere,
      orderBy: { voucherDate: 'asc' },
    });

    // Group by date
    const grouped = {};
    vouchers.forEach(v => {
      const d = new Date(v.voucherDate);
      let key;
      if (groupBy === 'month') key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      else if (groupBy === 'week') {
        const weekStart = new Date(d);
        weekStart.setDate(d.getDate() - d.getDay());
        key = weekStart.toISOString().split('T')[0];
      } else {
        key = d.toISOString().split('T')[0];
      }
      if (!grouped[key]) grouped[key] = { date: key, revenue: 0, rent: 0, labor: 0, vouchers: 0 };
      grouped[key].revenue += v.grandTotal || 0;
      grouped[key].rent += v.totalRent || 0;
      grouped[key].labor += v.totalLabor || 0;
      grouped[key].vouchers++;
    });

    res.json({ data: Object.values(grouped) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load revenue trend.' });
  }
});

// GET /api/analytics/city-profit — Bar chart
router.get('/city-profit', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo } = req.query;
    const voucherWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) voucherWhere.voucherDate = dateFilter;

    const vouchers = await prisma.voucher.findMany({
      where: voucherWhere,
      include: { city: true },
    });

    const cityMap = {};
    vouchers.forEach(v => {
      const name = v.city?.name || 'Unknown';
      if (!cityMap[name]) cityMap[name] = { city: name, rent: 0, labor: 0, delivery: 0, vehicleRent: 0, net: 0, vouchers: 0 };
      cityMap[name].rent += v.totalRent || 0;
      cityMap[name].labor += v.totalLabor || 0;
      cityMap[name].delivery += v.deliveryCharges || 0;
      cityMap[name].vehicleRent += v.vehicleRent || 0;
      cityMap[name].net += v.grandTotal || 0;
      cityMap[name].vouchers++;
    });

    res.json({ data: Object.values(cityMap).sort((a, b) => b.net - a.net) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load city profit.' });
  }
});

// GET /api/analytics/party-performance — Top parties + inactive
router.get('/party-performance', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId, inactiveDays } = req.query;
    const biltyWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) biltyWhere.biltyDate = dateFilter;
    if (cityId) biltyWhere.cityId = parseInt(cityId);

    const bilties = await prisma.bilty.findMany({
      where: biltyWhere,
      include: { party: true, city: true },
    });

    const partyMap = {};
    bilties.forEach(b => {
      const pid = b.partyId;
      if (!partyMap[pid]) partyMap[pid] = {
        partyId: pid, name: b.party?.name || 'Unknown', city: b.city?.name || '',
        totalRent: 0, totalLabor: 0, totalBilties: 0, lastActive: null,
      };
      partyMap[pid].totalRent += b.rent || 0;
      partyMap[pid].totalLabor += b.labor || 0;
      partyMap[pid].totalBilties++;
      const bd = new Date(b.biltyDate);
      if (!partyMap[pid].lastActive || bd > partyMap[pid].lastActive) partyMap[pid].lastActive = bd;
    });

    let parties = Object.values(partyMap).sort((a, b) => b.totalRent - a.totalRent);

    // Inactive parties filter
    if (inactiveDays) {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - parseInt(inactiveDays));
      // Get all parties and find those not in active list or last active before cutoff
      const allParties = await prisma.party.findMany({ include: { city: true } });
      const inactive = allParties.filter(p => {
        const entry = partyMap[p.id];
        return !entry || (entry.lastActive && entry.lastActive < cutoff);
      }).map(p => ({
        partyId: p.id, name: p.name, city: p.city?.name || '',
        totalRent: partyMap[p.id]?.totalRent || 0,
        totalBilties: partyMap[p.id]?.totalBilties || 0,
        lastActive: partyMap[p.id]?.lastActive || null,
        daysSinceActive: partyMap[p.id]?.lastActive ? Math.floor((new Date() - partyMap[p.id].lastActive) / 86400000) : null,
      }));
      return res.json({ topParties: parties.slice(0, 10), inactiveParties: inactive });
    }

    res.json({ topParties: parties.slice(0, 10), inactiveParties: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load party performance.' });
  }
});

// GET /api/analytics/billing-composition — Pie chart
router.get('/billing-composition', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId } = req.query;
    const voucherWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) voucherWhere.voucherDate = dateFilter;
    if (cityId) voucherWhere.cityId = parseInt(cityId);

    const vouchers = await prisma.voucher.findMany({ where: voucherWhere });
    const totals = vouchers.reduce((acc, v) => ({
      rent: acc.rent + (v.totalRent || 0),
      labor: acc.labor + (v.totalLabor || 0),
      biltyCharges: acc.biltyCharges + (v.totalBiltyCharges || 0),
      tt: acc.tt + (v.totalTt || 0),
      commission: acc.commission + (v.totalCommission || 0),
      advance: acc.advance + (v.totalAdvance || 0),
    }), { rent: 0, labor: 0, biltyCharges: 0, tt: 0, commission: 0, advance: 0 });

    const data = [
      { name: 'Rent', value: totals.rent, color: '#6366f1' },
      { name: 'Labor', value: totals.labor, color: '#f59e0b' },
      { name: 'Bilty Charges', value: totals.biltyCharges, color: '#22c55e' },
      { name: 'TT', value: totals.tt, color: '#ec4899' },
      { name: 'Commission', value: totals.commission, color: '#0ea5e9' },
      { name: 'Advance', value: totals.advance, color: '#a855f7' },
    ].filter(d => d.value > 0);

    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load billing composition.' });
  }
});

// GET /api/analytics/item-breakdown — Pie chart
router.get('/item-breakdown', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId } = req.query;
    const biltyWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) biltyWhere.biltyDate = dateFilter;
    if (cityId) biltyWhere.cityId = parseInt(cityId);

    const bilties = await prisma.bilty.findMany({
      where: biltyWhere,
      include: { item: true },
    });

    const itemMap = {};
    bilties.forEach(b => {
      const name = b.item?.name || 'Unknown';
      if (!itemMap[name]) itemMap[name] = { name, quantity: 0, rent: 0, count: 0 };
      itemMap[name].quantity += b.quantity || 0;
      itemMap[name].rent += b.rent || 0;
      itemMap[name].count++;
    });

    const colors = ['#6366f1', '#f59e0b', '#22c55e', '#ec4899', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];
    const data = Object.values(itemMap).sort((a, b) => b.rent - a.rent).map((d, i) => ({ ...d, color: colors[i % colors.length] }));

    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load item breakdown.' });
  }
});

// GET /api/analytics/recovery-status — Donut chart
router.get('/recovery-status', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId } = req.query;
    const voucherWhere = { status: { not: 'CANCELLED' } };
    const dateFilter = buildDateFilter(dateFrom, dateTo);
    if (dateFilter) voucherWhere.voucherDate = dateFilter;
    if (cityId) voucherWhere.cityId = parseInt(cityId);

    const recoveries = await prisma.cashRecovery.findMany({
      include: { voucher: { include: { city: true } } },
    });

    // Filter by date/city in JS (avoid Prisma relation filter issues)
    let filtered = recoveries;
    if (cityId) filtered = filtered.filter(r => r.voucher?.cityId === parseInt(cityId));
    if (dateFrom) { const df = new Date(dateFrom); filtered = filtered.filter(r => new Date(r.voucher?.voucherDate) >= df); }
    if (dateTo) { const dt = new Date(dateTo); dt.setUTCHours(23,59,59,999); filtered = filtered.filter(r => new Date(r.voucher?.voucherDate) <= dt); }

    const statusCounts = { PENDING: 0, PARTIAL: 0, PAID: 0 };
    const statusAmounts = { PENDING: 0, PARTIAL: 0, PAID: 0 };
    filtered.forEach(r => {
      statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
      statusAmounts[r.status] = (statusAmounts[r.status] || 0) + (r.expectedAmount || 0);
    });

    const data = [
      { name: 'Pending', value: statusCounts.PENDING, amount: statusAmounts.PENDING, color: '#ef4444' },
      { name: 'Partial', value: statusCounts.PARTIAL, amount: statusAmounts.PARTIAL, color: '#f59e0b' },
      { name: 'Paid', value: statusCounts.PAID, amount: statusAmounts.PAID, color: '#22c55e' },
    ].filter(d => d.value > 0);

    res.json({ data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load recovery status.' });
  }
});

// GET /api/analytics/profit-breakdown — Profit broken down by component (rent, labor, bb, tt) with day-wise data
router.get('/profit-breakdown', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId, groupBy = 'day' } = req.query;
    const where = { status: 'CLOSED' };
    if (cityId) where.cityId = parseInt(cityId);
    if (dateFrom || dateTo) {
      where.voucherDate = {};
      if (dateFrom) where.voucherDate.gte = new Date(dateFrom);
      if (dateTo) { const d = new Date(dateTo); d.setHours(23,59,59,999); where.voucherDate.lte = d; }
    }
    const vouchers = await prisma.voucher.findMany({ where, include: { city: true }, orderBy: { voucherDate: 'asc' } });

    // Totals
    let totalRent = 0, totalLabor = 0, totalBB = 0, totalTT = 0, totalAdvance = 0, totalDelivery = 0, totalVehicleRent = 0, totalCommission = 0;
    vouchers.forEach(v => {
      totalRent += v.totalRent || 0;
      totalLabor += v.totalLabor || 0;
      totalBB += v.totalBiltyCharges || 0;
      totalTT += v.totalTt || 0;
      totalAdvance += v.totalAdvance || 0;
      totalDelivery += v.deliveryCharges || 0;
      totalVehicleRent += v.vehicleRent || 0;
      totalCommission += v.totalCommission || 0;
    });
    const totalProfit = totalRent + totalLabor + totalBB + totalTT + totalAdvance - totalDelivery - totalVehicleRent - totalCommission;

    // Group by date
    const groups = {};
    vouchers.forEach(v => {
      const d = new Date(v.voucherDate);
      let key;
      if (groupBy === 'week') { const w = new Date(d); w.setDate(w.getDate() - w.getDay()); key = w.toISOString().split('T')[0]; }
      else if (groupBy === 'month') { key = d.toISOString().slice(0, 7); }
      else if (groupBy === 'year') { key = String(d.getFullYear()); }
      else { key = d.toISOString().split('T')[0]; }
      if (!groups[key]) groups[key] = { date: key, rent: 0, labor: 0, bb: 0, tt: 0, advance: 0, delivery: 0, vehicleRent: 0, commission: 0, profit: 0 };
      const g = groups[key];
      g.rent += v.totalRent || 0;
      g.labor += v.totalLabor || 0;
      g.bb += v.totalBiltyCharges || 0;
      g.tt += v.totalTt || 0;
      g.advance += v.totalAdvance || 0;
      g.delivery += v.deliveryCharges || 0;
      g.vehicleRent += v.vehicleRent || 0;
      g.commission += v.totalCommission || 0;
      g.profit = g.rent + g.labor + g.bb + g.tt + g.advance - g.delivery - g.vehicleRent - g.commission;
    });

    const trend = Object.values(groups);
    // Add % change
    for (let i = 1; i < trend.length; i++) {
      const prev = trend[i - 1].profit;
      trend[i].change = prev > 0 ? Math.round(((trend[i].profit - prev) / prev) * 100) : 0;
    }

    res.json({ totals: { totalRent, totalLabor, totalBB, totalTT, totalAdvance, totalDelivery, totalVehicleRent, totalCommission, totalProfit }, trend });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed' }); }
});

// GET /api/analytics/bilty-analytics — Bilty consumption data
router.get('/bilty-analytics', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId, groupBy = 'day' } = req.query;
    const where = { status: { not: 'CANCELLED' } };
    if (cityId) where.cityId = parseInt(cityId);
    if (dateFrom || dateTo) {
      where.biltyDate = {};
      if (dateFrom) where.biltyDate.gte = new Date(dateFrom);
      if (dateTo) { const d = new Date(dateTo); d.setHours(23,59,59,999); where.biltyDate.lte = d; }
    }
    const bilties = await prisma.bilty.findMany({ where, include: { city: true, item: true }, orderBy: { biltyDate: 'asc' } });

    const total = bilties.length;

    // City-wise share
    const cityShare = {};
    bilties.forEach(b => {
      const cn = b.city?.name || 'Unknown';
      if (!cityShare[cn]) cityShare[cn] = { city: cn, count: 0, rent: 0, labor: 0 };
      cityShare[cn].count++;
      cityShare[cn].rent += b.rent || 0;
      cityShare[cn].labor += b.labor || 0;
    });
    const cityData = Object.values(cityShare).sort((a, b) => b.count - a.count);

    // Trend grouped by date
    const groups = {};
    bilties.forEach(b => {
      const d = new Date(b.biltyDate);
      let key;
      if (groupBy === 'week') { const w = new Date(d); w.setDate(w.getDate() - w.getDay()); key = w.toISOString().split('T')[0]; }
      else if (groupBy === 'month') { key = d.toISOString().slice(0, 7); }
      else if (groupBy === 'year') { key = String(d.getFullYear()); }
      else { key = d.toISOString().split('T')[0]; }
      if (!groups[key]) groups[key] = { date: key, count: 0, rent: 0, labor: 0 };
      groups[key].count++;
      groups[key].rent += b.rent || 0;
      groups[key].labor += b.labor || 0;
    });
    const trend = Object.values(groups);
    for (let i = 1; i < trend.length; i++) {
      const prev = trend[i - 1].count;
      trend[i].change = prev > 0 ? Math.round(((trend[i].count - prev) / prev) * 100) : 0;
    }

    res.json({ total, cityData, trend });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed' }); }
});

// GET /api/analytics/city-drill — City → Item → Party drill-down
router.get('/city-drill', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, cityId, itemId } = req.query;
    const where = { status: { not: 'CANCELLED' } };
    if (cityId) where.cityId = parseInt(cityId);
    if (itemId) where.itemId = parseInt(itemId);
    if (dateFrom || dateTo) {
      where.biltyDate = {};
      if (dateFrom) where.biltyDate.gte = new Date(dateFrom);
      if (dateTo) { const d = new Date(dateTo); d.setHours(23,59,59,999); where.biltyDate.lte = d; }
    }
    const bilties = await prisma.bilty.findMany({ where, include: { city: true, item: true, party: true } });

    // If no cityId, return city-level summary
    if (!cityId) {
      const cities = {};
      bilties.forEach(b => {
        const cn = b.city?.name || 'Unknown';
        const cid = b.cityId;
        if (!cities[cid]) cities[cid] = { cityId: cid, city: cn, profit: 0, bilties: 0, rent: 0, labor: 0, bb: 0, tt: 0 };
        cities[cid].profit += (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0);
        cities[cid].bilties++;
        cities[cid].rent += b.rent || 0;
        cities[cid].labor += b.labor || 0;
        cities[cid].bb += b.biltyCharges || 0;
        cities[cid].tt += b.tt || 0;
      });
      return res.json({ level: 'city', data: Object.values(cities).sort((a, b) => b.profit - a.profit) });
    }

    // If cityId but no itemId, return item-level for that city
    if (!itemId) {
      const items = {};
      bilties.forEach(b => {
        const in_ = b.item?.name || 'Unknown';
        const iid = b.itemId;
        if (!items[iid]) items[iid] = { itemId: iid, item: in_, profit: 0, bilties: 0, rent: 0, labor: 0 };
        items[iid].profit += (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0);
        items[iid].bilties++;
        items[iid].rent += b.rent || 0;
        items[iid].labor += b.labor || 0;
      });
      return res.json({ level: 'item', data: Object.values(items).sort((a, b) => b.profit - a.profit) });
    }

    // If both, return top parties for that city+item
    const parties = {};
    bilties.forEach(b => {
      const pn = b.party?.name || 'Unknown';
      const pid = b.partyId;
      if (!parties[pid]) parties[pid] = { partyId: pid, party: pn, profit: 0, bilties: 0, rent: 0, labor: 0, type: b.party?.partyType || 'RECEIVER' };
      parties[pid].profit += (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0);
      parties[pid].bilties++;
      parties[pid].rent += b.rent || 0;
      parties[pid].labor += b.labor || 0;
    });
    res.json({ level: 'party', data: Object.values(parties).sort((a, b) => b.profit - a.profit) });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed' }); }
});

// GET /api/analytics/inactive-detail — Inactive party with average period
router.get('/inactive-detail', authMiddleware, async (req, res) => {
  try {
    const { cityId } = req.query;
    const where = {};
    if (cityId) where.cityId = parseInt(cityId);

    // Get all parties with their bilties
    const parties = await prisma.party.findMany({
      where,
      include: { city: true, item: true }
    });

    const result = [];
    for (const p of parties) {
      const bilties = await prisma.bilty.findMany({
        where: { partyId: p.id, status: { not: 'CANCELLED' } },
        orderBy: { biltyDate: 'asc' },
        select: { biltyDate: true, rent: true, labor: true }
      });
      if (bilties.length < 2) continue;

      // Calculate average gap between entries
      let totalGap = 0;
      for (let i = 1; i < bilties.length; i++) {
        const gap = (new Date(bilties[i].biltyDate) - new Date(bilties[i-1].biltyDate)) / (1000 * 60 * 60 * 24);
        totalGap += gap;
      }
      const avgPeriod = Math.round(totalGap / (bilties.length - 1));
      const lastDate = new Date(bilties[bilties.length - 1].biltyDate);
      const daysSinceLast = Math.floor((new Date() - lastDate) / (1000 * 60 * 60 * 24));
      const isOverdue = daysSinceLast > avgPeriod;
      const totalRent = bilties.reduce((s, b) => s + (b.rent || 0), 0);

      result.push({
        partyId: p.id, name: p.name, city: p.city?.name, item: p.item?.name,
        type: p.partyType, totalBilties: bilties.length, avgPeriod, daysSinceLast,
        isOverdue, lastDate: lastDate.toISOString(), totalRent,
        entries: bilties.slice(-10).map(b => ({ date: b.biltyDate, rent: b.rent, labor: b.labor }))
      });
    }

    // Sort: overdue first, then by days since last
    result.sort((a, b) => (b.isOverdue ? 1 : 0) - (a.isOverdue ? 1 : 0) || b.daysSinceLast - a.daysSinceLast);
    res.json({ data: result });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed' }); }
});

module.exports = router;
