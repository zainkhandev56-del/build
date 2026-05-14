const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// ─── Rate Lookup ───
async function lookupRate(cityId, itemId, partyId) {
  if (partyId) {
    const party = await prisma.party.findUnique({ where: { id: partyId } });
    if (party && (party.rent > 0 || party.labor > 0)) {
      return { rentRate: party.rent, laborRate: party.labor };
    }
  }
  const generalRate = await prisma.generalRate.findFirst({ where: { cityId, itemId } });
  if (generalRate) return { rentRate: generalRate.rentRate, laborRate: generalRate.laborRate };
  return { rentRate: 0, laborRate: 0 };
}

// GET /api/bilties
router.get('/', async (req, res) => {
  try {
    const { cityId, partyId, dateFrom, dateTo, search, unassigned, page = 1, limit = 15 } = req.query;
    const where = {};
    if (cityId) where.cityId = parseInt(cityId);
    if (partyId) where.partyId = parseInt(partyId);
    if (search) where.biltyNumber = { contains: search };
    if (unassigned === 'true') where.voucherId = null;
    if (dateFrom || dateTo) {
      where.biltyDate = {};
      if (dateFrom) where.biltyDate.gte = new Date(dateFrom);
      if (dateTo) {
        const dTo = new Date(dateTo);
        dTo.setUTCHours(23, 59, 59, 999);
        where.biltyDate.lte = dTo;
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);
    const [total, bilties] = await prisma.$transaction([
      prisma.bilty.count({ where }),
      prisma.bilty.findMany({
        where,
        include: { city: true, party: true, item: true, voucher: true },
        orderBy: { biltyDate: 'desc' },
        skip, take,
      })
    ]);
    res.json({ data: bilties, total, page: parseInt(page), totalPages: Math.ceil(total / take) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bilties.' });
  }
});

// GET /api/bilties/paid — Paid bilties for a date
router.get('/paid', async (req, res) => {
  try {
    const { date } = req.query;
    const where = { isPaid: true };
    if (date) {
      const d = new Date(date);
      const dayStart = new Date(d); dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(d); dayEnd.setHours(23, 59, 59, 999);
      where.biltyDate = { gte: dayStart, lte: dayEnd };
    }
    const bilties = await prisma.bilty.findMany({
      where,
      include: { city: true, party: true, item: true, voucher: true },
      orderBy: { biltyDate: 'desc' },
    });
    res.json({ data: bilties });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch paid bilties.' });
  }
});

// GET /api/bilties/:id
router.get('/:id', async (req, res) => {
  try {
    const bilty = await prisma.bilty.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { city: true, party: true, item: true, voucher: true },
    });
    if (!bilty) return res.status(404).json({ error: 'Bilty not found.' });
    res.json(bilty);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bilty.' });
  }
});

// POST /api/bilties — Create bilty (accepts direct rent/labor override)
router.post('/', async (req, res) => {
  try {
    let { biltyNumber, biltyDate, cityId, partyId, itemId, itemName, quantity, weightQty,
          rent, labor, biltyCharges, tt, advance, commission, subCity, voucherId,
          senderName, isFree, isPaid } = req.body;

    if (!biltyNumber || !cityId || !partyId || !itemId) {
      return res.status(400).json({ error: 'biltyNumber, cityId, partyId, itemId required.' });
    }

    // Same-day bilty number uniqueness check
    const biltyDateObj = biltyDate ? new Date(biltyDate) : new Date();
    const dayStart = new Date(biltyDateObj);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(biltyDateObj);
    dayEnd.setHours(23, 59, 59, 999);

    const duplicate = await prisma.bilty.findFirst({
      where: {
        biltyNumber: biltyNumber,
        biltyDate: { gte: dayStart, lte: dayEnd }
      }
    });
    if (duplicate) {
      return res.status(400).json({ error: `Bilty Number "${biltyNumber}" already used today. Same number can be reused on a different date.` });
    }

    // Auto-calculate rent/labor from rates if not provided
    const item = await prisma.item.findUnique({ where: { id: parseInt(itemId) } });
    if (!item) return res.status(400).json({ error: 'Item not found.' });

    const qty = parseInt(quantity) || 0;
    
    let finalRent = rent !== undefined && rent !== '' ? parseInt(rent) : null;
    let finalLabor = labor !== undefined && labor !== '' ? parseInt(labor) : null;

    // If rent/labor NOT provided by user, auto-calculate
    if (finalRent === null || finalLabor === null) {
      const rate = await lookupRate(parseInt(cityId), parseInt(itemId), parseInt(partyId));
      // Weight-based: weight / 40 * rate. Quantity-based: qty * rate
      const chargeQty = item.chargeBy === 'WEIGHT' ? (qty / 40) : qty;
      if (finalRent === null) finalRent = Math.round((chargeQty * parseInt(rate.rentRate || 0)) / 10) * 10;
      if (finalLabor === null) finalLabor = Math.round((chargeQty * parseInt(rate.laborRate || 0)) / 10) * 10;
    }

    const bilty = await prisma.bilty.create({
      data: {
        biltyNumber,
        biltyDate: biltyDateObj,
        cityId: parseInt(cityId),
        partyId: parseInt(partyId),
        itemId: parseInt(itemId),
        quantity: qty,
        weightQty: parseInt(weightQty) || 0,
        rent: finalRent,
        labor: finalLabor,
        biltyCharges: parseInt(biltyCharges) || 0,
        tt: parseInt(tt) || 0,
        advance: parseInt(advance) || 0,
        commission: parseInt(commission) || 0,
        subCity: subCity || null,
        senderName: senderName || null,
        isFree: isFree === true,
        isPaid: isPaid === true,
        voucherId: voucherId ? parseInt(voucherId) : null,
      },
      include: { city: true, party: true, item: true },
    });

    // Recalc voucher totals after adding bilty
    if (bilty.voucherId) {
      const vBilties = await prisma.bilty.findMany({ where: { voucherId: bilty.voucherId } });
      const v = await prisma.voucher.findUnique({ where: { id: bilty.voucherId } });
      const totals = vBilties.reduce((a, b) => ({
        totalRent: a.totalRent + (b.rent || 0), totalLabor: a.totalLabor + (b.labor || 0),
        totalBiltyCharges: a.totalBiltyCharges + (b.biltyCharges || 0), totalTt: a.totalTt + (b.tt || 0),
        totalAdvance: a.totalAdvance + (b.advance || 0), totalCommission: a.totalCommission + (b.commission || 0),
      }), { totalRent: 0, totalLabor: 0, totalBiltyCharges: 0, totalTt: 0, totalAdvance: 0, totalCommission: 0 });
      const unpaid = vBilties.filter(b => !b.isPaid && !b.isFree);
      const unpaidSum = unpaid.reduce((s, b) => s + (b.rent||0) + (b.labor||0) + (b.biltyCharges||0) + (b.tt||0) + (b.advance||0), 0);
      totals.grandTotal = unpaidSum - (v?.deliveryCharges||0) - (v?.laborTip||0) - (v?.vehicleRent||0);
      await prisma.voucher.update({ where: { id: bilty.voucherId }, data: totals });
    }

    res.status(201).json(bilty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create bilty.' });
  }
});

// PUT /api/bilties/:id — Edit bilty
router.put('/:id', async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });

    const { biltyNumber, quantity, rent, labor, biltyCharges, tt, advance, commission, subCity, partyId, itemId, senderName, isFree, isPaid } = req.body;

    const updateData = {};
    if (biltyNumber !== undefined) updateData.biltyNumber = biltyNumber;
    if (quantity !== undefined) updateData.quantity = parseInt(quantity) || 0;
    if (rent !== undefined) updateData.rent = parseInt(rent) || 0;
    if (labor !== undefined) updateData.labor = parseInt(labor) || 0;
    if (biltyCharges !== undefined) updateData.biltyCharges = parseInt(biltyCharges) || 0;
    if (tt !== undefined) updateData.tt = parseInt(tt) || 0;
    if (advance !== undefined) updateData.advance = parseInt(advance) || 0;
    if (commission !== undefined) updateData.commission = parseInt(commission) || 0;
    if (subCity !== undefined) updateData.subCity = subCity || null;
    if (partyId !== undefined) updateData.partyId = parseInt(partyId);
    if (itemId !== undefined) updateData.itemId = parseInt(itemId);
    if (senderName !== undefined) updateData.senderName = senderName || null;
    if (isFree !== undefined) updateData.isFree = isFree === true;
    if (isPaid !== undefined) updateData.isPaid = isPaid === true;

    const bilty = await prisma.bilty.update({
      where: { id: parseInt(req.params.id) },
      data: updateData,
      include: { city: true, party: true, item: true },
    });
    res.json(bilty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update bilty.' });
  }
});

