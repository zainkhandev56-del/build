const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');


// ─── Rate Lookup Helper ───
// Priority: party_rate (party+city+item) → general_rate (city+item) → null
async function lookupRate(cityId, itemId, partyId) {
  // 1. Try party-specific rate
  if (partyId) {
    const partyRate = await prisma.partyRate.findFirst({
      where: { partyId, cityId, itemId },
    });
    if (partyRate) return { rentRate: partyRate.rentRate, laborRate: partyRate.laborRate, source: 'party' };
  }

  // 2. Fallback to general rate
  const generalRate = await prisma.generalRate.findFirst({
    where: { cityId, itemId },
  });
  if (generalRate) return { rentRate: generalRate.rentRate, laborRate: generalRate.laborRate, source: 'general' };

  return null;
}

// GET /api/rates/lookup?cityId=&itemId=&partyId= — Lookup rate
router.get('/lookup', async (req, res) => {
  try {
    const { cityId, itemId, partyId } = req.query;
    if (!cityId || !itemId) return res.status(400).json({ error: 'cityId and itemId required.' });

    const rate = await lookupRate(parseInt(cityId), parseInt(itemId), partyId ? parseInt(partyId) : null);
    if (!rate) return res.status(404).json({ error: 'No rate found.' });

    res.json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Rate lookup failed.' });
  }
});

// GET /api/rates/general — List all general rates
router.get('/general', async (req, res) => {
  try {
    const rates = await prisma.generalRate.findMany({
      include: { city: true, item: true },
      orderBy: [{ city: { name: 'asc' } }, { item: { name: 'asc' } }],
    });
    res.json(rates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch general rates.' });
  }
});

// POST /api/rates/general (admin)
router.post('/general', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { cityId, itemId, rentRate, laborRate } = req.body;
    
    const existing = await prisma.generalRate.findUnique({
      where: { cityId_itemId: { cityId, itemId } }
    });
    
    const rate = await prisma.generalRate.upsert({
      where: { cityId_itemId: { cityId, itemId } },
      update: { rentRate, laborRate },
      create: { cityId, itemId, rentRate, laborRate },
    });
    
    if (existing && (parseFloat(existing.rentRate) !== parseFloat(rentRate) || parseFloat(existing.laborRate) !== parseFloat(laborRate))) {
      await prisma.rateHistory.create({
        data: {
          itemId, cityId, partyId: null,
          oldRent: existing.rentRate, newRent: rentRate,
          oldLabor: existing.laborRate, newLabor: laborRate,
          changedBy: req.user.username
        }
      });
    }

    await logAudit('RATE_SET', 'GENERAL_RATE', null, `Set general rate for City ${cityId}, Item ${itemId}`, req.user.username);
    res.json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to set general rate.' });
  }
});

// GET /api/rates/party — List all party-specific rates
router.get('/party', async (req, res) => {
  try {
    const rates = await prisma.partyRate.findMany({
      include: { party: true, city: true, item: true },
      orderBy: [{ party: { name: 'asc' } }, { city: { name: 'asc' } }],
    });
    res.json(rates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch party rates.' });
  }
});

// POST /api/rates/party (admin)
router.post('/party', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { partyId, cityId, itemId, rentRate, laborRate } = req.body;
    
    const existing = await prisma.partyRate.findUnique({
      where: { partyId_cityId_itemId: { partyId, cityId, itemId } }
    });
    
    const rate = await prisma.partyRate.upsert({
      where: { partyId_cityId_itemId: { partyId, cityId, itemId } },
      update: { rentRate, laborRate },
      create: { partyId, cityId, itemId, rentRate, laborRate },
    });
    
    if (existing && (parseFloat(existing.rentRate) !== parseFloat(rentRate) || parseFloat(existing.laborRate) !== parseFloat(laborRate))) {
      await prisma.rateHistory.create({
        data: {
          itemId, cityId, partyId,
          oldRent: existing.rentRate, newRent: rentRate,
          oldLabor: existing.laborRate, newLabor: laborRate,
          changedBy: req.user.username
        }
      });
    }

    await logAudit('RATE_SET', 'PARTY_RATE', null, `Set party rate for Party ${partyId}, City ${cityId}, Item ${itemId}`, req.user.username);
    res.json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to set party rate.' });
  }
});

// GET /api/rates/history — Admin rate modifications log
router.get('/history', authMiddleware, adminOnly, async (req, res) => {
  try {
    const history = await prisma.rateHistory.findMany({
      include: { item: true },
      orderBy: { createdAt: 'desc' },
      take: 100
    });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch rate history.' });
  }
});

module.exports = router;
