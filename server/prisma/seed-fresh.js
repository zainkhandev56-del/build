const { PrismaClient } = require('./client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('🗑️  Wiping ALL existing data...\n');

  // Delete in dependency order
  await prisma.cashPayment.deleteMany({});
  await prisma.cashRecovery.deleteMany({});
  await prisma.auditLog.deleteMany({});
  await prisma.backupLog.deleteMany({});
  await prisma.expense.deleteMany({});
  await prisma.rateHistory.deleteMany({});
  await prisma.bilty.deleteMany({});
  await prisma.voucher.deleteMany({});
  await prisma.generalRate.deleteMany({});
  await prisma.party.deleteMany({});
  await prisma.subItem.deleteMany({});
  await prisma.item.deleteMany({});
  await prisma.city.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('✅ All data wiped.\n');
  console.log('🌱 Seeding fresh master data...\n');

  // ─── Admin User ───
  const passwordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: { username: 'admin', passwordHash, role: 'ADMIN' },
  });
  console.log('✅ Admin user (admin / admin123)');

  // ─── Cities ───
  const cityData = [
    { name: 'Karachi', deliveryChargeType: 'NET', deliveryChargePercent: 5 },
    { name: 'Lahore', deliveryChargeType: 'RENT', deliveryChargePercent: 4 },
    { name: 'Faisalabad', deliveryChargeType: 'NET', deliveryChargePercent: 3 },
    { name: 'Rawalpindi', deliveryChargeType: 'RENT', deliveryChargePercent: 5 },
    { name: 'Multan', deliveryChargeType: 'NET', deliveryChargePercent: 4 },
    { name: 'Hyderabad', deliveryChargeType: 'NET', deliveryChargePercent: 3 },
    { name: 'Peshawar', deliveryChargeType: 'RENT', deliveryChargePercent: 6 },
    { name: 'Quetta', deliveryChargeType: 'NET', deliveryChargePercent: 7 },
    { name: 'Sialkot', deliveryChargeType: 'RENT', deliveryChargePercent: 4 },
    { name: 'Gujranwala', deliveryChargeType: 'NET', deliveryChargePercent: 3 },
    { name: 'Sukkur', deliveryChargeType: 'NET', deliveryChargePercent: 5 },
    { name: 'Mardan', deliveryChargeType: 'RENT', deliveryChargePercent: 5 },
  ];

  const cities = {};
  for (const c of cityData) {
    const city = await prisma.city.create({ data: c });
    cities[c.name] = city.id;
    console.log(`  📍 City: ${c.name}`);
  }

  // ─── Items ───
  const itemData = [
    { name: 'Kapas (Cotton)', chargeBy: 'WEIGHT' },
    { name: 'Chawal (Rice)', chargeBy: 'WEIGHT' },
    { name: 'Gehu (Wheat)', chargeBy: 'WEIGHT' },
    { name: 'Cheeni (Sugar)', chargeBy: 'WEIGHT' },
    { name: 'Cement', chargeBy: 'QTY' },
    { name: 'Sarya (Steel Bars)', chargeBy: 'WEIGHT' },
    { name: 'Kapra (Cloth)', chargeBy: 'QTY' },
    { name: 'Dawai (Medicine)', chargeBy: 'QTY' },
    { name: 'Electronics', chargeBy: 'QTY' },
    { name: 'Tiles', chargeBy: 'QTY' },
    { name: 'Lakri (Timber)', chargeBy: 'WEIGHT' },
    { name: 'Mewa (Dry Fruits)', chargeBy: 'WEIGHT' },
    { name: 'Masala (Spices)', chargeBy: 'WEIGHT' },
    { name: 'Sabzi / Phal (Fruits & Vegetables)', chargeBy: 'WEIGHT' },
    { name: 'Furniture', chargeBy: 'QTY' },
    { name: 'Machinery Parts', chargeBy: 'QTY' },
  ];

  const items = {};
  for (const i of itemData) {
    const item = await prisma.item.create({ data: i });
    items[i.name] = item;
    console.log(`  📦 Item: ${i.name} (${i.chargeBy})`);
  }

  // ─── Sub-Items ───
  const subItemData = {
    'Chawal (Rice)': ['Basmati', 'IRRI-6', 'Sella', 'Brown Rice'],
    'Kapra (Cloth)': ['Cotton Fabric', 'Silk', 'Polyester', 'Denim'],
    'Tiles': ['Floor Tiles', 'Wall Tiles', 'Mosaic'],
    'Masala (Spices)': ['Mirch (Chilli)', 'Haldi (Turmeric)', 'Zeera (Cumin)', 'Dhaniya (Coriander)'],
    'Mewa (Dry Fruits)': ['Badam (Almonds)', 'Kaju (Cashew)', 'Kishmish (Raisins)', 'Akhrot (Walnuts)'],
    'Electronics': ['Mobile Phones', 'TV / LED', 'Home Appliances'],
  };

  const subItems = {};
  for (const [itemName, subs] of Object.entries(subItemData)) {
    const item = items[itemName];
    if (!item) continue;
    subItems[itemName] = [];
    for (const subName of subs) {
      const si = await prisma.subItem.create({ data: { name: subName, itemId: item.id } });
      subItems[itemName].push(si);
      console.log(`    └─ Sub-Item: ${subName} (under ${itemName})`);
    }
  }

  // ─── General Rates (city × item) ───
  console.log('\n📊 Creating general rates...');

  const rateMatrix = {
    'Karachi': {
      'Kapas (Cotton)': { rent: 45, labor: 12, bb: 150, tt: 0 },
      'Chawal (Rice)': { rent: 50, labor: 15, bb: 200, tt: 100 },
      'Gehu (Wheat)': { rent: 40, labor: 10, bb: 150, tt: 0 },
      'Cheeni (Sugar)': { rent: 55, labor: 14, bb: 180, tt: 0 },
      'Cement': { rent: 80, labor: 20, bb: 100, tt: 0 },
      'Sarya (Steel Bars)': { rent: 60, labor: 18, bb: 200, tt: 150 },
      'Kapra (Cloth)': { rent: 120, labor: 30, bb: 250, tt: 0 },
      'Dawai (Medicine)': { rent: 200, labor: 40, bb: 300, tt: 0 },
      'Electronics': { rent: 250, labor: 50, bb: 350, tt: 0 },
      'Tiles': { rent: 90, labor: 25, bb: 150, tt: 0 },
      'Lakri (Timber)': { rent: 35, labor: 10, bb: 120, tt: 0 },
      'Mewa (Dry Fruits)': { rent: 70, labor: 20, bb: 250, tt: 100 },
      'Masala (Spices)': { rent: 65, labor: 18, bb: 200, tt: 80 },
      'Sabzi / Phal (Fruits & Vegetables)': { rent: 30, labor: 8, bb: 100, tt: 0 },
      'Furniture': { rent: 300, labor: 60, bb: 400, tt: 0 },
      'Machinery Parts': { rent: 350, labor: 70, bb: 500, tt: 0 },
    },
    'Lahore': {
      'Kapas (Cotton)': { rent: 42, labor: 11, bb: 140, tt: 0 },
      'Chawal (Rice)': { rent: 48, labor: 14, bb: 180, tt: 80 },
      'Gehu (Wheat)': { rent: 38, labor: 9, bb: 130, tt: 0 },
      'Cheeni (Sugar)': { rent: 52, labor: 13, bb: 170, tt: 0 },
      'Cement': { rent: 75, labor: 18, bb: 90, tt: 0 },
      'Sarya (Steel Bars)': { rent: 58, labor: 16, bb: 190, tt: 120 },
      'Kapra (Cloth)': { rent: 110, labor: 28, bb: 230, tt: 0 },
      'Dawai (Medicine)': { rent: 190, labor: 38, bb: 280, tt: 0 },
      'Electronics': { rent: 230, labor: 45, bb: 320, tt: 0 },
      'Tiles': { rent: 85, labor: 22, bb: 140, tt: 0 },
      'Mewa (Dry Fruits)': { rent: 65, labor: 18, bb: 230, tt: 90 },
      'Masala (Spices)': { rent: 60, labor: 16, bb: 190, tt: 70 },
      'Furniture': { rent: 280, labor: 55, bb: 380, tt: 0 },
    },
    'Faisalabad': {
      'Kapas (Cotton)': { rent: 40, labor: 10, bb: 130, tt: 0 },
      'Chawal (Rice)': { rent: 45, labor: 12, bb: 160, tt: 70 },
      'Gehu (Wheat)': { rent: 36, labor: 8, bb: 120, tt: 0 },
      'Cheeni (Sugar)': { rent: 50, labor: 12, bb: 160, tt: 0 },
      'Cement': { rent: 70, labor: 16, bb: 80, tt: 0 },
      'Kapra (Cloth)': { rent: 100, labor: 25, bb: 200, tt: 0 },
      'Sarya (Steel Bars)': { rent: 55, labor: 15, bb: 180, tt: 100 },
      'Tiles': { rent: 80, labor: 20, bb: 130, tt: 0 },
    },
    'Rawalpindi': {
      'Cement': { rent: 85, labor: 22, bb: 110, tt: 0 },
      'Sarya (Steel Bars)': { rent: 62, labor: 18, bb: 210, tt: 140 },
      'Gehu (Wheat)': { rent: 42, labor: 10, bb: 140, tt: 0 },
      'Cheeni (Sugar)': { rent: 54, labor: 14, bb: 175, tt: 0 },
      'Electronics': { rent: 240, labor: 48, bb: 340, tt: 0 },
      'Furniture': { rent: 310, labor: 62, bb: 420, tt: 0 },
      'Dawai (Medicine)': { rent: 195, labor: 40, bb: 290, tt: 0 },
    },
    'Multan': {
      'Kapas (Cotton)': { rent: 38, labor: 9, bb: 120, tt: 0 },
      'Chawal (Rice)': { rent: 44, labor: 11, bb: 155, tt: 60 },
      'Gehu (Wheat)': { rent: 35, labor: 8, bb: 110, tt: 0 },
      'Cheeni (Sugar)': { rent: 48, labor: 11, bb: 150, tt: 0 },
      'Mewa (Dry Fruits)': { rent: 60, labor: 16, bb: 220, tt: 80 },
      'Masala (Spices)': { rent: 55, labor: 14, bb: 180, tt: 60 },
      'Sabzi / Phal (Fruits & Vegetables)': { rent: 28, labor: 7, bb: 90, tt: 0 },
    },
    'Hyderabad': {
      'Kapas (Cotton)': { rent: 43, labor: 11, bb: 135, tt: 0 },
      'Chawal (Rice)': { rent: 47, labor: 13, bb: 175, tt: 85 },
      'Cheeni (Sugar)': { rent: 51, labor: 13, bb: 165, tt: 0 },
      'Tiles': { rent: 82, labor: 21, bb: 135, tt: 0 },
      'Lakri (Timber)': { rent: 33, labor: 9, bb: 110, tt: 0 },
    },
    'Peshawar': {
      'Gehu (Wheat)': { rent: 44, labor: 11, bb: 150, tt: 0 },
      'Cheeni (Sugar)': { rent: 56, labor: 15, bb: 185, tt: 0 },
      'Cement': { rent: 88, labor: 24, bb: 115, tt: 0 },
      'Sarya (Steel Bars)': { rent: 64, labor: 19, bb: 220, tt: 160 },
      'Mewa (Dry Fruits)': { rent: 72, labor: 22, bb: 260, tt: 110 },
      'Furniture': { rent: 320, labor: 65, bb: 430, tt: 0 },
    },
    'Quetta': {
      'Gehu (Wheat)': { rent: 46, labor: 12, bb: 160, tt: 0 },
      'Cheeni (Sugar)': { rent: 58, labor: 16, bb: 190, tt: 0 },
      'Cement': { rent: 90, labor: 25, bb: 120, tt: 0 },
      'Sabzi / Phal (Fruits & Vegetables)': { rent: 32, labor: 9, bb: 105, tt: 0 },
      'Mewa (Dry Fruits)': { rent: 75, labor: 22, bb: 270, tt: 120 },
    },
    'Sialkot': {
      'Kapra (Cloth)': { rent: 105, labor: 26, bb: 210, tt: 0 },
      'Electronics': { rent: 220, labor: 42, bb: 310, tt: 0 },
      'Machinery Parts': { rent: 330, labor: 65, bb: 480, tt: 0 },
      'Dawai (Medicine)': { rent: 185, labor: 36, bb: 270, tt: 0 },
    },
    'Gujranwala': {
      'Sarya (Steel Bars)': { rent: 56, labor: 15, bb: 185, tt: 110 },
      'Cement': { rent: 72, labor: 17, bb: 85, tt: 0 },
      'Tiles': { rent: 78, labor: 19, bb: 125, tt: 0 },
      'Machinery Parts': { rent: 340, labor: 68, bb: 490, tt: 0 },
    },
    'Sukkur': {
      'Kapas (Cotton)': { rent: 41, labor: 10, bb: 125, tt: 0 },
      'Chawal (Rice)': { rent: 46, labor: 12, bb: 165, tt: 75 },
      'Gehu (Wheat)': { rent: 37, labor: 9, bb: 115, tt: 0 },
      'Cheeni (Sugar)': { rent: 50, labor: 12, bb: 155, tt: 0 },
    },
    'Mardan': {
      'Gehu (Wheat)': { rent: 43, labor: 10, bb: 145, tt: 0 },
      'Cheeni (Sugar)': { rent: 55, labor: 14, bb: 180, tt: 0 },
      'Sabzi / Phal (Fruits & Vegetables)': { rent: 29, labor: 7, bb: 95, tt: 0 },
      'Mewa (Dry Fruits)': { rent: 68, labor: 20, bb: 245, tt: 100 },
    },
  };

  let rateCount = 0;
  for (const [cityName, itemRates] of Object.entries(rateMatrix)) {
    const cityId = cities[cityName];
    for (const [itemName, rates] of Object.entries(itemRates)) {
      const item = items[itemName];
      if (!cityId || !item) continue;
      await prisma.generalRate.create({
        data: {
          cityId, itemId: item.id,
          rentRate: rates.rent, laborRate: rates.labor,
          biltyCharges: rates.bb, tt: rates.tt,
        },
      });
      rateCount++;
    }
  }
  console.log(`✅ ${rateCount} general rates created`);

  // ─── Sub-Item Rates (for items with sub-items) ───
  console.log('\n📊 Creating sub-item rates...');
  let subRateCount = 0;

  // Rice sub-item rates for key cities
  const riceSubRates = {
    'Karachi': { 'Basmati': { rent: 60, labor: 18 }, 'IRRI-6': { rent: 45, labor: 12 }, 'Sella': { rent: 55, labor: 15 }, 'Brown Rice': { rent: 65, labor: 20 } },
    'Lahore': { 'Basmati': { rent: 58, labor: 17 }, 'IRRI-6': { rent: 42, labor: 11 }, 'Sella': { rent: 52, labor: 14 } },
    'Multan': { 'Basmati': { rent: 54, labor: 15 }, 'IRRI-6': { rent: 40, labor: 10 }, 'Sella': { rent: 48, labor: 13 } },
    'Sukkur': { 'Basmati': { rent: 56, labor: 16 }, 'IRRI-6': { rent: 41, labor: 10 }, 'Sella': { rent: 50, labor: 13 } },
    'Hyderabad': { 'Basmati': { rent: 57, labor: 16 }, 'IRRI-6': { rent: 43, labor: 11 }, 'Sella': { rent: 51, labor: 14 } },
  };
  for (const [cityName, subRates] of Object.entries(riceSubRates)) {
    const cityId = cities[cityName];
    const itemId = items['Chawal (Rice)'].id;
    for (const [subName, rates] of Object.entries(subRates)) {
      const sub = (subItems['Chawal (Rice)'] || []).find(s => s.name === subName);
      if (!sub) continue;
      await prisma.generalRate.create({
        data: { cityId, itemId, subItemId: sub.id, rentRate: rates.rent, laborRate: rates.labor, biltyCharges: 0, tt: 0 },
      });
      subRateCount++;
    }
  }

  // Cloth sub-item rates
  const clothSubRates = {
    'Karachi': { 'Cotton Fabric': { rent: 130, labor: 32 }, 'Silk': { rent: 180, labor: 45 }, 'Polyester': { rent: 100, labor: 25 }, 'Denim': { rent: 140, labor: 35 } },
    'Faisalabad': { 'Cotton Fabric': { rent: 110, labor: 28 }, 'Silk': { rent: 160, labor: 40 }, 'Polyester': { rent: 90, labor: 22 }, 'Denim': { rent: 120, labor: 30 } },
    'Lahore': { 'Cotton Fabric': { rent: 120, labor: 30 }, 'Silk': { rent: 170, labor: 42 }, 'Polyester': { rent: 95, labor: 24 } },
    'Sialkot': { 'Cotton Fabric': { rent: 115, labor: 28 }, 'Silk': { rent: 155, labor: 38 }, 'Polyester': { rent: 88, labor: 22 } },
  };
  for (const [cityName, subRates] of Object.entries(clothSubRates)) {
    const cityId = cities[cityName];
    const itemId = items['Kapra (Cloth)'].id;
    for (const [subName, rates] of Object.entries(subRates)) {
      const sub = (subItems['Kapra (Cloth)'] || []).find(s => s.name === subName);
      if (!sub) continue;
      await prisma.generalRate.create({
        data: { cityId, itemId, subItemId: sub.id, rentRate: rates.rent, laborRate: rates.labor, biltyCharges: 0, tt: 0 },
      });
      subRateCount++;
    }
  }

  // Spices sub-item rates
  const spiceSubRates = {
    'Karachi': { 'Mirch (Chilli)': { rent: 70, labor: 20 }, 'Haldi (Turmeric)': { rent: 60, labor: 16 }, 'Zeera (Cumin)': { rent: 80, labor: 22 }, 'Dhaniya (Coriander)': { rent: 55, labor: 15 } },
    'Multan': { 'Mirch (Chilli)': { rent: 60, labor: 16 }, 'Haldi (Turmeric)': { rent: 50, labor: 13 }, 'Zeera (Cumin)': { rent: 70, labor: 18 } },
    'Lahore': { 'Mirch (Chilli)': { rent: 65, labor: 18 }, 'Haldi (Turmeric)': { rent: 55, labor: 15 }, 'Zeera (Cumin)': { rent: 75, labor: 20 } },
  };
  for (const [cityName, subRates] of Object.entries(spiceSubRates)) {
    const cityId = cities[cityName];
    const itemId = items['Masala (Spices)'].id;
    for (const [subName, rates] of Object.entries(subRates)) {
      const sub = (subItems['Masala (Spices)'] || []).find(s => s.name === subName);
      if (!sub) continue;
      await prisma.generalRate.create({
        data: { cityId, itemId, subItemId: sub.id, rentRate: rates.rent, laborRate: rates.labor, biltyCharges: 0, tt: 0 },
      });
      subRateCount++;
    }
  }

  console.log(`✅ ${subRateCount} sub-item rates created`);

  // ─── Parties (Receivers & Senders) ───
  console.log('\n👥 Creating parties...');
  let partyCount = 0;

  const partyData = [
    // Karachi parties
    { name: 'Al-Noor Trading', cityId: cities['Karachi'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 48, labor: 13, biltyCharges: 160, tt: 0 },
    { name: 'Hussain Cotton Mills', cityId: cities['Karachi'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 50, labor: 14, biltyCharges: 170, tt: 0 },
    { name: 'Karachi Rice Exports', cityId: cities['Karachi'], itemId: items['Chawal (Rice)'].id, partyType: 'RECEIVER', rent: 55, labor: 16, biltyCharges: 220, tt: 120 },
    { name: 'Ahmed Brothers', cityId: cities['Karachi'], itemId: items['Cheeni (Sugar)'].id, partyType: 'RECEIVER', rent: 58, labor: 15, biltyCharges: 190, tt: 0 },
    { name: 'Star Electronics', cityId: cities['Karachi'], itemId: items['Electronics'].id, partyType: 'RECEIVER', rent: 270, labor: 55, biltyCharges: 380, tt: 0 },
    { name: 'Pak Cement Depot', cityId: cities['Karachi'], itemId: items['Cement'].id, partyType: 'RECEIVER', rent: 85, labor: 22, biltyCharges: 110, tt: 0 },
    { name: 'Javed Steel', cityId: cities['Karachi'], itemId: items['Sarya (Steel Bars)'].id, partyType: 'RECEIVER', rent: 65, labor: 20, biltyCharges: 220, tt: 170 },
    { name: 'Medico Pharma', cityId: cities['Karachi'], itemId: items['Dawai (Medicine)'].id, partyType: 'RECEIVER', rent: 220, labor: 45, biltyCharges: 320, tt: 0 },
    { name: 'Royal Furniture House', cityId: cities['Karachi'], itemId: items['Furniture'].id, partyType: 'RECEIVER', rent: 320, labor: 65, biltyCharges: 420, tt: 0 },
    { name: 'Iqbal Dry Fruits', cityId: cities['Karachi'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 75, labor: 22, biltyCharges: 270, tt: 120 },

    // Karachi senders
    { name: 'Nolakha Godown', cityId: cities['Karachi'], itemId: items['Kapas (Cotton)'].id, partyType: 'SENDER', rent: 47, labor: 12, biltyCharges: 155, tt: 0 },
    { name: 'Port Warehouse', cityId: cities['Karachi'], itemId: items['Chawal (Rice)'].id, partyType: 'SENDER', rent: 52, labor: 15, biltyCharges: 210, tt: 100 },

    // Lahore parties
    { name: 'Punjab Textiles', cityId: cities['Lahore'], itemId: items['Kapra (Cloth)'].id, partyType: 'RECEIVER', rent: 115, labor: 30, biltyCharges: 240, tt: 0 },
    { name: 'Lahore Steel Works', cityId: cities['Lahore'], itemId: items['Sarya (Steel Bars)'].id, partyType: 'RECEIVER', rent: 62, labor: 18, biltyCharges: 200, tt: 130 },
    { name: 'Rashid Grain Market', cityId: cities['Lahore'], itemId: items['Gehu (Wheat)'].id, partyType: 'RECEIVER', rent: 0, labor: 0 },
    { name: 'Data Darbar Sugar', cityId: cities['Lahore'], itemId: items['Cheeni (Sugar)'].id, partyType: 'RECEIVER', rent: 55, labor: 14, biltyCharges: 180, tt: 0 },
    { name: 'Lahore Electronics Mall', cityId: cities['Lahore'], itemId: items['Electronics'].id, partyType: 'RECEIVER', rent: 240, labor: 48, biltyCharges: 340, tt: 0 },
    { name: 'Hafiz Rice Traders', cityId: cities['Lahore'], itemId: items['Chawal (Rice)'].id, partyType: 'RECEIVER', rent: 52, labor: 16, biltyCharges: 195, tt: 90 },
    { name: 'Badshahi Dry Fruits', cityId: cities['Lahore'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 68, labor: 20, biltyCharges: 240, tt: 100 },
    { name: 'Anarkali Masala House', cityId: cities['Lahore'], itemId: items['Masala (Spices)'].id, partyType: 'RECEIVER', rent: 63, labor: 17, biltyCharges: 200, tt: 75 },

    // Faisalabad parties
    { name: 'Faisalabad Kapra Market', cityId: cities['Faisalabad'], itemId: items['Kapra (Cloth)'].id, partyType: 'RECEIVER', rent: 108, labor: 27, biltyCharges: 215, tt: 0 },
    { name: 'Lyallpur Cotton', cityId: cities['Faisalabad'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 43, labor: 11, biltyCharges: 140, tt: 0 },
    { name: 'Chiniot Furniture', cityId: cities['Faisalabad'], itemId: items['Furniture'].id, partyType: 'RECEIVER', rent: 0, labor: 0 },
    { name: 'Faisalabad Cement Store', cityId: cities['Faisalabad'], itemId: items['Cement'].id, partyType: 'RECEIVER', rent: 0, labor: 0 },
    { name: 'Ghulam Tiles', cityId: cities['Faisalabad'], itemId: items['Tiles'].id, partyType: 'RECEIVER', rent: 85, labor: 22, biltyCharges: 140, tt: 0 },

    // Rawalpindi parties
    { name: 'Pindi Construction', cityId: cities['Rawalpindi'], itemId: items['Cement'].id, partyType: 'RECEIVER', rent: 90, labor: 24, biltyCharges: 120, tt: 0 },
    { name: 'Raja Steel', cityId: cities['Rawalpindi'], itemId: items['Sarya (Steel Bars)'].id, partyType: 'RECEIVER', rent: 66, labor: 20, biltyCharges: 225, tt: 155 },
    { name: 'Saddar Electronics', cityId: cities['Rawalpindi'], itemId: items['Electronics'].id, partyType: 'RECEIVER', rent: 255, labor: 52, biltyCharges: 360, tt: 0 },
    { name: 'Aabpara Furniture', cityId: cities['Rawalpindi'], itemId: items['Furniture'].id, partyType: 'RECEIVER', rent: 325, labor: 66, biltyCharges: 440, tt: 0 },

    // Multan parties
    { name: 'Multan Cotton Ginners', cityId: cities['Multan'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 40, labor: 10, biltyCharges: 130, tt: 0 },
    { name: 'Hussainabad Grain', cityId: cities['Multan'], itemId: items['Gehu (Wheat)'].id, partyType: 'RECEIVER', rent: 0, labor: 0 },
    { name: 'Sohan Halwa & Dry Fruits', cityId: cities['Multan'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 63, labor: 18, biltyCharges: 235, tt: 90 },
    { name: 'Chowk Bazaar Spices', cityId: cities['Multan'], itemId: items['Masala (Spices)'].id, partyType: 'RECEIVER', rent: 58, labor: 15, biltyCharges: 190, tt: 65 },

    // Peshawar parties
    { name: 'Qissa Khwani Dry Fruits', cityId: cities['Peshawar'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 76, labor: 24, biltyCharges: 275, tt: 120 },
    { name: 'Peshawar Cement Depot', cityId: cities['Peshawar'], itemId: items['Cement'].id, partyType: 'RECEIVER', rent: 92, labor: 26, biltyCharges: 120, tt: 0 },
    { name: 'Hayatabad Furniture', cityId: cities['Peshawar'], itemId: items['Furniture'].id, partyType: 'RECEIVER', rent: 335, labor: 68, biltyCharges: 450, tt: 0 },

    // Quetta parties
    { name: 'Quetta Dry Fruit Market', cityId: cities['Quetta'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 78, labor: 24, biltyCharges: 280, tt: 130 },
    { name: 'Balochistan Cement', cityId: cities['Quetta'], itemId: items['Cement'].id, partyType: 'RECEIVER', rent: 95, labor: 28, biltyCharges: 130, tt: 0 },

    // Hyderabad parties
    { name: 'Hyderabad Cotton Agency', cityId: cities['Hyderabad'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 46, labor: 12, biltyCharges: 145, tt: 0 },
    { name: 'Sindh Rice Mills', cityId: cities['Hyderabad'], itemId: items['Chawal (Rice)'].id, partyType: 'RECEIVER', rent: 50, labor: 14, biltyCharges: 185, tt: 95 },

    // Sialkot parties
    { name: 'Sialkot Sports Goods', cityId: cities['Sialkot'], itemId: items['Machinery Parts'].id, partyType: 'RECEIVER', rent: 345, labor: 68, biltyCharges: 500, tt: 0 },
    { name: 'Surgical Instruments Co', cityId: cities['Sialkot'], itemId: items['Dawai (Medicine)'].id, partyType: 'RECEIVER', rent: 195, labor: 40, biltyCharges: 285, tt: 0 },

    // Gujranwala parties
    { name: 'Gujranwala Iron Market', cityId: cities['Gujranwala'], itemId: items['Sarya (Steel Bars)'].id, partyType: 'RECEIVER', rent: 60, labor: 17, biltyCharges: 195, tt: 120 },
    { name: 'Wazirabad Cutlery', cityId: cities['Gujranwala'], itemId: items['Machinery Parts'].id, partyType: 'RECEIVER', rent: 355, labor: 72, biltyCharges: 510, tt: 0 },

    // Sukkur parties
    { name: 'Sukkur Rice Traders', cityId: cities['Sukkur'], itemId: items['Chawal (Rice)'].id, partyType: 'RECEIVER', rent: 49, labor: 13, biltyCharges: 175, tt: 80 },
    { name: 'Upper Sindh Cotton', cityId: cities['Sukkur'], itemId: items['Kapas (Cotton)'].id, partyType: 'RECEIVER', rent: 44, labor: 11, biltyCharges: 135, tt: 0 },

    // Mardan parties
    { name: 'Mardan Fruit Mandi', cityId: cities['Mardan'], itemId: items['Sabzi / Phal (Fruits & Vegetables)'].id, partyType: 'RECEIVER', rent: 32, labor: 8, biltyCharges: 100, tt: 0 },
    { name: 'Takht Bhai Dry Fruits', cityId: cities['Mardan'], itemId: items['Mewa (Dry Fruits)'].id, partyType: 'RECEIVER', rent: 72, labor: 22, biltyCharges: 255, tt: 110 },
  ];

  for (const p of partyData) {
    await prisma.party.create({ data: p });
    partyCount++;
  }
  console.log(`✅ ${partyCount} parties created`);

  // ─── Summary ───
  console.log('\n════════════════════════════════════════');
  console.log('🎉 FRESH SEED COMPLETE!');
  console.log(`   Cities:      ${Object.keys(cities).length}`);
  console.log(`   Items:       ${Object.keys(items).length}`);
  console.log(`   Sub-Items:   ${Object.values(subItems).flat().length}`);
  console.log(`   Gen. Rates:  ${rateCount}`);
  console.log(`   Sub Rates:   ${subRateCount}`);
  console.log(`   Parties:     ${partyCount}`);
  console.log(`   Vouchers:    0 (clean start)`);
  console.log('════════════════════════════════════════\n');
}

main()
  .catch((e) => { console.error('❌ Seed error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
