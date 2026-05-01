const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// GET /api/expenses — list with filters
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo, category } = req.query;
    const where = {};
    if (category) where.category = category;
    if (dateFrom || dateTo) {
      where.expenseDate = {};
      if (dateFrom) where.expenseDate.gte = new Date(dateFrom);
      if (dateTo) { const d = new Date(dateTo); d.setHours(23,59,59,999); where.expenseDate.lte = d; }
    }
    const expenses = await prisma.expense.findMany({ where, orderBy: { expenseDate: 'desc' } });
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    res.json({ data: expenses, total });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch expenses' }); }
});

// GET /api/expenses/summary — grouped by category
router.get('/summary', authMiddleware, async (req, res) => {
  try {
    const { dateFrom, dateTo } = req.query;
    const where = {};
    if (dateFrom || dateTo) {
      where.expenseDate = {};
      if (dateFrom) where.expenseDate.gte = new Date(dateFrom);
      if (dateTo) { const d = new Date(dateTo); d.setHours(23,59,59,999); where.expenseDate.lte = d; }
    }
    const expenses = await prisma.expense.findMany({ where });
    const byCategory = {};
    expenses.forEach(e => {
      if (!byCategory[e.category]) byCategory[e.category] = { category: e.category, total: 0, count: 0 };
      byCategory[e.category].total += e.amount;
      byCategory[e.category].count++;
    });
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    res.json({ data: Object.values(byCategory), total });
  } catch (err) { res.status(500).json({ error: 'Failed' }); }
});

// POST /api/expenses — create
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { description, amount, icon, category, expenseDate } = req.body;
    if (!description || !amount) return res.status(400).json({ error: 'Description and amount required' });
    const expense = await prisma.expense.create({
      data: {
        description: description.trim(),
        amount: parseInt(amount) || 0,
        icon: icon || 'receipt',
        category: (category || 'general').trim(),
        expenseDate: expenseDate ? new Date(expenseDate) : new Date(),
      }
    });
    res.status(201).json(expense);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to create expense' }); }
});

// DELETE /api/expenses/:id
router.delete('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    await prisma.expense.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Failed to delete expense' }); }
});

module.exports = router;
