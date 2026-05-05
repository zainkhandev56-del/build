const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// GET /api/subitems — List sub-items (optionally filter by itemId)
router.get('/', async (req, res) => {
  try {
    const { itemId } = req.query;
    const where = {};
    if (itemId) where.itemId = parseInt(itemId);

    const subItems = await prisma.subItem.findMany({
      where,
      include: { item: true },
      orderBy: { name: 'asc' },
    });
    res.json({ data: subItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch sub-items.' });
  }
});

// POST /api/subitems — Create sub-item
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, itemId } = req.body;
    if (!name || !itemId) return res.status(400).json({ error: 'name and itemId required.' });

    // Check duplicate (SQLite doesn't support mode:'insensitive')
    const allForItem = await prisma.subItem.findMany({ where: { itemId: parseInt(itemId) } });
    const existing = allForItem.find(s => s.name.toLowerCase() === name.trim().toLowerCase());
    if (existing) return res.json(existing);

    const subItem = await prisma.subItem.create({
      data: { name: name.trim(), itemId: parseInt(itemId) },
      include: { item: true },
    });
    await logAudit('CREATE', 'SUB_ITEM', subItem.id, `Created sub-item: ${name} for item #${itemId}`, req.user.username);
    res.status(201).json(subItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create sub-item.' });
  }
});

// PUT /api/subitems/:id — Update sub-item
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, isActive } = req.body;
    const oldSubItem = await prisma.subItem.findUnique({ where: { id: parseInt(req.params.id) }, include: { item: true } });

    const updateData = {};
    if (name !== undefined) updateData.name = name.trim();
    if (isActive !== undefined) updateData.isActive = isActive;

    const subItem = await prisma.subItem.update({
      where: { id: parseInt(req.params.id) },
      data: updateData,
      include: { item: true },
    });
    const changes = [];
    if (name !== undefined && oldSubItem.name !== updateData.name) changes.push(`Name: ${oldSubItem.name} → ${updateData.name}`);
    if (isActive !== undefined && oldSubItem.isActive !== updateData.isActive) changes.push(`Status: ${oldSubItem.isActive ? 'Active' : 'Deactive'} → ${updateData.isActive ? 'Active' : 'Deactive'}`);
    await logAudit('UPDATE', 'SUB_ITEM', subItem.id, changes.join(' | ') || 'No changes', req.user.username);
    res.json(subItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update sub-item.' });
  }
});

module.exports = router;
