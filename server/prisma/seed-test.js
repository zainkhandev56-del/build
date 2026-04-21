// Test data seeder for Dashboard analytics testing
// Run: node server/prisma/seed-test.js

const path = require('path');
process.env.DATABASE_URL = 'file:' + path.resolve(__dirname, 'tms.db');

const { PrismaClient } = require('./client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function seed() {
  console.log('Seeding test data...');

  // Ensure admin user
  const hash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: { username: 'admin', passwordHash: hash, role: 'ADMIN' },
  });

  // Cities
  const cityNames = ['Lahore', 'Jaranwala', 'Nankana Sahib'];
  const cities = [];
  for (const name of cityNames) {
    const city = await prisma.city.upsert({
      where: { id: cities.length + 1 },
      update: {},
      create: { name, deliveryChargeType: 'RENT', deliveryChargePercent: Math.floor(Math.random() * 10 + 5) },
    });
    cities.push(city);
  }
  // Re-fetch to get actual IDs
  const allCities = await prisma.city.findMany();
  console.log(`Cities: ${allCities.length}`);

  // Items
  const itemDefs = [
    { name: 'Cement', chargeBy: 'WEIGHT' },
    { name: 'Bricks', chargeBy: 'QTY' },
    { name: 'Steel', chargeBy: 'WEIGHT' },
    { name: 'Sand', chargeBy: 'WEIGHT' },
    { name: 'Wood', chargeBy: 'QTY' },
  ];
  const items = [];
  for (const def of itemDefs) {
    let item = await prisma.item.findFirst({ where: { name: def.name } });
    if (!item) item = await prisma.item.create({ data: def });
    items.push(item);
  }
  console.log(`Items: ${items.length}`);

  // Sub-items for Bricks
  const brickItem = items.find(i => i.name === 'Bricks');
  if (brickItem) {
    for (const subName of ['Red Bricks', 'Grey Bricks', 'Hollow Bricks']) {
      const exists = await prisma.subItem.findFirst({ where: { name: subName, itemId: brickItem.id } });
      if (!exists) await prisma.subItem.create({ data: { name: subName, itemId: brickItem.id } });
    }
  }

  // General Rates
  for (const city of allCities) {
    for (const item of items) {
      const exists = await prisma.generalRate.findFirst({ where: { cityId: city.id, itemId: item.id } });
      if (!exists) {
        await prisma.generalRate.create({
          data: {
            cityId: city.id, itemId: item.id,
            rentRate: Math.floor(Math.random() * 50 + 20),
            laborRate: Math.floor(Math.random() * 30 + 10),
          },
        });
      }
    }
  }
  console.log('General rates created');

  // Parties (10 across cities)
  const partyNames = ['Ahmed & Sons', 'Bilal Traders', 'Nawaz Transport', 'Kareem Logistics', 'Hamza Bros',
    'Usman Cargo', 'Ali Enterprises', 'Fahad & Co', 'Raza Transport', 'Imran Shipping'];
  const parties = [];
  for (let i = 0; i < partyNames.length; i++) {
    const city = allCities[i % allCities.length];
    const item = items[i % items.length];
    let party = await prisma.party.findFirst({ where: { name: partyNames[i], cityId: city.id } });
    if (!party) {
      party = await prisma.party.create({
        data: {
          name: partyNames[i], cityId: city.id, itemId: item.id,
          rent: Math.floor(Math.random() * 40 + 15),
          labor: Math.floor(Math.random() * 20 + 5),
          biltyCharges: Math.floor(Math.random() * 30 + 10),
          partyType: i % 3 === 0 ? 'SENDER' : 'RECEIVER',
          ttEnabled: i % 4 === 0,
          tt: i % 4 === 0 ? Math.floor(Math.random() * 50 + 20) : 0,
        },
      });
    }
    parties.push(party);
  }
  console.log(`Parties: ${parties.length}`);

  // Vehicles
  const vehicles = ['LHR-1234', 'JRW-5678', 'NKS-9012', 'LHR-3456', 'JRW-7890'];
  const drivers = ['Akbar', 'Shahid', 'Farooq', 'Naveed', 'Tahir'];

  // Create 40 vouchers across last 3 months
  const now = new Date();
  let biltyCounter = 1;
  for (let v = 0; v < 40; v++) {
    const daysAgo = Math.floor(Math.random() * 90);
    const vDate = new Date(now);
    vDate.setDate(vDate.getDate() - daysAgo);

    const city = allCities[v % allCities.length];
    const vehicleIdx = v % vehicles.length;

    const statuses = ['CLOSED', 'CLOSED', 'CLOSED', 'CLOSED', 'OPEN'];
    const status = statuses[v % statuses.length];

    const voucher = await prisma.voucher.create({
      data: {
        voucherDate: vDate,
        vehicleNumber: vehicles[vehicleIdx],
        driverName: drivers[vehicleIdx],
        cityId: city.id,
        status,
        dayClosedAt: status === 'CLOSED' ? vDate : null,
      },
    });

    // Create cash recovery
    await prisma.cashRecovery.create({
      data: { voucherId: voucher.id, expectedAmount: 0, receivedAmount: 0, remaining: 0, status: 'PENDING' },
    });

    // 2-4 bilties per voucher
    const numBilties = Math.floor(Math.random() * 3) + 2;
    for (let b = 0; b < numBilties; b++) {
      const party = parties[(v + b) % parties.length];
      const item = items[(v + b) % items.length];
      const qty = Math.floor(Math.random() * 20 + 5);
      const rentRate = Math.floor(Math.random() * 50 + 20);
      const laborRate = Math.floor(Math.random() * 30 + 10);
      const rent = item.chargeBy === 'WEIGHT' ? Math.round((qty / 40) * rentRate) : qty * rentRate;
      const labor = item.chargeBy === 'WEIGHT' ? Math.round((qty / 40) * laborRate) : qty * laborRate;

      await prisma.bilty.create({
        data: {
          biltyNumber: String(biltyCounter++).padStart(3, '0'),
          biltyDate: vDate,
          voucherId: voucher.id,
          cityId: city.id,
          partyId: party.id,
          itemId: item.id,
          quantity: qty,
          rent, labor,
          biltyCharges: Math.floor(Math.random() * 50),
          tt: Math.random() > 0.7 ? Math.floor(Math.random() * 100) : 0,
          advance: Math.random() > 0.5 ? Math.floor(Math.random() * 200) : 0,
          commission: Math.floor(Math.random() * 30),
          isPaid: Math.random() > 0.8,
          isFree: Math.random() > 0.95,
        },
      });
    }

    // Recalculate voucher totals
    const bilties = await prisma.bilty.findMany({ where: { voucherId: voucher.id } });
    const totals = bilties.reduce((acc, bl) => ({
      totalRent: acc.totalRent + (bl.rent || 0),
      totalLabor: acc.totalLabor + (bl.labor || 0),
      totalBiltyCharges: acc.totalBiltyCharges + (bl.biltyCharges || 0),
      totalTt: acc.totalTt + (bl.tt || 0),
      totalAdvance: acc.totalAdvance + (bl.advance || 0),
      totalCommission: acc.totalCommission + (bl.commission || 0),
    }), { totalRent: 0, totalLabor: 0, totalBiltyCharges: 0, totalTt: 0, totalAdvance: 0, totalCommission: 0 });

    const deliveryCharges = Math.round(totals.totalRent * (city.deliveryChargePercent || 0) / 100);
    const vehicleRent = Math.floor(Math.random() * 500 + 200);
    const grandTotal = totals.totalRent + totals.totalLabor + totals.totalBiltyCharges + totals.totalTt + totals.totalCommission + totals.totalAdvance - deliveryCharges - vehicleRent;

    await prisma.voucher.update({
      where: { id: voucher.id },
      data: { ...totals, deliveryCharges, vehicleRent, grandTotal },
    });

    // Update cash recovery
    const recvStatus = Math.random();
    let received = 0, recStatus = 'PENDING';
    if (recvStatus > 0.6) { received = grandTotal; recStatus = 'PAID'; }
    else if (recvStatus > 0.3) { received = Math.floor(grandTotal * 0.5); recStatus = 'PARTIAL'; }

    await prisma.cashRecovery.updateMany({
      where: { voucherId: voucher.id },
      data: {
        expectedAmount: Math.max(0, grandTotal),
        receivedAmount: Math.max(0, received),
        remaining: Math.max(0, grandTotal - received),
        status: recStatus,
      },
    });

    // Add payment if partial/paid
    if (received > 0) {
      const recovery = await prisma.cashRecovery.findUnique({ where: { voucherId: voucher.id } });
      if (recovery) {
        await prisma.cashPayment.create({
          data: {
            recoveryId: recovery.id,
            amount: received,
            paymentDate: vDate,
            paymentMethod: ['CASH', 'BANK', 'CHEQUE'][Math.floor(Math.random() * 3)],
            remarks: 'Test payment',
          },
        });
      }
    }
  }

  console.log('40 vouchers with bilties created');
  console.log('Test data seeding complete!');
  await prisma.$disconnect();
}

seed().catch(e => { console.error(e); process.exit(1); });
