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
    if (dateFrom || dateTo) {
      where.voucherDate = {};
      if (dateFrom) where.voucherDate.gte = new Date(dateFrom);
      if (dateTo) {
        const dTo = new Date(dateTo);
        dTo.setUTCHours(23, 59, 59, 999);
        where.voucherDate.lte = dTo;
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
router.post('/', authMiddleware, async (req, res) => {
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
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { vehicleNumber, driverName, deliveryCharges, vehicleRent } = req.body;
    const updateData = {};
    if (vehicleNumber !== undefined) updateData.vehicleNumber = vehicleNumber;
    if (driverName !== undefined) updateData.driverName = driverName;
    if (deliveryCharges !== undefined) updateData.deliveryCharges = parseInt(deliveryCharges) || 0;
    if (vehicleRent !== undefined) updateData.vehicleRent = parseInt(vehicleRent) || 0;

    await prisma.voucher.update({ where: { id: parseInt(req.params.id) }, data: updateData });
    const updated = await recalcVoucher(parseInt(req.params.id));
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update voucher.' });
  }
});

// PUT /api/vouchers/:id/add-bilties
router.put('/:id/add-bilties', authMiddleware, async (req, res) => {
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
router.put('/:id/close', authMiddleware, async (req, res) => {
  try {
    const { deliveryCharges, vehicleRent } = req.body;
    const data = { status: 'CLOSED' };
    if (deliveryCharges !== undefined) data.deliveryCharges = parseInt(deliveryCharges) || 0;
    if (vehicleRent !== undefined) data.vehicleRent = parseInt(vehicleRent) || 0;

    await prisma.voucher.update({ where: { id: parseInt(req.params.id) }, data });
    const updated = await recalcVoucher(parseInt(req.params.id));
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to close voucher.' });
  }
});

// PUT /api/vouchers/:id/paid — Toggle PAID status
router.put('/:id/paid', authMiddleware, async (req, res) => {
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
  const voucher = await prisma.voucher.findUnique({ where: { id: voucherId } });
  if (!voucher) return null;

  const bilties = await prisma.bilty.findMany({ where: { voucherId } });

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

  // Advance is ADDED to total. Delivery Charges and Vehicle Rent are SUBTRACTED.
  const sumBeforeDeductions = totals.totalRent + totals.totalLabor + totals.totalBiltyCharges + totals.totalTt + totals.totalCommission + totals.totalAdvance;
  totals.grandTotal = sumBeforeDeductions - (voucher.deliveryCharges || 0) - (voucher.vehicleRent || 0);

  return prisma.voucher.update({ where: { id: voucherId }, data: totals });
}

module.exports = router;
