const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// GET /api/vouchers — List vouchers with filters
router.get('/', async (req, res) => {
  try {
    const { cityId, status, dateFrom, dateTo, biltySearch, page = 1, limit = 15 } = req.query;
    const where = {};

    if (cityId) where.cityId = parseInt(cityId);
    if (status) where.status = status;

    // Day close filtering for operator/admin views
    const { dayCloseStatus } = req.query;
    if (dayCloseStatus === 'pending') where.dayClosedAt = null;
    if (dayCloseStatus === 'closed') where.dayClosedAt = { not: null };
    if (dateFrom || dateTo) {
      where.voucherDate = {};
      if (dateFrom) {
        const fp = dateFrom.split('-');
        where.voucherDate.gte = new Date(parseInt(fp[0]), parseInt(fp[1]) - 1, parseInt(fp[2]), 0, 0, 0, 0);
      }
      if (dateTo) {
        const tp = dateTo.split('-');
        where.voucherDate.lte = new Date(parseInt(tp[0]), parseInt(tp[1]) - 1, parseInt(tp[2]), 23, 59, 59, 999);
      }
    }

    // Search vouchers by bilty number
    if (biltySearch) {
      where.bilties = { some: { biltyNumber: { contains: biltySearch } } };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [total, vouchers] = await prisma.$transaction([
      prisma.voucher.count({ where }),
      prisma.voucher.findMany({
        where,
        include: {
          city: true,
          bilties: { include: { party: true, item: true } },
          cashRecovery: true,
        },
        orderBy: { voucherDate: 'desc' },
        skip, take,
      })
    ]);

    res.json({ data: vouchers, total, page: parseInt(page), totalPages: Math.ceil(total / take) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vouchers.' });
  }
});

// GET /api/vouchers/grouped-by-vehicle — Group vouchers by vehicle with totals
// NOTE: Must be BEFORE /:id route to avoid Express matching "grouped-by-vehicle" as an id
router.get('/grouped-by-vehicle', async (req, res) => {
  try {
    const { date, cityId } = req.query;
    const where = {};
    if (cityId) where.cityId = parseInt(cityId);

    // Only show day-closed vouchers for admin grouped view
    where.dayClosedAt = { not: null };

    if (date) {
      // Fix timezone: parse date parts to create local midnight
      const parts = date.split('-');
      const dayStart = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]), 0, 0, 0, 0);
      const dayEnd = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]), 23, 59, 59, 999);
      where.voucherDate = { gte: dayStart, lte: dayEnd };
    }

    const vouchers = await prisma.voucher.findMany({
      where,
      include: {
        city: true,
        bilties: { include: { party: true, item: true } },
        cashRecovery: true,
      },
      orderBy: [{ vehicleNumber: 'asc' }, { id: 'asc' }],
    });

    // Group by vehicle number
    const grouped = {};
    for (const v of vouchers) {
      if (!grouped[v.vehicleNumber]) {
        grouped[v.vehicleNumber] = {
          vehicleNumber: v.vehicleNumber,
          driverName: v.driverName,
          vouchers: [],
          totalRent: 0, totalLabor: 0, totalBiltyCharges: 0,
          totalTt: 0, totalAdvance: 0, totalCommission: 0,
          totalDeliveryCharges: 0, totalVehicleRent: 0,
          grandTotal: 0, biltyCount: 0,
        };
      }
      const g = grouped[v.vehicleNumber];
      g.vouchers.push(v);
      g.totalRent += v.totalRent || 0;
      g.totalLabor += v.totalLabor || 0;
      g.totalBiltyCharges += v.totalBiltyCharges || 0;
      g.totalTt += v.totalTt || 0;
      g.totalAdvance += v.totalAdvance || 0;
      g.totalCommission += v.totalCommission || 0;
      g.totalDeliveryCharges += v.deliveryCharges || 0;
      g.totalVehicleRent += v.vehicleRent || 0;
      g.grandTotal += v.grandTotal || 0;
      g.biltyCount += (v.bilties || []).length;
    }

    res.json({ data: Object.values(grouped) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch grouped vouchers.' });
  }
});

