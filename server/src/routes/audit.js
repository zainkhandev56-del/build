const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');

// Helper to use in other routes
async function logAudit(action, entity, entityId, details, performedBy) {
  try {
    await prisma.auditLog.create({
      data: { action, entity, entityId, details, performedBy },
    });
  } catch (err) {
    console.error('Audit Log Error:', err.message);
  }
}

// GET /api/audit — Fetch audit logs for admin
router.get('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      prisma.auditLog.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.auditLog.count(),
    ]);

    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch audit logs.' });
  }
});

module.exports = { router, logAudit };
