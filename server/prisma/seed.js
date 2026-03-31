const { PrismaClient } = require('./client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding TMS database...\n');

  // ─── 1. Admin User ───
  const passwordHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash,
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created (username: admin, password: admin123)');

  // ─── 2. Cities ───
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
  console.log(`✅ ${cities.length} cities created`);

  // ─── 3. Parties ───
  const partyData = [
    { name: 'Ali Traders', contact: '0300-1234567' },
    { name: 'Khan Brothers', contact: '0321-9876543' },
    { name: 'Rehman & Sons', contact: '0333-4567890' },
  ];
  const parties = [];
  for (let i = 0; i < partyData.length; i++) {
    const party = await prisma.party.upsert({
      where: { id: i + 1 },
      update: partyData[i],
      create: partyData[i],
    });
    parties.push(party);
  }
  console.log(`✅ ${parties.length} parties created`);

  // ─── 4. Items ───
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
  console.log(`✅ ${items.length} items created`);

  // ─── 5. Vehicles ───
  const vehicleData = [
    { vehicleNumber: 'ABC-1234', driverName: 'Hassan' },
    { vehicleNumber: 'DEF-5678', driverName: 'Ahmed' },
    { vehicleNumber: 'GHI-9012', driverName: 'Bilal' },
  ];
  for (let i = 0; i < vehicleData.length; i++) {
    await prisma.vehicle.upsert({
      where: { id: i + 1 },
      update: vehicleData[i],
      create: vehicleData[i],
    });
  }
  console.log(`✅ ${vehicleData.length} vehicles created`);

  // ─── 6. General Rates (City × Item) ───
  const rateData = [
    // Karachi
    { cityId: 1, itemId: 1, rentRate: 15.00, laborRate: 5.00 },   // Cement
    { cityId: 1, itemId: 2, rentRate: 20.00, laborRate: 8.00 },   // Steel
    { cityId: 1, itemId: 3, rentRate: 2.00, laborRate: 1.00 },    // Bricks
    { cityId: 1, itemId: 4, rentRate: 10.00, laborRate: 3.00 },   // Sand
    // Lahore
    { cityId: 2, itemId: 1, rentRate: 14.00, laborRate: 4.50 },
    { cityId: 2, itemId: 2, rentRate: 18.00, laborRate: 7.00 },
    { cityId: 2, itemId: 3, rentRate: 1.80, laborRate: 0.80 },
    { cityId: 2, itemId: 4, rentRate: 9.00, laborRate: 2.50 },
    // Faisalabad
    { cityId: 4, itemId: 1, rentRate: 14.50, laborRate: 4.50 },
    { cityId: 4, itemId: 2, rentRate: 19.00, laborRate: 7.50 },
    { cityId: 4, itemId: 3, rentRate: 1.90, laborRate: 0.90 },    // Bricks in Faisalabad
    { cityId: 4, itemId: 4, rentRate: 9.50, laborRate: 2.80 },
  ];
  for (const r of rateData) {
    await prisma.generalRate.upsert({
      where: { cityId_itemId: { cityId: r.cityId, itemId: r.itemId } },
      update: { rentRate: r.rentRate, laborRate: r.laborRate },
      create: r,
    });
  }
  console.log(`✅ ${rateData.length} general rates created`);

  // ─── 7. Party-Specific Rate Override ───
  const partyRateData = [
    // Ali Traders gets special rate for Cement in Karachi
    { partyId: 1, cityId: 1, itemId: 1, rentRate: 12.00, laborRate: 4.00 },
  ];
  for (const r of partyRateData) {
    await prisma.partyRate.upsert({
      where: { partyId_cityId_itemId: { partyId: r.partyId, cityId: r.cityId, itemId: r.itemId } },
      update: { rentRate: r.rentRate, laborRate: r.laborRate },
      create: r,
    });
  }
  console.log(`✅ ${partyRateData.length} party-specific rate(s) created`);



  console.log('\n🎉 Seed complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
