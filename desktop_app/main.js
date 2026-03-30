const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');
const { spawn, execSync } = require('child_process');
const fs = require('fs');

const isDev = !app.isPackaged;

let mainWindow;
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
      // Start Express Server directly with SQLite
      console.log('Starting Express server...');
      const serverScript = path.join(__dirname, '../server/src/index.js');
      
      // Persist SQLite DB in the user's secure AppData folder
      const dbPath = path.join(app.getPath('userData'), 'tms.db');
      
      // On first launch, copy the pre-built pristine DB to AppData
      if (!fs.existsSync(dbPath)) {
        console.log('First run: Copying pre-built database...');
        const bundledDb = path.join(__dirname, '../server/prisma/tms.db');
        if (fs.existsSync(bundledDb)) {
          fs.copyFileSync(bundledDb, dbPath);
        } else {
          console.error('Fatal: Bundled database not found inside installer!');
        }
      }
      
      // Pass the local DB URL to Express
      const env = { 
        ...process.env, 
        ELECTRON_RUN_AS_NODE: '1',
        DATABASE_URL: `file:${dbPath.replace(/\\/g, '/')}`,
        PORT: '3001',
        JWT_SECRET: 'local-offline-secret-key-tms'
      };

      expressProcess = spawn(process.execPath, [serverScript], { env, stdio: 'inherit' });
      
      resolve();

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
});  
     