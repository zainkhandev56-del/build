const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');


// GET /api/vehicles
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const whereClause = req.query.all ? {} : { isActive: true };

    if (req.query.paginate === 'false') {
      const vehicles = await prisma.vehicle.findMany({
        where: whereClause,
        orderBy: { vehicleNumber: 'asc' },
      });
      return res.json({ data: vehicles, total: vehicles.length, page: 1, limit: vehicles.length });
    }

    const [data, total] = await Promise.all([
      prisma.vehicle.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { vehicleNumber: 'asc' },
      }),
      prisma.vehicle.count({ where: whereClause })
    ]);
    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch vehicles.' });
  }
});

// POST /api/vehicles (admin)
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { vehicleNumber, driverName } = req.body;
    if (!vehicleNumber || typeof vehicleNumber !== 'string' || !vehicleNumber.trim()) {
      return res.status(400).json({ error: 'Vehicle number required.' });
    }
    vehicleNumber = vehicleNumber.trim();
    if (driverName && typeof driverName === 'string') driverName = driverName.trim();

    const vehicle = await prisma.vehicle.create({ data: { vehicleNumber, driverName } });
    await logAudit('CREATE', 'VEHICLE', vehicle.id, `Created vehicle: ${vehicle.vehicleNumber}`, req.user.username);
    res.status(201).json(vehicle);
  } catch (err) {
    if (err.code === 'P2002') return res.status(400).json({ error: 'Vehicle number already exists.' });
    res.status(500).json({ error: 'Failed to create vehicle.' });
  }
});

// PUT /api/vehicles/:id (admin)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { vehicleNumber, driverName, isActive } = req.body;
    if (vehicleNumber !== undefined) {
      if (typeof vehicleNumber !== 'string' || !vehicleNumber.trim()) return res.status(400).json({ error: 'Valid vehicle number required.' });
      vehicleNumber = vehicleNumber.trim();
    }
    if (driverName !== undefined) {
      if (typeof driverName === 'string') driverName = driverName.trim();
    }

    const vehicle = await prisma.vehicle.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(vehicleNumber !== undefined && { vehicleNumber }),
        ...(driverName !== undefined && { driverName }),
        ...(isActive !== undefined && { isActive }),
      },
    });
    const changes = [];
    if (vehicleNumber !== undefined) changes.push(`Number changed to ${vehicleNumber}`);
    if (driverName !== undefined) changes.push(`Driver changed to ${driverName}`);
    if (isActive !== undefined) changes.push(`Status changed to ${isActive ? 'Active' : 'Deactive'}`);
    await logAudit('UPDATE', 'VEHICLE', vehicle.id, changes.join(' | ') || 'Updated details', req.user.username);
    res.json(vehicle);
  } catch (err) {
    if (err.code === 'P2002') return res.status(400).json({ error: 'Vehicle number already exists.' });
    res.status(500).json({ error: 'Failed to update vehicle.' });
  }
});



module.exports = router;
