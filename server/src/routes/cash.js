const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');


// GET /api/cash — List cash recovery with filters
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { cityId, dateFrom, dateTo, status, page = 1, limit = 15 } = req.query;
    const where = {};
    if (status) where.status = status;

    // Fetch all records and filter in JS to avoid Prisma relation filter issues with SQLite
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    let allRecords = await prisma.cashRecovery.findMany({
      include: {
        voucher: { include: { city: true, bilties: true } },
      },
    });

    // Load payments separately to avoid Prisma relation issues
    for (const r of allRecords) {
      try {
        r.payments = await prisma.cashPayment.findMany({
          where: { recoveryId: r.id },
          orderBy: { paymentDate: 'desc' },
        });
      } catch { r.payments = []; }
    }

    // Apply filters in JS
    if (status) allRecords = allRecords.filter(r => r.status === status);
    if (cityId) allRecords = allRecords.filter(r => r.voucher?.cityId === parseInt(cityId));
    if (dateFrom) {
      const df = new Date(dateFrom);
      allRecords = allRecords.filter(r => r.voucher?.voucherDate && new Date(r.voucher.voucherDate) >= df);
    }
    if (dateTo) {
      const dt = new Date(dateTo);
      dt.setUTCHours(23, 59, 59, 999);
      allRecords = allRecords.filter(r => r.voucher?.voucherDate && new Date(r.voucher.voucherDate) <= dt);
    }

    const total = allRecords.length;
    const records = allRecords.slice(skip, skip + take);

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

// GET /api/cash/by-city — Aggregated cash recovery by city
router.get('/by-city', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo } = req.query;
    const voucherWhere = {};
    if (dateFrom || dateTo) {
      voucherWhere.voucherDate = {};
      if (dateFrom) voucherWhere.voucherDate.gte = new Date(dateFrom);
      if (dateTo) {
        const dTo = new Date(dateTo);
        dTo.setUTCHours(23, 59, 59, 999);
        voucherWhere.voucherDate.lte = dTo;
      }
    }

    let records = await prisma.cashRecovery.findMany({
      include: { voucher: { include: { city: true } } },
    });

    // Apply date filters in JS
    if (dateFrom) {
      const df = new Date(dateFrom);
      records = records.filter(r => r.voucher?.voucherDate && new Date(r.voucher.voucherDate) >= df);
    }
    if (dateTo) {
      const dt = new Date(dateTo);
      dt.setUTCHours(23, 59, 59, 999);
      records = records.filter(r => r.voucher?.voucherDate && new Date(r.voucher.voucherDate) <= dt);
    }

    // Group by city
    const cityMap = {};
    for (const r of records) {
      const city = r.voucher?.city;
      if (!city) continue;
      if (!cityMap[city.id]) {
        cityMap[city.id] = {
          cityId: city.id,
          cityName: city.name,
          totalExpected: 0,
          totalReceived: 0,
          totalPending: 0,
          voucherCount: 0,
          pendingCount: 0,
          partialCount: 0,
          paidCount: 0,
        };
      }
      const c = cityMap[city.id];
      c.totalExpected += r.expectedAmount || 0;
      c.totalReceived += r.receivedAmount || 0;
      c.totalPending += r.remaining || 0;
      c.voucherCount++;
      if (r.status === 'PENDING') c.pendingCount++;
      if (r.status === 'PARTIAL') c.partialCount++;
      if (r.status === 'PAID') c.paidCount++;
    }

    res.json({ data: Object.values(cityMap) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cash by city.' });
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
        voucher: { include: { city: true } },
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
