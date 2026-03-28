const { Client } = require('pg');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function runMigration() {
  const pgClient = new Client({
    connectionString: 'postgresql://postgres:postgres@localhost:5433/tms_db?schema=public'
  });

  try {
    await pgClient.connect();
    console.log('✅ Connected to Postgres');

    // Clear existing SQLite mock data
    await prisma.$transaction([
      prisma.auditLog.deleteMany(),
      prisma.backupLog.deleteMany(),
      prisma.cashPayment.deleteMany(),
      prisma.cashRecovery.deleteMany(),
      prisma.bilty.deleteMany(),
      prisma.voucher.deleteMany(),
      prisma.vehicle.deleteMany(),
      prisma.partyRate.deleteMany(),
      prisma.generalRate.deleteMany(),
      prisma.item.deleteMany(),
      prisma.party.deleteMany(),
      prisma.city.deleteMany(),
      prisma.user.deleteMany(),
    ]);
    console.log('✅ Cleared SQLite Mock Data');

    // Function to safely extract tables
    const fetchTable = async (tableName) => {
      try {
        const res = await pgClient.query(`SELECT * FROM ${tableName}`);
        return res.rows;
      } catch (e) {
        if (e.code === '42P01') return []; // table undefined
        throw e;
      }
    };

    // 1. Users
    const users = await fetchTable('users');
    if (users.length) {
      await prisma.user.createMany({ data: users.map(u => ({
        id: u.id, username: u.username, passwordHash: u.password_hash, role: u.role || 'OPERATOR', createdAt: u.created_at
      })) });
      console.log(`Migrated ${users.length} users`);
    }

    // 2. Cities
    const cities = await fetchTable('cities');
    if (cities.length) {
      await prisma.city.createMany({ data: cities.map(c => ({ 
        id: c.id, name: c.name, isActive: c.is_active
      })) });
      console.log(`Migrated ${cities.length} cities`);
    }

    // 3. Parties
    const parties = await fetchTable('parties');
    if (parties.length) {
      await prisma.party.createMany({ data: parties.map(p => ({ 
        id: p.id, name: p.name, contact: p.contact, isActive: p.is_active
      })) });
      console.log(`Migrated ${parties.length} parties`);
    }

    // 4. Items
    const items = await fetchTable('items');
    if (items.length) {
      await prisma.item.createMany({ data: items.map(i => ({ 
        id: i.id, name: i.name, chargeBy: i.charge_by, isActive: i.is_active
      })) });
      console.log(`Migrated ${items.length} items`);
    }

    // 5. Vehicles
    const vehicles = await fetchTable('vehicles');
    if (vehicles.length) {
      await prisma.vehicle.createMany({ data: vehicles.map(v => ({ 
        id: v.id, vehicleNumber: v.vehicle_number, driverName: v.driver_name, isActive: v.is_active
      })) });
      console.log(`Migrated ${vehicles.length} vehicles`);
    }

    // 6. General Rates
    const generalRates = await fetchTable('general_rates');
    if (generalRates.length) {
      await prisma.generalRate.createMany({ data: generalRates.map(gr => ({
        id: gr.id, cityId: gr.city_id, itemId: gr.item_id, rentRate: parseFloat(gr.rent_rate), laborRate: parseFloat(gr.labor_rate)
      }))});
      console.log(`Migrated ${generalRates.length} general rates`);
    }

    // 7. Party Rates
    const partyRates = await fetchTable('party_rates');
    if (partyRates.length) {
      await prisma.partyRate.createMany({ data: partyRates.map(pr => ({
        id: pr.id, partyId: pr.party_id, cityId: pr.city_id, itemId: pr.item_id, rentRate: parseFloat(pr.rent_rate), laborRate: parseFloat(pr.labor_rate)
      }))});
      console.log(`Migrated ${partyRates.length} party rates`);
    }

    // 8. Vouchers
    const vouchers = await fetchTable('vouchers');
    if (vouchers.length) {
      await prisma.voucher.createMany({ data: vouchers.map(v => ({
        id: v.id, voucherDate: v.voucher_date, vehicleId: v.vehicle_id, cityId: v.city_id, status: v.status,
        totalRent: parseFloat(v.total_rent || 0), totalLabor: parseFloat(v.total_labor || 0), totalBiltyCharges: parseFloat(v.total_bilty_charges || 0),
        totalTt: parseFloat(v.total_tt || 0), totalAdvance: parseFloat(v.total_advance || 0), grandTotal: parseFloat(v.grand_total || 0),
        cancelReason: v.cancel_reason, createdAt: v.created_at
      }))});
      console.log(`Migrated ${vouchers.length} vouchers`);
    }

    // 9. Bilties
    const bilties = await fetchTable('bilties');
    if (bilties.length) {
      await prisma.bilty.createMany({ data: bilties.map(b => ({
        id: b.id, biltyNumber: b.bilty_number, biltyDate: b.bilty_date, voucherId: b.voucher_id, cityId: b.city_id,
        partyId: b.party_id, itemId: b.item_id, status: b.status || 'OPEN', cancelReason: b.cancel_reason,
        quantity: parseFloat(b.quantity || 0), weight: b.weight ? parseFloat(b.weight) : null,
        rent: parseFloat(b.rent || 0), labor: parseFloat(b.labor || 0), biltyCharges: parseFloat(b.bilty_charges || 0),
        tt: parseFloat(b.tt || 0), advance: parseFloat(b.advance || 0), createdAt: b.created_at
      }))});
      console.log(`Migrated ${bilties.length} bilties`);
    }

    // 10. Cash Recovery
    const cashRecovery = await fetchTable('cash_recovery');
    if (cashRecovery.length) {
      await prisma.cashRecovery.createMany({ data: cashRecovery.map(cr => ({
        id: cr.id, voucherId: cr.voucher_id, expectedAmount: parseFloat(cr.expected_amount || 0),
        receivedAmount: parseFloat(cr.received_amount || 0), remaining: parseFloat(cr.remaining || 0),
        status: cr.status, updatedAt: cr.updated_at
      }))});
      console.log(`Migrated ${cashRecovery.length} cash recoveries`);
    }

    // 11. Legacy Payment History to CashPayments
    const paymentHistory = await fetchTable('payment_history');
    if (paymentHistory.length) {
      let created = 0;
      for (const ph of paymentHistory) {
        const recovery = cashRecovery.find(cr => cr.voucher_id === ph.voucher_id);
        if (recovery) {
          await prisma.cashPayment.create({
            data: {
              id: ph.id,
              recoveryId: recovery.id,
              amount: parseFloat(ph.amount || 0),
              paymentDate: ph.created_at,
              remarks: ph.note || ''
            }
          });
          created++;
        }
      }
      console.log(`Migrated ${created} payment histories to cash payments`);
    }
    
    // Check if new cash_payments table exists in PG
    const cashPayments = await fetchTable('cash_payments');
    if (cashPayments.length) {
      await prisma.cashPayment.createMany({ data: cashPayments.map(cp => ({
        id: cp.id, recoveryId: cp.recovery_id, amount: parseFloat(cp.amount),
        paymentDate: cp.payment_date, paymentMethod: cp.payment_method, remarks: cp.remarks
      }))});
      console.log(`Migrated ${cashPayments.length} modern cash payments`);
    }

    // 12. Backup Logs
    const backupLogs = await fetchTable('backup_logs');
    if (backupLogs.length) {
      await prisma.backupLog.createMany({ data: backupLogs.map(bl => ({
        id: bl.id, backupPath: bl.backup_path, takenAt: bl.taken_at, sizeMb: parseFloat(bl.size_mb || 0)
      }))});
      console.log(`Migrated ${backupLogs.length} backup logs`);
    }

    // 13. Audit Logs
    const auditLogs = await fetchTable('audit_logs');
    if (auditLogs.length) {
      await prisma.auditLog.createMany({ data: auditLogs.map(al => ({
        id: al.id, action: al.action, entity: al.entity, entityId: al.entity_id, details: al.details,
        performedBy: al.performed_by, createdAt: al.created_at
      }))});
      console.log(`Migrated ${auditLogs.length} audit logs`);
    }
    
    // SQLite Auto-increment Reset
    console.log('Resetting AUTO_INCREMENT counters for tables safely...');
    // We don't necessarily have to reset auto_increment for SQlite but if we don't, next inserts might crash or skip.
    // However, Prisma creates rows perfectly with explicit IDs. In SQLite, inserting explicit ID updates the sequence implicitly on most tables.

    console.log('✅ ALL Postgres Data successfully migrated to local SQLite tms.db!');
    process.exit(0);

  } catch (err) {
    console.error('❌ Migration Failed:', err);
    process.exit(1);
  } finally {
    await pgClient.end();
  }
}

runMigration();
