const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');


// GET /api/items
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const whereClause = req.query.all ? {} : { isActive: true };

    if (req.query.paginate === 'false') {
      const items = await prisma.item.findMany({
        where: whereClause,
        include: { subItems: true },
        orderBy: { name: 'asc' },
      });
      return res.json({ data: items, total: items.length, page: 1, limit: items.length });
    }

    const [data, total] = await Promise.all([
      prisma.item.findMany({
        where: whereClause,
        include: { subItems: true },
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.item.count({ where: whereClause })
    ]);
    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items.' });
  }
});

// POST /api/items — Create item (find-or-create for on-the-fly usage)
router.post('/', async (req, res) => {
  try {
    let { name, chargeBy } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Item name required.' });
    name = name.trim();
    if (!chargeBy) chargeBy = 'QTY'; // Default to QTY for on-the-fly creation

    // Case-insensitive find (SQLite doesn't support mode:'insensitive')
    const allItems = await prisma.item.findMany({ where: { isActive: true } });
    const existing = allItems.find(i => i.name.toLowerCase() === name.toLowerCase());
    if (existing) return res.json(existing); // Return existing silently

    const item = await prisma.item.create({ data: { name, chargeBy } });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item.' });
  }
});

// PUT /api/items/:id (admin)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name, chargeBy, isActive } = req.body;
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Valid item name required.' });
      name = name.trim();
    }

    const item = await prisma.item.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(name !== undefined && { name }),
        ...(chargeBy !== undefined && { chargeBy }),
        ...(isActive !== undefined && { isActive }),
      },
    });
    const changes = [];
    if (name !== undefined) changes.push(`Name changed to ${name}`);
    if (chargeBy !== undefined) changes.push(`ChargeBy changed to ${chargeBy}`);
    if (isActive !== undefined) changes.push(`Status changed to ${isActive ? 'Active' : 'Deactive'}`);
    await logAudit('UPDATE', 'ITEM', item.id, changes.join(' | ') || 'Updated details', req.user.username);
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item.' });
  }
});



// GET /api/items/history — Item change history
router.get('/history', authMiddleware, adminOnly, async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      where: { entity: { in: ['ITEM', 'SUB_ITEM'] } },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
    res.json({ data: logs });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch item history.' });
  }
});

module.exports = router;