// PUT /api/bilties/:id/cancel
router.put('/:id/cancel', authMiddleware, adminOnly, async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });
    if (existing.voucherId) return res.status(400).json({ error: 'Cannot cancel bilty while attached to a voucher.' });

    const { cancelReason } = req.body;
    const bilty = await prisma.bilty.update({
      where: { id: existing.id },
      data: { status: 'CANCELLED', cancelReason: cancelReason || 'Cancelled by admin' },
    });
    await logAudit('CANCEL', 'BILTY', existing.id, `Cancelled: ${cancelReason || 'Cancelled by admin'}`, req.user.username);
    res.json(bilty);
  } catch (err) {
    res.status(500).json({ error: 'Failed to cancel bilty.' });
  }
});

// PUT /api/bilties/:id/mark-paid — Toggle bilty paid status
router.put('/:id/mark-paid', async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });

    const bilty = await prisma.bilty.update({
      where: { id: existing.id },
      data: { isPaid: !existing.isPaid },
      include: { city: true, party: true, item: true },
    });
    res.json(bilty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to toggle paid status.' });
  }
});

// PUT /api/bilties/:id/mark-free — Mark bilty as free (zero all values)
router.put('/:id/mark-free', async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });

    const bilty = await prisma.bilty.update({
      where: { id: existing.id },
      data: {
        isFree: true,
        rent: 0, labor: 0, biltyCharges: 0, tt: 0, advance: 0, commission: 0,
      },
      include: { city: true, party: true, item: true },
    });
    res.json(bilty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to mark bilty as free.' });
  }
});

module.exports = router;
