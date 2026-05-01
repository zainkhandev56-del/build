require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/cities', require('./routes/cities'));
app.use('/api/parties', require('./routes/parties'));
app.use('/api/items', require('./routes/items'));
app.use('/api/rates', require('./routes/rates'));
app.use('/api/bilties', require('./routes/bilties'));
app.use('/api/vouchers', require('./routes/vouchers'));
app.use('/api/subitems', require('./routes/subitems'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/cash', require('./routes/cash'));
app.use('/api/backup', require('./routes/backup'));
app.use('/api/print', require('./routes/print'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/expenses', require('./routes/expenses'));
const { router: auditRouter } = require('./routes/audit');
app.use('/api/audit', auditRouter);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`✅ TMS Server running on http://localhost:${PORT}`);

  // ─── Automated Nightly Backup (11:59 PM daily) ───
  const cron = require('node-cron');
  const { execSync } = require('child_process');
  const path = require('path');
  const fs = require('fs');
  const prisma = require('./db');

  cron.schedule('59 23 * * *', async () => {
    try {
      const dbUrl = process.env.DATABASE_URL;
      const dbPath = dbUrl.startsWith('file:') ? dbUrl.replace('file:', '') : path.resolve(__dirname, '../../prisma/tms.db');
      
      const backupDir = process.env.AUTO_BACKUP_PATH || path.resolve(__dirname, '../../backups');
      if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `tms_auto_backup_${timestamp}.db`;
      const fullPath = path.join(backupDir, fileName);

      fs.copyFileSync(dbPath, fullPath);
      const stats = fs.statSync(fullPath);
      const sizeMb = parseFloat((stats.size / (1024 * 1024)).toFixed(2));

      await prisma.backupLog.create({ data: { backupPath: fullPath, sizeMb } });
      console.log(`🗄️  Auto backup completed: ${fullPath} (${sizeMb} MB)`);
    } catch (err) {
      console.error('❌ Auto backup failed:', err.message);
    }
  });

  console.log('🕐 Auto-backup cron scheduled (daily at 11:59 PM)');
});

module.exports = app;
// trigger nodemon restart
