const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// GET /api/vouchers — List vouchers with filters
router.get('/', async (req, res) => {
  try {
    const { cityId, status, dateFrom, dateTo, page = 1, limit = 15 } = req.query;
    const where = {};

    if (cityId) where.cityId = parseInt(cityId);
    if (status) where.status = status;
    if (dateFrom || dateTo) {
      where.voucherDate = {};
      if (dateFrom) where.voucherDate.gte = new Date(dateFrom);
      if (dateTo) {
        const dTo = new Date(dateTo);
        dTo.setUTCHours(23, 59, 59, 999);
        where.voucherDate.lte = dTo;
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [total, vouchers] = await prisma.$transaction([
      prisma.voucher.count({ where }),
      prisma.voucher.findMany({
        where,
        include: {
          vehicle: true,
          city: true,
          bilties: { include: { party: true, item: true } },
          cashRecovery: true,
        },
        orderBy: { voucherDate: 'desc' },
        skip,
        take,
      })
    ]);

    res.json({
      data: vouchers,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / take)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch vouchers.' });
  }
});

// GET /api/vouchers/:id
router.get('/:id', async (req, res) => {
  try {
    const voucher = await prisma.voucher.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        vehicle: true,
        city: true,
        bilties: {
          include: { party: true, item: true, city: true },
          orderBy: { biltyNumber: 'asc' },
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
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { voucherDate, vehicleId, cityId, biltyIds } = req.body;

    if (!vehicleId || !cityId) {
      return res.status(400).json({ error: 'vehicleId and cityId required.' });
    }

    // Create voucher
    const voucher = await prisma.voucher.create({
      data: {
        voucherDate: voucherDate ? new Date(voucherDate) : new Date(),
        vehicleId,
        cityId,
        status: 'OPEN',
        totalRent: 0,
        totalLabor: 0,
        totalBiltyCharges: 0,
        totalTt: 0,
        totalAdvance: 0,
        grandTotal: 0,
      },
    });

    // Assign bilties if provided
    if (biltyIds && biltyIds.length > 0) {
      await prisma.bilty.updateMany({
        where: { id: { in: biltyIds }, voucherId: null },
        data: { voucherId: voucher.id },
      });
    }

    // Recalculate totals
    const updated = await recalcVoucher(voucher.id);

    // Create initial cash recovery record
    await prisma.cashRecovery.create({
      data: {
        voucherId: updated.id,
        expectedAmount: updated.grandTotal,
        receivedAmount: 0,
        remaining: updated.grandTotal,
        status: 'PENDING',
      },
    });

    const result = await prisma.voucher.findUnique({
      where: { id: updated.id },
      include: {
        vehicle: true, city: true,
        bilties: { include: { party: true, item: true } },
        cashRecovery: true,
      },
    });

    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create voucher.' });
  }
});

// PUT /api/vouchers/:id/add-bilties — Add bilties to existing voucher
router.put('/:id/add-bilties', authMiddleware, async (req, res) => {
  try {
    const { biltyIds } = req.body;
    const voucherId = parseInt(req.params.id);

    await prisma.bilty.updateMany({
      where: { id: { in: biltyIds }, voucherId: null },
      data: { voucherId },
    });

    const updated = await recalcVoucher(voucherId);

    // Update cash recovery
    await prisma.cashRecovery.updateMany({
      where: { voucherId },
      data: { expectedAmount: updated.grandTotal, remaining: updated.grandTotal },
    });

    const result = await prisma.voucher.findUnique({
      where: { id: voucherId },
      include: {
        vehicle: true, city: true,
        bilties: { include: { party: true, item: true } },
        cashRecovery: true,
      },
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add bilties.' });
  }
});

// PUT /api/vouchers/:id/close — Close voucher
router.put('/:id/close', authMiddleware, async (req, res) => {
  try {
    const voucher = await prisma.voucher.update({
      where: { id: parseInt(req.params.id) },
      data: { status: 'CLOSED' },
    });
    res.json(voucher);
  } catch (err) {
    res.status(500).json({ error: 'Failed to close voucher.' });
  }
});

// PUT /api/vouchers/:id/cancel — Cancel voucher (Admin only)
router.put('/:id/cancel', authMiddleware, adminOnly, async (req, res) => {
  try {
    const voucherId = parseInt(req.params.id);
    const { cancelReason } = req.body;

    // 1. Mark voucher as cancelled
    const voucher = await prisma.voucher.update({
      where: { id: voucherId },
      data: { status: 'CANCELLED', cancelReason: cancelReason || 'Cancelled by admin' },
    });

    // 2. Detach all bilties from this voucher and set them to OPEN so they can be reused
    await prisma.bilty.updateMany({
      where: { voucherId },
      data: { voucherId: null, status: 'OPEN' },
    });

    // 3. Mark Cash Recovery as cancelled (if any)
    await prisma.cashRecovery.updateMany({
      where: { voucherId },
      data: { status: 'PENDING', remaining: 0, expectedAmount: 0 },
    });

    await logAudit('CANCEL', 'VOUCHER', voucherId, `Cancelled: ${cancelReason || 'Cancelled by admin'}`, req.user.username);
    res.json({ success: true, voucher });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel voucher.' });
  }
});

// PUT /api/vouchers/:id/detach-bilties — Remove bilties from a voucher (Admin only)
router.put('/:id/detach-bilties', authMiddleware, adminOnly, async (req, res) => {
  try {
    const voucherId = parseInt(req.params.id);
    const { biltyIds } = req.body;

    if (!biltyIds || biltyIds.length === 0) return res.status(400).json({ error: 'biltyIds required.' });

    // Detach bilties
    await prisma.bilty.updateMany({
      where: { id: { in: biltyIds }, voucherId },
      data: { voucherId: null, status: 'OPEN' },
    });

    // Recalculate voucher totals
    const updated = await recalcVoucher(voucherId);

    // Update cash recovery expectations
    await prisma.cashRecovery.updateMany({
      where: { voucherId },
      data: { expectedAmount: updated.grandTotal },
    });
    
    // adjust remaining amount dynamically
    const recovery = await prisma.cashRecovery.findUnique({ where: { voucherId }});
    if (recovery) {
       await prisma.cashRecovery.update({
         where: { voucherId },
         data: { remaining: parseFloat(updated.grandTotal) - parseFloat(recovery.receivedAmount) }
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
  const bilties = await prisma.bilty.findMany({ where: { voucherId } });

  const totals = bilties.reduce(
    (acc, b) => ({
      totalRent: acc.totalRent + parseFloat(b.rent || 0),
      totalLabor: acc.totalLabor + parseFloat(b.labor || 0),
      totalBiltyCharges: acc.totalBiltyCharges + parseFloat(b.biltyCharges || 0),
      totalTt: acc.totalTt + parseFloat(b.tt || 0),
      totalAdvance: acc.totalAdvance + parseFloat(b.advance || 0),
    }),
    { totalRent: 0, totalLabor: 0, totalBiltyCharges: 0, totalTt: 0, totalAdvance: 0 }
  );

  totals.grandTotal = totals.totalRent + totals.totalLabor + totals.totalBiltyCharges + totals.totalTt + totals.totalAdvance;

  return prisma.voucher.update({
    where: { id: voucherId },
    data: totals,
  });
}

module.exports = router;
