const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logAudit } = require('./audit');

// ─── Rate Lookup Helper ───
// subItemId: if provided, look for party with matching subItem rate
async function lookupRate(cityId, itemId, partyId, subItemId) {
  // Always fetch general rate for BB/TT fallback
  const generalRate = await prisma.generalRate.findFirst({ where: { cityId, itemId } });
  const generalBB = generalRate?.biltyCharges || 0;
  const generalTT = generalRate?.tt || 0;

  if (partyId) {
    const party = await prisma.party.findUnique({ where: { id: partyId } });
    if (party) {
      // If subItemId given, find sibling party record with that specific sub-item (by name + city + item + subItem)
      if (subItemId) {
        const subParty = await prisma.party.findFirst({
          where: { name: party.name, cityId, itemId, subItemId: parseInt(subItemId) },
        });
        if (subParty && (subParty.rent > 0 || subParty.labor > 0)) {
          return { rentRate: subParty.rent, laborRate: subParty.labor, biltyCharges: subParty.biltyCharges || generalBB, tt: subParty.tt || generalTT, source: 'party-subitem' };
        }
      }
      // Check party rate for this item (without sub-item)
      if (party.itemId === itemId && (party.rent > 0 || party.labor > 0)) {
        return { rentRate: party.rent, laborRate: party.labor, biltyCharges: party.biltyCharges || generalBB, tt: party.tt || generalTT, source: 'party' };
      }
    }
    // Party exists but item doesn't match — fall through to general
  }
  // Check sub-item specific general rate first
  if (subItemId) {
    const subGeneralRate = await prisma.generalRate.findFirst({ where: { cityId, itemId, subItemId: parseInt(subItemId) } });
    if (subGeneralRate) return { rentRate: subGeneralRate.rentRate, laborRate: subGeneralRate.laborRate, biltyCharges: subGeneralRate.biltyCharges || generalBB, tt: subGeneralRate.tt || generalTT, source: 'general-subitem' };
  }
  if (generalRate) return { rentRate: generalRate.rentRate, laborRate: generalRate.laborRate, biltyCharges: generalBB, tt: generalTT, source: 'general' };
  return null;
}

// GET /api/rates/lookup
router.get('/lookup', async (req, res) => {
  try {
    const { cityId, itemId, partyId, subItemId } = req.query;
    if (!cityId || !itemId) return res.status(400).json({ error: 'cityId and itemId required.' });
    const rate = await lookupRate(parseInt(cityId), parseInt(itemId), partyId ? parseInt(partyId) : null, subItemId || null);
    if (!rate) return res.json({ rentRate: 0, laborRate: 0, biltyCharges: 0, tt: 0, source: 'none' });
    res.json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Rate lookup failed.' });
  }
});

// GET /api/rates/general
router.get('/general', async (req, res) => {
  try {
    const where = {};
    if (req.query.cityId) where.cityId = parseInt(req.query.cityId);
    const rates = await prisma.generalRate.findMany({
      where,
      include: { city: true, item: { include: { subItems: true } }, subItem: true },
      orderBy: [{ city: { name: 'asc' } }, { item: { name: 'asc' } }],
    });
    res.json(rates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch general rates.' });
  }
});

// POST /api/rates/general — Create NEW rate (blocks if exists)
router.post('/general', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { cityId, itemId, rentRate, laborRate, biltyCharges, tt, subItemId } = req.body;

    // For sub-item rates, check by cityId+itemId+subItemId; for main item, check unique constraint
    const existingWhere = { cityId: parseInt(cityId), itemId: parseInt(itemId), subItemId: subItemId ? parseInt(subItemId) : null };
    const existing = await prisma.generalRate.findFirst({ where: existingWhere });
    if (existing) {
      return res.status(409).json({ error: 'Rate already exists. Use Edit button to modify.' });
    }

    const rate = await prisma.generalRate.create({
      data: {
        cityId: parseInt(cityId),
        itemId: parseInt(itemId),
        subItemId: subItemId ? parseInt(subItemId) : null,
        rentRate: parseInt(rentRate) || 0,
        laborRate: parseInt(laborRate) || 0,
        biltyCharges: parseInt(biltyCharges) || 0,
        tt: parseInt(tt) || 0
      },
      include: { city: true, item: true, subItem: true }
    });

    await logAudit('RATE_SET', 'GENERAL_RATE', rate.id, `Created rate for City ${cityId}, Item ${itemId}`, req.user.username);
    res.status(201).json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create rate.' });
  }
});

// PUT /api/rates/general/:id — Edit existing rate
router.put('/general/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { rentRate, laborRate, biltyCharges, tt } = req.body;
    const id = parseInt(req.params.id);

    const existing = await prisma.generalRate.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Rate not found.' });

    const rate = await prisma.generalRate.update({
      where: { id },
      data: { rentRate: parseInt(rentRate) || 0, laborRate: parseInt(laborRate) || 0, biltyCharges: parseInt(biltyCharges) || 0, tt: parseInt(tt) || 0 },
      include: { city: true, item: true }
    });

    // Log history if changed
    if (existing.rentRate !== rate.rentRate || existing.laborRate !== rate.laborRate) {
      await prisma.rateHistory.create({
        data: {
          itemId: existing.itemId, cityId: existing.cityId, partyId: null,
          oldRent: existing.rentRate, newRent: rate.rentRate,
          oldLabor: existing.laborRate, newLabor: rate.laborRate,
          changedBy: req.user.username
        }
      });
    }

    await logAudit('RATE_UPDATE', 'GENERAL_RATE', rate.id, `Updated rate`, req.user.username);
    res.json(rate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update rate.' });
  }
});

// GET /api/rates/party — Party-specific rates (from Party model)
router.get('/party', async (req, res) => {
  try {
    const where = { OR: [{ rent: { gt: 0 } }, { labor: { gt: 0 } }] };
    if (req.query.cityId) where.cityId = parseInt(req.query.cityId);
    
    const parties = await prisma.party.findMany({
      where,
      include: { city: true, item: true, subItem: true },
      orderBy: [{ city: { name: 'asc' } }, { name: 'asc' }],
    });
    const rates = parties.map(p => ({
      id: p.id, partyId: p.id, cityId: p.cityId, itemId: p.itemId,
      rentRate: p.rent, laborRate: p.labor,
      biltyCharges: p.biltyCharges || 0, tt: p.tt || 0,
      ttEnabled: p.ttEnabled, partyType: p.partyType,
      party: p, city: p.city, item: p.item, subItem: p.subItem,
    }));
    res.json(rates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch party rates.' });
  }
});

// GET /api/rates/history
router.get('/history', authMiddleware, adminOnly, async (req, res) => {
  try {
    const where = {};
    if (req.query.cityId) where.cityId = parseInt(req.query.cityId);
    const history = await prisma.rateHistory.findMany({
      where,
      include: { item: true },
      orderBy: { createdAt: 'desc' },
      take: 200
    });
    // Attach city names
    const cities = await prisma.city.findMany();
    const cityMap = {};
    cities.forEach(c => { cityMap[c.id] = c.name; });
    const enriched = history.map(h => ({ ...h, cityName: cityMap[h.cityId] || 'Unknown' }));
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch rate history.' });
  }
});

module.exports = router;
