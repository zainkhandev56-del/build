const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');


// GET /api/parties
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const whereClause = req.query.all ? {} : { isActive: true };

    if (req.query.paginate === 'false') {
      const parties = await prisma.party.findMany({
        where: whereClause,
        orderBy: { name: 'asc' },
      });
      return res.json({ data: parties, total: parties.length, page: 1, limit: parties.length });
    }

    const [data, total] = await Promise.all([
      prisma.party.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.party.count({ where: whereClause })
    ]);
    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch parties.' });
  }
});

// POST /api/parties (admin)
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name, contact } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Party name required.' });
    name = name.trim();
    if (contact && typeof contact === 'string') contact = contact.trim();

    const party = await prisma.party.create({ data: { name, contact } });
    await logAudit('CREATE', 'PARTY', party.id, `Created party: ${party.name}`, req.user.username);
    res.status(201).json(party);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create party.' });
  }
});

// PUT /api/parties/:id (admin)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name, contact, isActive } = req.body;
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Valid party name required.' });
      name = name.trim();
    }
    if (contact !== undefined && typeof contact === 'string') contact = contact.trim();

    const party = await prisma.party.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(name !== undefined && { name }),
        ...(contact !== undefined && { contact }),
        ...(isActive !== undefined && { isActive }),
      },
    });
    const changes = [];
    if (name !== undefined) changes.push(`Name changed to ${name}`);
    if (isActive !== undefined) changes.push(`Status changed to ${isActive ? 'Active' : 'Deactive'}`);
    await logAudit('UPDATE', 'PARTY', party.id, changes.join(' | ') || 'Updated details', req.user.username);
    res.json(party);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update party.' });
  }
});



module.exports = router;
