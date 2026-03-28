const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function clean() {
  await prisma.auditLog.deleteMany({});
  await prisma.cashRecovery.deleteMany({});
  await prisma.backupLog.deleteMany({});
  
  // Detach bilties first
  await prisma.bilty.updateMany({ data: { voucherId: null } });
  await prisma.voucher.deleteMany({});
  await prisma.bilty.deleteMany({});
  console.log('Cleaned operational data!');
}
clean().catch(console.error).finally(() => prisma.$disconnect());
