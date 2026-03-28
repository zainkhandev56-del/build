const { PrismaClient } = require('@prisma/client');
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

  // ─── 8. Professional Operational Mock Data ───
  console.log('Inserting operational data...');
  const biltyCount = await prisma.bilty.count();
  if (biltyCount === 0) {
    const today = new Date();
    
    // 15 Bilties
    const bData = [
      { biltyNumber: 'B-1001', cityId: 1, partyId: 1, itemId: 1, quantity: 0, weight: 500, rent: 7500, labor: 2500, biltyCharges: 100, tt: 50, advance: 2000 },
      { biltyNumber: 'B-1002', cityId: 1, partyId: 2, itemId: 2, quantity: 0, weight: 300, rent: 6000, labor: 2400, biltyCharges: 150, tt: 0, advance: 1000 },
      { biltyNumber: 'B-1003', cityId: 2, partyId: 3, itemId: 3, quantity: 1500, weight: null, rent: 2700, labor: 1200, biltyCharges: 0, tt: 0, advance: 0 },
      { biltyNumber: 'B-1004', cityId: 2, partyId: 1, itemId: 4, quantity: 0, weight: 800, rent: 7200, labor: 2000, biltyCharges: 200, tt: 100, advance: 3000 },
      { biltyNumber: 'B-1005', cityId: 4, partyId: 2, itemId: 1, quantity: 0, weight: 450, rent: 6525, labor: 2025, biltyCharges: 50, tt: 0, advance: 1500 },
      { biltyNumber: 'B-1006', cityId: 4, partyId: 3, itemId: 2, quantity: 0, weight: 600, rent: 11400, labor: 4500, biltyCharges: 300, tt: 150, advance: 5000 },
      { biltyNumber: 'B-1007', cityId: 1, partyId: 1, itemId: 3, quantity: 3000, weight: null, rent: 6000, labor: 3000, biltyCharges: 100, tt: 50, advance: 2000 },
      { biltyNumber: 'B-1008', cityId: 2, partyId: 2, itemId: 1, quantity: 0, weight: 250, rent: 3500, labor: 1125, biltyCharges: 0, tt: 0, advance: 0 },
      { biltyNumber: 'B-1009', cityId: 4, partyId: 3, itemId: 4, quantity: 0, weight: 1200, rent: 11400, labor: 3360, biltyCharges: 200, tt: 100, advance: 4000 },
      { biltyNumber: 'B-1010', cityId: 1, partyId: 1, itemId: 2, quantity: 0, weight: 150, rent: 3000, labor: 1200, biltyCharges: 50, tt: 0, advance: 500 },
      { biltyNumber: 'B-1011', cityId: 2, partyId: 2, itemId: 3, quantity: 5000, weight: null, rent: 9000, labor: 4000, biltyCharges: 400, tt: 200, advance: 3000 },
      { biltyNumber: 'B-1012', cityId: 4, partyId: 3, itemId: 1, quantity: 0, weight: 850, rent: 12325, labor: 3825, biltyCharges: 0, tt: 0, advance: 0 },
      { biltyNumber: 'B-1013', cityId: 1, partyId: 1, itemId: 4, quantity: 0, weight: 340, rent: 3400, labor: 1020, biltyCharges: 100, tt: 0, advance: 1000 },
      { biltyNumber: 'B-1014', cityId: 2, partyId: 2, itemId: 2, quantity: 0, weight: 560, rent: 10080, labor: 3920, biltyCharges: 250, tt: 50, advance: 2000 },
      { biltyNumber: 'B-1015', cityId: 4, partyId: 3, itemId: 3, quantity: 2500, weight: null, rent: 4750, labor: 2250, biltyCharges: 150, tt: 0, advance: 500 },
    ];
    
    const createdBilties = [];
    for (let i = 0; i < bData.length; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - (i % 7));
        bData[i].biltyDate = d;
        const b = await prisma.bilty.create({ data: bData[i] });
        createdBilties.push(b);
    }
    console.log(`✅ ${createdBilties.length} Professional Bilties generated`);

    // 5 Vouchers
    const vData = [
      { vehicleId: 1, cityId: 1, status: 'CLOSED', totalRent: 13500, totalLabor: 4900, totalBiltyCharges: 250, totalTt: 50, totalAdvance: 3000, grandTotal: 15700, bilties: { connect: [{ id: createdBilties[0].id }, { id: createdBilties[1].id }] } },
      { vehicleId: 2, cityId: 2, status: 'OPEN', totalRent: 9900, totalLabor: 3200, totalBiltyCharges: 200, totalTt: 100, totalAdvance: 3000, grandTotal: 10400, bilties: { connect: [{ id: createdBilties[2].id }, { id: createdBilties[3].id }] } },
      { vehicleId: 3, cityId: 4, status: 'OPEN', totalRent: 17925, totalLabor: 6525, totalBiltyCharges: 350, totalTt: 150, totalAdvance: 6500, grandTotal: 18450, bilties: { connect: [{ id: createdBilties[4].id }, { id: createdBilties[5].id }] } },
      { vehicleId: 1, cityId: 1, status: 'CLOSED', totalRent: 9000, totalLabor: 4200, totalBiltyCharges: 150, totalTt: 50, totalAdvance: 2500, grandTotal: 10900, bilties: { connect: [{ id: createdBilties[6].id }, { id: createdBilties[9].id }] } },
      { vehicleId: 2, cityId: 2, status: 'OPEN', totalRent: 12500, totalLabor: 5125, totalBiltyCharges: 400, totalTt: 200, totalAdvance: 3000, grandTotal: 15225, bilties: { connect: [{ id: createdBilties[7].id }, { id: createdBilties[10].id }] } }
    ];

    const createdVouchers = [];
    for (let i = 0; i < vData.length; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - (i % 5));
        vData[i].voucherDate = d;
        const v = await prisma.voucher.create({ data: vData[i] });
        createdVouchers.push(v);
    }
    console.log(`✅ ${createdVouchers.length} Professional Vouchers generated`);

    // Cash Recovery
    const cData = [
        { voucherId: createdVouchers[0].id, expectedAmount: 15700, receivedAmount: 15700, remaining: 0, status: 'PAID' },
        { voucherId: createdVouchers[1].id, expectedAmount: 10400, receivedAmount: 5000, remaining: 5400, status: 'PARTIAL' },
        { voucherId: createdVouchers[2].id, expectedAmount: 18450, receivedAmount: 0, remaining: 18450, status: 'PENDING' },
        { voucherId: createdVouchers[3].id, expectedAmount: 10900, receivedAmount: 10900, remaining: 0, status: 'PAID' },
        { voucherId: createdVouchers[4].id, expectedAmount: 15225, receivedAmount: 5225, remaining: 10000, status: 'PARTIAL' }
    ];
    for (const c of cData) {
        await prisma.cashRecovery.create({ data: c });
    }
    console.log(`✅ ${cData.length} Cash Recovery records generated`);

    // Backup Logs
    await prisma.backupLog.create({
        data: { backupPath: 'D:\\backups\\tms_backup_2026_03_25.sql', sizeMb: 4.25, takenAt: new Date(today.getTime() - 86400000 * 2) }
    });
    await prisma.backupLog.create({
        data: { backupPath: 'D:\\backups\\tms_backup_2026_03_26.sql', sizeMb: 4.30, takenAt: new Date(today.getTime() - 86400000 * 1) }
    });
    console.log('✅ 2 Backup Logs generated');
  } else {
    console.log('⚠️ Operational data already exists, skipping mock data generation.');
  }

  // Audit Logs (always seed a few if missing)
  const auditCount = await prisma.auditLog.count();
  if (auditCount === 0) {
      const today = new Date();
      const aData = [
          { action: 'CREATE', entity: 'BILTY', entityId: 101, details: 'Created bilty B-1001', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000 * 2) },
          { action: 'UPDATE', entity: 'RATE', entityId: 1, details: 'Updated Karachi Cement rate to 15.00', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000 * 3) },
          { action: 'CREATE', entity: 'VOUCHER', entityId: 201, details: 'Created voucher #201', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000) },
          { action: 'PAYMENT', entity: 'CASH', entityId: 201, details: 'Received Rs 15700 for Voucher', performedBy: 'admin', createdAt: new Date() },
          { action: 'CREATE', entity: 'PARTY', entityId: 1, details: 'Added Ali Traders', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000 * 10) },
          { action: 'CANCEL', entity: 'BILTY', entityId: 999, details: 'Cancelled bilty B-0999 (Wrong Weight)', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000 * 4) },
          { action: 'UPDATE', entity: 'CITY', entityId: 3, details: 'Soft deleted Islamabad from master records', performedBy: 'admin', createdAt: new Date(today.getTime() - 86400000 * 5) }
      ];
      for (const a of aData) {
          await prisma.auditLog.create({ data: a });
      }
      console.log(`✅ ${aData.length} Professional Audit Logs generated`);
  }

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
