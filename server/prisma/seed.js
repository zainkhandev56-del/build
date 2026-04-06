const { PrismaClient } = require('./client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding TMS database...\n');

  // 1. Admin User
  const passwordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: { username: 'admin', passwordHash, role: 'ADMIN' },
  });
  console.log('✅ Admin (admin / admin123)');

  // 2. Cities
  const cityNames = ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Multan'];
  const cities = [];
  for (const name of cityNames) {
    const city = await prisma.city.upsert({
      where: { id: cityNames.indexOf(name) + 1 },
      update: { name },
      create: { name },
    });
    cities.push(city);
  }
  console.log(`✅ ${cities.length} cities`);

  // 3. Items
  const itemData = [
    { name: 'Cement', chargeBy: 'WEIGHT' },
    { name: 'Steel Bars', chargeBy: 'WEIGHT' },
    { name: 'Bricks', chargeBy: 'QTY' },
    { name: 'Sand', chargeBy: 'WEIGHT' },
  ];
  const items = [];
  for (let i = 0; i < itemData.length; i++) {
    const item = await prisma.item.upsert({
      where: { id: i + 1 },
      update: itemData[i],
      create: itemData[i],
    });
    items.push(item);
  }
  console.log(`✅ ${items.length} items`);

  // 4. Parties (no contact field)
  const partyData = [
    { name: 'Ali Traders', cityId: 1, itemId: 1, rent: 12, labor: 4 },
    { name: 'Khan Brothers', cityId: 2, rent: 0, labor: 0 },
    { name: 'Rehman & Sons', cityId: 1, rent: 0, labor: 0 },
  ];
  for (let i = 0; i < partyData.length; i++) {
    await prisma.party.upsert({
      where: { id: i + 1 },
      update: partyData[i],
      create: partyData[i],
    });
  }
  console.log(`✅ ${partyData.length} parties`);

  // 5. General Rates (integers)
  const rateData = [
    { cityId: 1, itemId: 1, rentRate: 15, laborRate: 5 },
    { cityId: 1, itemId: 2, rentRate: 20, laborRate: 8 },
    { cityId: 1, itemId: 3, rentRate: 2, laborRate: 1 },
    { cityId: 1, itemId: 4, rentRate: 10, laborRate: 3 },
    { cityId: 2, itemId: 1, rentRate: 14, laborRate: 4 },
    { cityId: 2, itemId: 2, rentRate: 18, laborRate: 7 },
    { cityId: 2, itemId: 3, rentRate: 1, laborRate: 0 },
    { cityId: 2, itemId: 4, rentRate: 9, laborRate: 2 },
    { cityId: 4, itemId: 1, rentRate: 14, laborRate: 4 },
    { cityId: 4, itemId: 2, rentRate: 19, laborRate: 7 },
  ];
  for (const r of rateData) {
    await prisma.generalRate.upsert({
      where: { cityId_itemId: { cityId: r.cityId, itemId: r.itemId } },
      update: { rentRate: r.rentRate, laborRate: r.laborRate },
      create: r,
    });
  }
  console.log(`✅ ${rateData.length} general rates`);

  console.log('\n🎉 Seed complete!');
}

main()
  .catch((e) => { console.error('❌ Seed error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
