const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// ─── Rate Lookup (same as rates.js) ───
async function lookupRate(cityId, itemId, partyId) {
  if (partyId) {
    const partyRate = await prisma.partyRate.findFirst({
      where: { partyId, cityId, itemId },
    });
    if (partyRate) return { rentRate: partyRate.rentRate, laborRate: partyRate.laborRate };
  }
  const generalRate = await prisma.generalRate.findFirst({
    where: { cityId, itemId },
  });
  if (generalRate) return { rentRate: generalRate.rentRate, laborRate: generalRate.laborRate };
  return { rentRate: 0, laborRate: 0 };
}

// GET /api/bilties — List bilties with filters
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
        skip,
        take,
      })
    ]);

    res.json({
      data: bilties,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / take)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bilties.' });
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

// POST /api/bilties — Create bilty with auto-calculated rent & labor
router.post('/', async (req, res) => {
  try {
    const { biltyNumber, biltyDate, cityId, partyId, itemId, quantity, weight, biltyCharges, tt, advance } = req.body;

    if (!biltyNumber || !cityId || !partyId || !itemId) {
      return res.status(400).json({ error: 'biltyNumber, cityId, partyId, itemId required.' });
    }

    // Lookup rate and calculate
    const rate = await lookupRate(cityId, itemId, partyId);
    const item = await prisma.item.findUnique({ where: { id: itemId } });

    let calculatedRent = 0;
    let calculatedLabor = 0;
    const chargeQty = item.chargeBy === 'WEIGHT' ? (weight || 0) : (quantity || 0);

    calculatedRent = parseFloat((chargeQty * parseFloat(rate.rentRate)).toFixed(2));
    calculatedLabor = parseFloat((chargeQty * parseFloat(rate.laborRate)).toFixed(2));

    const bilty = await prisma.bilty.create({
      data: {
        biltyNumber,
        biltyDate: biltyDate ? new Date(biltyDate) : new Date(),
        cityId,
        partyId,
        itemId,
        quantity: quantity || 0,
        weight: weight || null,
        rent: calculatedRent,
        labor: calculatedLabor,
        biltyCharges: biltyCharges || 0,
        tt: tt || 0,
        advance: advance || 0,
      },
      include: { city: true, party: true, item: true },
    });

    res.status(201).json(bilty);
  } catch (err) {
    console.error(err);
    if (err.code === 'P2002') return res.status(400).json({ error: 'Bilty Number already exists.' });
    res.status(500).json({ error: 'Failed to create bilty.' });
  }
});

// PUT /api/bilties/:id — Edit bilty (only if not assigned to voucher, unless Admin)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });
    if (existing.voucherId && req.user.role !== 'ADMIN') {
      return res.status(400).json({ error: 'Cannot edit bilty already assigned to a voucher.' });
    }

    const { biltyNumber, biltyDate, cityId, partyId, itemId, quantity, weight, biltyCharges, tt, advance } = req.body;

    // Recalculate if rate-relevant fields changed
    const cId = cityId || existing.cityId;
    const pId = partyId || existing.partyId;
    const iId = itemId || existing.itemId;
    const rate = await lookupRate(cId, iId, pId);
    const item = await prisma.item.findUnique({ where: { id: iId } });
    const qty = quantity !== undefined ? quantity : existing.quantity;
    const wt = weight !== undefined ? weight : existing.weight;
    const chargeQty = item.chargeBy === 'WEIGHT' ? (wt || 0) : (qty || 0);

    const bilty = await prisma.bilty.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(biltyNumber !== undefined && { biltyNumber }),
        ...(biltyDate !== undefined && { biltyDate: new Date(biltyDate) }),
        ...(cityId !== undefined && { cityId }),
        ...(partyId !== undefined && { partyId }),
        ...(itemId !== undefined && { itemId }),
        ...(quantity !== undefined && { quantity }),
        ...(weight !== undefined && { weight }),
        rent: parseFloat((chargeQty * parseFloat(rate.rentRate)).toFixed(2)),
        labor: parseFloat((chargeQty * parseFloat(rate.laborRate)).toFixed(2)),
        ...(biltyCharges !== undefined && { biltyCharges }),
        ...(tt !== undefined && { tt }),
        ...(advance !== undefined && { advance }),
      },
      include: { city: true, party: true, item: true },
    });

    res.json(bilty);
  } catch (err) {
    console.error(err);
    if (err.code === 'P2002') return res.status(400).json({ error: 'Bilty Number already exists.' });
    res.status(500).json({ error: 'Failed to update bilty.' });
  }
});

// PUT /api/bilties/:id/cancel — Cancel bilty (Admin only)
router.put('/:id/cancel', authMiddleware, adminOnly, async (req, res) => {
  try {
    const existing = await prisma.bilty.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!existing) return res.status(404).json({ error: 'Bilty not found.' });
    if (existing.voucherId) {
      return res.status(400).json({ error: 'Cannot cancel bilty while attached to a voucher. Detach it first.' });
    }

    const { cancelReason } = req.body;
    const bilty = await prisma.bilty.update({
      where: { id: existing.id },
      data: { status: 'CANCELLED', cancelReason: cancelReason || 'Cancelled by admin' },
    });
    await logAudit('CANCEL', 'BILTY', existing.id, `Cancelled: ${cancelReason || 'Cancelled by admin'}`, req.user.username);
    res.json(bilty);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel bilty.' });
  }
});

module.exports = router;
