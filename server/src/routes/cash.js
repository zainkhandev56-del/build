const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');


// GET /api/cash — List cash recovery with filters
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { cityId, dateFrom, dateTo, status, page = 1, limit = 15 } = req.query;
    const where = {};
    if (status) where.status = status;

    if (cityId || dateFrom || dateTo) {
      where.voucher = {};
      if (cityId) where.voucher.cityId = parseInt(cityId);
      if (dateFrom || dateTo) {
        where.voucher.voucherDate = {};
        if (dateFrom) where.voucher.voucherDate.gte = new Date(dateFrom);
        if (dateTo) {
          const dTo = new Date(dateTo);
          dTo.setUTCHours(23, 59, 59, 999);
          where.voucher.voucherDate.lte = dTo;
        }
      }
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [total, records] = await prisma.$transaction([
      prisma.cashRecovery.count({ where }),
      prisma.cashRecovery.findMany({
        where,
        include: {
          voucher: { include: { vehicle: true, city: true, bilties: true } },
          payments: { orderBy: { paymentDate: 'desc' } }
        },
        orderBy: { updatedAt: 'desc' },
        skip,
        take,
      })
    ]);

    res.json({
      data: records,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / take)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cash recovery records.' });
  }
});

// PUT /api/cash/:id/payment — Add payment
router.put('/:id/payment', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { amount, paymentDate, paymentMethod, remarks } = req.body;
    const paymentAmount = parseFloat(amount || 0);
    if (paymentAmount <= 0) return res.status(400).json({ error: 'Invalid amount' });

    const record = await prisma.cashRecovery.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!record) return res.status(404).json({ error: 'Record not found.' });

    await prisma.cashPayment.create({
      data: {
        recoveryId: record.id,
        amount: paymentAmount,
        paymentDate: paymentDate ? new Date(paymentDate) : new Date(),
        paymentMethod: paymentMethod || 'CASH',
        remarks: remarks || '',
      }
    });

    const newReceived = parseFloat(record.receivedAmount) + paymentAmount;
    const remaining = parseFloat(record.expectedAmount) - newReceived;
    let status = 'PENDING';
    if (remaining <= 0) status = 'PAID';
    else if (newReceived > 0) status = 'PARTIAL';

    const updated = await prisma.cashRecovery.update({
      where: { id: record.id },
      data: {
        receivedAmount: newReceived,
        remaining: Math.max(0, remaining),
        status,
      },
      include: { 
        voucher: { include: { vehicle: true, city: true } },
        payments: { orderBy: { paymentDate: 'desc' } } 
      },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add payment.' });
  }
});

module.exports = router;
