const router = require('express').Router();
const prisma = require('../db');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const path = require('path');
const fs = require('fs');

const DB_PATH = process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('file:')
  ? process.env.DATABASE_URL.replace('file:', '')
  : path.resolve(__dirname, '../../prisma/tms.db');

// POST /api/backup/create — Create SQLite file backup
router.post('/create', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { backupPath } = req.body;
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `tms_backup_${timestamp}.db`;
    const fullPath = path.join(backupPath || '.', fileName);

    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    if (!fs.existsSync(DB_PATH)) {
      return res.status(404).json({ error: 'Database file not found at ' + DB_PATH });
    }

    fs.copyFileSync(DB_PATH, fullPath);

    const stats = fs.statSync(fullPath);
    const sizeMb = parseFloat((stats.size / (1024 * 1024)).toFixed(2));

    const log = await prisma.backupLog.create({
      data: { backupPath: fullPath, sizeMb },
    });

    res.json({ success: true, log });
  } catch (err) {
    console.error('Backup error:', err);
    res.status(500).json({ error: 'Backup failed: ' + err.message });
  }
});

// POST /api/backup/restore — Restore from .db file
router.post('/restore', authMiddleware, adminOnly, async (req, res) => {
  try {
    const { filePath } = req.body;

    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(400).json({ error: 'Valid file path required.' });
    }

    // copy to DB_PATH
    fs.copyFileSync(filePath, DB_PATH);
    res.json({ success: true, message: 'Restore completed. Application may require a restart.' });
  } catch (err) {
    console.error('Restore error:', err);
    res.status(500).json({ error: 'Restore failed: ' + err.message });
  }
});

// GET /api/backup/history — List backup logs
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const logs = await prisma.backupLog.findMany({
      orderBy: { takenAt: 'desc' },
      take: 50,
    });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch backup history.' });
  }
});

module.exports = router;
