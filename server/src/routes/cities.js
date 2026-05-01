const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');


// GET /api/cities — List all active cities
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const whereClause = req.query.all ? {} : { isActive: true };

    if (req.query.paginate === 'false') {
      const cities = await prisma.city.findMany({
        where: whereClause,
        orderBy: { name: 'asc' },
      });
      return res.json({ data: cities, total: cities.length, page: 1, limit: cities.length });
    }

    const [data, total] = await Promise.all([
      prisma.city.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.city.count({ where: whereClause })
    ]);
    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cities.' });
  }
});

// POST /api/cities — Create city (admin)
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'City name required.' });
    }
    name = name.trim();

    // Duplicate check
    const allCities = await prisma.city.findMany();
    const existing = allCities.find(c => c.name.toLowerCase() === name.toLowerCase());
    if (existing) return res.status(400).json({ error: `City "${name}" already exists.` });

    const city = await prisma.city.create({ data: { name } });
    await logAudit('CREATE', 'CITY', city.id, `Created city: ${city.name}`, req.user.username);
    res.status(201).json(city);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create city.' });
  }
});

// PUT /api/cities/:id — Update city (admin)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name, isActive, deliveryChargeType, deliveryChargePercent } = req.body;
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Valid city name required.' });
      name = name.trim();
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (deliveryChargeType !== undefined) updateData.deliveryChargeType = deliveryChargeType;
    if (deliveryChargePercent !== undefined) updateData.deliveryChargePercent = parseInt(deliveryChargePercent) || 0;

    const city = await prisma.city.update({
      where: { id: parseInt(req.params.id) },
      data: updateData,
    });
    const changes = [`City: ${city.name}`];
    if (name !== undefined) changes.push(`Name changed to ${name}`);
    if (isActive !== undefined) changes.push(`Status: ${isActive ? 'Active' : 'Deactive'}`);
    if (deliveryChargeType !== undefined) changes.push(`Delivery type: ${deliveryChargeType === 'RENT' ? 'By Rent' : 'By Net'}`);
    if (deliveryChargePercent !== undefined) changes.push(`Delivery %: ${deliveryChargePercent}%`);
    await logAudit('UPDATE', 'CITY', city.id, changes.join(' | '), req.user.username);
    res.json(city);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update city.' });
  }
});



// GET /api/cities/history — City change history
router.get('/history', authMiddleware, adminOnly, async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      where: { entity: 'CITY' },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
    // Attach city names
    const cities = await prisma.city.findMany();
    const cityMap = {};
    cities.forEach(c => { cityMap[c.id] = c.name; });
    const enriched = logs.map(l => ({ ...l, cityName: cityMap[l.entityId] || `City #${l.entityId}` }));
    res.json({ data: enriched });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch city history.' });
  }
});

module.exports = router;
