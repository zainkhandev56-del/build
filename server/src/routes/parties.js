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
    
    const whereClause = {};
    if (req.query.cityId) whereClause.cityId = parseInt(req.query.cityId);
    if (req.query.itemId) whereClause.itemId = parseInt(req.query.itemId);

    if (req.query.paginate === 'false') {
      const parties = await prisma.party.findMany({
        where: whereClause,
        include: { city: true, item: true, subItem: true },
        orderBy: [{ cityId: 'asc' }, { name: 'asc' }],
      });
      return res.json({ data: parties, total: parties.length, page: 1, limit: parties.length });
    }

    const [data, total] = await Promise.all([
      prisma.party.findMany({
        where: whereClause,
        include: { city: true, item: true },
        skip,
        take: limit,
        orderBy: [{ cityId: 'asc' }, { name: 'asc' }],
      }),
      prisma.party.count({ where: whereClause })
    ]);
    res.json({ data, total, page, limit });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch parties.' });
  }
});

// POST /api/parties — Create party (allow non-admin for on-the-fly creation)
router.post('/', async (req, res) => {
  try {
    let { name, cityId, itemId, subItemId, rent, labor, biltyCharges, tt, partyType, ttEnabled } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Party name required.' });
    name = name.trim();
    if (!cityId) return res.status(400).json({ error: 'City is required for a party.' });

    // Duplicate check: same name + city + item + subItem
    const allInCity = await prisma.party.findMany({
      where: { cityId: parseInt(cityId) },
      include: { city: true, item: true, subItem: true }
    });
    const parsedItemId = itemId ? parseInt(itemId) : null;
    const parsedSubItemId = subItemId ? parseInt(subItemId) : null;
    const existing = allInCity.find(p =>
      p.name.toLowerCase() === name.toLowerCase() &&
      p.itemId === parsedItemId &&
      p.subItemId === parsedSubItemId
    );
    if (existing) {
      // If rates provided, update existing; otherwise return as-is (for on-the-fly usage in voucher)
      if ((rent && parseInt(rent) > 0) || (labor && parseInt(labor) > 0)) {
        const updated = await prisma.party.update({
          where: { id: existing.id },
          data: { rent: parseInt(rent) || 0, labor: parseInt(labor) || 0, biltyCharges: biltyCharges !== undefined ? parseInt(biltyCharges) || 0 : existing.biltyCharges, tt: tt !== undefined ? parseInt(tt) || 0 : existing.tt, ttEnabled: ttEnabled !== undefined ? ttEnabled : existing.ttEnabled, partyType: partyType || existing.partyType },
          include: { city: true, item: true, subItem: true }
        });
        return res.json(updated);
      }
      return res.json(existing);
    }

    const party = await prisma.party.create({
      data: {
        name,
        cityId: parseInt(cityId),
        itemId: itemId ? parseInt(itemId) : null,
        subItemId: subItemId ? parseInt(subItemId) : null,
        rent: rent ? parseInt(rent) : 0,
        labor: labor ? parseInt(labor) : 0,
        biltyCharges: biltyCharges ? parseInt(biltyCharges) : 0,
        tt: tt ? parseInt(tt) : 0,
        partyType: partyType || 'RECEIVER',
        ttEnabled: ttEnabled === true,
      },
      include: { city: true, item: true, subItem: true }
    });
    res.status(201).json(party);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create party.' });
  }
});

// PUT /api/parties/:id (admin)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    let { name, cityId, itemId, subItemId, rent, labor, biltyCharges, tt, partyType, ttEnabled } = req.body;

    const updateData = {};
    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Valid party name required.' });
      updateData.name = name.trim();
    }
    if (cityId !== undefined) updateData.cityId = parseInt(cityId);
    if (itemId !== undefined) updateData.itemId = itemId ? parseInt(itemId) : null;
    if (subItemId !== undefined) updateData.subItemId = subItemId ? parseInt(subItemId) : null;
    if (rent !== undefined) updateData.rent = parseInt(rent) || 0;
    if (labor !== undefined) updateData.labor = parseInt(labor) || 0;
    if (biltyCharges !== undefined) updateData.biltyCharges = parseInt(biltyCharges) || 0;
    if (tt !== undefined) updateData.tt = parseInt(tt) || 0;
    if (partyType !== undefined) updateData.partyType = partyType;
    if (ttEnabled !== undefined) updateData.ttEnabled = ttEnabled === true;

    // Fetch existing party before update for old→new comparison
    const oldParty = await prisma.party.findUnique({ where: { id: parseInt(req.params.id) } });

    const party = await prisma.party.update({
      where: { id: parseInt(req.params.id) },
      data: updateData,
      include: { city: true, item: true, subItem: true }
    });

    const changes = [];
    if (name !== undefined && oldParty.name !== updateData.name) changes.push(`Name: ${oldParty.name} → ${updateData.name}`);
    if (rent !== undefined && oldParty.rent !== updateData.rent) changes.push(`Rent: ${oldParty.rent} → ${updateData.rent}`);
    if (labor !== undefined && oldParty.labor !== updateData.labor) changes.push(`Labour: ${oldParty.labor} → ${updateData.labor}`);
    if (biltyCharges !== undefined && oldParty.biltyCharges !== updateData.biltyCharges) changes.push(`Bilty Charges: ${oldParty.biltyCharges} → ${updateData.biltyCharges}`);
    if (tt !== undefined && oldParty.tt !== updateData.tt) changes.push(`TT: ${oldParty.tt} → ${updateData.tt}`);
    if (ttEnabled !== undefined && oldParty.ttEnabled !== updateData.ttEnabled) changes.push(`TT Enabled: ${oldParty.ttEnabled ? 'Yes' : 'No'} → ${updateData.ttEnabled ? 'Yes' : 'No'}`);
    if (partyType !== undefined && oldParty.partyType !== updateData.partyType) changes.push(`Type: ${oldParty.partyType} → ${updateData.partyType}`);

    await logAudit('UPDATE', 'PARTY', party.id, changes.join(' | ') || 'No changes', req.user.username);
    res.json(party);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update party.' });
  }
});

// GET /api/parties/history — Party change history
router.get('/history', authMiddleware, adminOnly, async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      where: { entity: 'PARTY' },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
    // Enrich with party name and city
    const allParties = await prisma.party.findMany({ include: { city: true, item: true } });
    const partyMap = {};
    allParties.forEach(p => { partyMap[p.id] = { name: p.name, city: p.city?.name || '', item: p.item?.name || 'Any' }; });
    const enriched = logs.map(l => ({ ...l, partyName: partyMap[l.entityId]?.name || '', partyCity: partyMap[l.entityId]?.city || '', partyItem: partyMap[l.entityId]?.item || '' }));
    res.json({ data: enriched });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch party history.' });
  }
});

module.exports = router;