// PUT /api/vouchers/close-day — Mark all today's CLOSED vouchers as day-closed
// NOTE: Must be BEFORE /:id routes
router.put('/close-day', async (req, res) => {
  try {
    const today = new Date();
    const dayStart = new Date(today);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(today);
    dayEnd.setHours(23, 59, 59, 999);

    const result = await prisma.voucher.updateMany({
      where: {
        status: 'CLOSED',
        dayClosedAt: null,
        voucherDate: { gte: dayStart, lte: dayEnd },
      },
      data: { dayClosedAt: new Date() },
    });
    res.json({ success: true, count: result.count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to close day.' });
  }
});

// GET /api/vouchers/:id
router.get('/:id', async (req, res) => {
  try {
    const voucher = await prisma.voucher.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        city: true,
        bilties: {
          include: { party: true, item: true, city: true },
          orderBy: { id: 'asc' },
        },
        cashRecovery: true,
      },
    });
    if (!voucher) return res.status(404).json({ error: 'Voucher not found.' });
    res.json(voucher);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch voucher.' });
  }
});

// POST /api/vouchers — Create voucher
router.post('/', async (req, res) => {
  try {
    const { voucherDate, vehicleNumber, driverName, cityId } = req.body;
    if (!vehicleNumber || !cityId) {
      return res.status(400).json({ error: 'vehicleNumber and cityId required.' });
    }

    const voucher = await prisma.voucher.create({
      data: {
        voucherDate: voucherDate ? new Date(voucherDate) : new Date(),
        vehicleNumber,
        driverName: driverName || null,
        cityId: parseInt(cityId),
        status: 'OPEN',
      },
    });

    // Create cash recovery record
    await prisma.cashRecovery.create({
      data: { voucherId: voucher.id, expectedAmount: 0, receivedAmount: 0, remaining: 0, status: 'PENDING' },
    });

    const result = await prisma.voucher.findUnique({
      where: { id: voucher.id },
      include: { city: true, bilties: { include: { party: true, item: true } }, cashRecovery: true },
    });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create voucher.' });
  }
});

// PUT /api/vouchers/:id — Edit voucher header (vehicle, driver, etc.)
router.put('/:id', async (req, res) => {
  try {
    const { vehicleNumber, driverName, deliveryCharges, laborTip, vehicleRent } = req.body;
    const updateData = {};
    if (vehicleNumber !== undefined) updateData.vehicleNumber = vehicleNumber;
    if (driverName !== undefined) updateData.driverName = driverName;
    if (deliveryCharges !== undefined) updateData.deliveryCharges = parseInt(deliveryCharges) || 0;
    if (laborTip !== undefined) updateData.laborTip = parseInt(laborTip) || 0;
    if (vehicleRent !== undefined) updateData.vehicleRent = parseInt(vehicleRent) || 0;

    await prisma.voucher.update({ where: { id: parseInt(req.params.id) }, data: updateData });
    const updated = await recalcVoucher(parseInt(req.params.id));
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update voucher.' });
  }
});

