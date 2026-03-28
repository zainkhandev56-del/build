const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');
const { spawn, execSync } = require('child_process');
const fs = require('fs');

const isDev = !app.isPackaged;

let mainWindow;
let pgProcess;
let expressProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 700,
    title: 'TMS — Transport Management System',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // Production
    mainWindow.loadFile(path.join(__dirname, '../client/dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function startServices() {
  if (isDev) return Promise.resolve(); // Dev mode runs services manually

  return new Promise((resolve, reject) => {
    try {
      // 1. Start PostgreSQL
      const pgBin = path.join(process.resourcesPath, 'postgres/bin/pg_ctl.exe');
      const pgData = path.join(app.getPath('userData'), 'pg_data');
      
      // Init DB if not exists
      if (!fs.existsSync(pgData)) {
        console.log('Initializing database cluster...');
        execSync(`"${path.join(process.resourcesPath, 'postgres/bin/initdb.exe')}" -D "${pgData}" -U postgres -E UTF8`);
      }

      console.log('Starting PostgreSQL...');
      pgProcess = spawn(pgBin, ['start', '-D', pgData, '-l', path.join(app.getPath('userData'), 'pg_log.txt')]);

      pgProcess.on('close', (code) => {
        console.log(`PostgreSQL exited with code ${code}`);
      });

      // Simple delay to let PG boot (could be more robust by pinging 5432)
      setTimeout(() => {
        // 2. Start Express Server
        console.log('Starting Express server...');
        const serverScript = path.join(__dirname, '../server/src/index.js');
        
        // Pass the local DB URL to Express
        const env = { 
          ...process.env, 
          DATABASE_URL: `postgresql://postgres@localhost:5432/postgres?schema=public`,
          PORT: '3001',
          JWT_SECRET: 'local-offline-secret-key-tms'
        };
        
        // Run Prisma migrations on startup
        try {
          execSync(`npx prisma migrate deploy --schema="${path.join(__dirname, '../server/prisma/schema.prisma')}"`, { env });
        } catch (e) {
          console.error('Migration failed during startup:', e.message);
        }

        expressProcess = spawn(process.execPath, [serverScript], { env, stdio: 'inherit' });
        
        resolve();
      }, 3000);

    } catch (err) {
      dialog.showErrorBox('Startup Error', `Failed to start backend services: ${err.message}`);
      reject(err);
    }
  });
}

app.whenReady().then(() => {
  startServices().then(() => {
    createWindow();
  }).catch((err) => {
    console.error('Boot sequence failed:', err);
    app.quit();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Cleanup processes on exit
app.on('will-quit', () => {
  if (expressProcess) expressProcess.kill();
  if (pgProcess) {
    const pgBin = path.join(process.resourcesPath, 'postgres/bin/pg_ctl.exe');
    const pgData = path.join(app.getPath('userData'), 'pg_data');
    try {
      execSync(`"${pgBin}" stop -D "${pgData}" -m fast`);
    } catch (e) {
      console.error('Failed to stop PG cleanly:', e);
    }
  }
});