// PUT /api/vouchers/:id/add-bilties
router.put('/:id/add-bilties', async (req, res) => {
  try {
    const { biltyIds } = req.body;
    const voucherId = parseInt(req.params.id);
    await prisma.bilty.updateMany({
      where: { id: { in: biltyIds }, voucherId: null },
      data: { voucherId },
    });
    const updated = await recalcVoucher(voucherId);
    await prisma.cashRecovery.updateMany({
      where: { voucherId },
      data: { expectedAmount: updated.grandTotal, remaining: updated.grandTotal },
    });
    const result = await prisma.voucher.findUnique({
      where: { id: voucherId },
      include: { city: true, bilties: { include: { party: true, item: true } }, cashRecovery: true },
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add bilties.' });
  }
});

// PUT /api/vouchers/:id/close — Close/lock voucher with deductions
router.put('/:id/close', async (req, res) => {
  try {
    const { deliveryCharges, laborTip, vehicleRent } = req.body;
    const data = { status: 'CLOSED' };
    if (deliveryCharges !== undefined) data.deliveryCharges = parseInt(deliveryCharges) || 0;
    if (laborTip !== undefined) data.laborTip = parseInt(laborTip) || 0;
    if (vehicleRent !== undefined) data.vehicleRent = parseInt(vehicleRent) || 0;

    await prisma.voucher.update({ where: { id: parseInt(req.params.id) }, data });
    const updated = await recalcVoucher(parseInt(req.params.id));
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to close voucher.' });
  }
});

// PUT /api/vouchers/:id/paid — Toggle PAID status
router.put('/:id/paid', async (req, res) => {
  try {
    const voucher = await prisma.voucher.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!voucher) return res.status(404).json({ error: 'Voucher not found.' });

    const updated = await prisma.voucher.update({
      where: { id: parseInt(req.params.id) },
      data: { isPaid: !voucher.isPaid },
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle paid status.' });
  }
});

// PUT /api/vouchers/:id/cancel
router.put('/:id/cancel', authMiddleware, adminOnly, async (req, res) => {
  try {
    const voucherId = parseInt(req.params.id);
    const { cancelReason } = req.body;
    const voucher = await prisma.voucher.update({
      where: { id: voucherId },
      data: { status: 'CANCELLED', cancelReason: cancelReason || 'Cancelled by admin' },
    });
    await prisma.bilty.updateMany({ where: { voucherId }, data: { voucherId: null, status: 'OPEN' } });
    await prisma.cashRecovery.updateMany({ where: { voucherId }, data: { status: 'PENDING', remaining: 0, expectedAmount: 0 } });
    await logAudit('CANCEL', 'VOUCHER', voucherId, `Cancelled: ${cancelReason || 'Cancelled by admin'}`, req.user.username);
    res.json({ success: true, voucher });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel voucher.' });
  }
});

// PUT /api/vouchers/:id/detach-bilties
router.put('/:id/detach-bilties', authMiddleware, adminOnly, async (req, res) => {
  try {
    const voucherId = parseInt(req.params.id);
    const { biltyIds } = req.body;
    if (!biltyIds || biltyIds.length === 0) return res.status(400).json({ error: 'biltyIds required.' });

    await prisma.bilty.updateMany({ where: { id: { in: biltyIds }, voucherId }, data: { voucherId: null, status: 'OPEN' } });
    const updated = await recalcVoucher(voucherId);
    
    const recovery = await prisma.cashRecovery.findUnique({ where: { voucherId } });
    if (recovery) {
      await prisma.cashRecovery.update({
        where: { voucherId },
        data: { expectedAmount: updated.grandTotal, remaining: updated.grandTotal - recovery.receivedAmount }
      });
    }

    await logAudit('DETACH_BILTIES', 'VOUCHER', voucherId, `Detached bilties: ${biltyIds.join(',')}`, req.user.username);
    res.json({ success: true, voucher: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to detach bilties.' });
  }
});

// ─── Recalculate voucher totals ───
async function recalcVoucher(voucherId) {
  const voucher = await prisma.voucher.findUnique({
    where: { id: voucherId },
    include: { city: true },
  });
  if (!voucher) return null;

  const bilties = await prisma.bilty.findMany({ where: { voucherId } });

  // Sum ALL bilties for display totals
  const totals = bilties.reduce(
    (acc, b) => ({
      totalRent: acc.totalRent + (b.rent || 0),
      totalLabor: acc.totalLabor + (b.labor || 0),
      totalBiltyCharges: acc.totalBiltyCharges + (b.biltyCharges || 0),
      totalTt: acc.totalTt + (b.tt || 0),
      totalAdvance: acc.totalAdvance + (b.advance || 0),
      totalCommission: acc.totalCommission + (b.commission || 0),
    }),
    { totalRent: 0, totalLabor: 0, totalBiltyCharges: 0, totalTt: 0, totalAdvance: 0, totalCommission: 0 }
  );

  // For NET amount: exclude PAID bilties and exclude COMMISSION
  const toPayBilties = bilties.filter(b => !b.isPaid && !b.isFree);
  const toPaySum = toPayBilties.reduce((s, b) => s + (b.rent || 0) + (b.labor || 0) + (b.biltyCharges || 0) + (b.tt || 0) + (b.advance || 0), 0);

  // Grand total = toPaySum - deliveryCharges - laborTip - vehicleRent (commission NOT included)
  totals.grandTotal = toPaySum - (voucher.deliveryCharges || 0) - (voucher.laborTip || 0) - (voucher.vehicleRent || 0);

  const updated = await prisma.voucher.update({ where: { id: voucherId }, data: totals });

  // Also update cash recovery expectedAmount
  const recovery = await prisma.cashRecovery.findUnique({ where: { voucherId } });
  if (recovery) {
    const newExpected = Math.max(0, updated.grandTotal);
    const newRemaining = Math.max(0, newExpected - recovery.receivedAmount);
    let status = 'PENDING';
    if (newRemaining <= 0 && recovery.receivedAmount > 0) status = 'PAID';
    else if (recovery.receivedAmount > 0) status = 'PARTIAL';
    await prisma.cashRecovery.update({
      where: { voucherId },
      data: { expectedAmount: newExpected, remaining: newRemaining, status },
    });
  }

  return updated;
}

module.exports = router;
