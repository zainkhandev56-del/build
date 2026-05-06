const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('path');
const { spawn, execSync } = require('child_process');
const fs = require('fs');

const isDev = !app.isPackaged;

let mainWindow;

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

  // Create a custom menu to avoid Windows 11 hidden folder friction
  const { Menu } = require('electron');
  const template = [
    {
      label: 'Tools',
      submenu: [
        {
          label: 'Factory Reset Database',
          click: async () => {
            const response = await dialog.showMessageBox(mainWindow, {
              type: 'warning',
              buttons: ['Cancel', 'Yes, Format Database'],
              title: 'Factory Reset',
              message: 'Are you sure you want to FORMAT the database? This perfectly restores all master data and wipes all custom records.'
            });
            if (response.response === 1) {
              try {
                const fs = require('fs');
                const dbPath = path.join(app.getPath('userData'), 'tms.db');
                const bundledDb = path.join(__dirname, '../server/prisma/tms.db');
                if (fs.existsSync(bundledDb)) {
                  fs.copyFileSync(bundledDb, dbPath);
                  dialog.showMessageBoxSync({ message: 'Database reset successful! The application will now restart with fresh Data.', type: 'info' });
                  app.relaunch();
                  app.exit();
                } else {
                  dialog.showErrorBox('Error', 'Original pristine database not found inside the installer.');
                }
              } catch (e) {
                dialog.showErrorBox('Error', 'Reset failed: ' + e.message);
              }
            }
          }
        },
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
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
      const versionPath = path.join(app.getPath('userData'), 'db-version');
      const bundledDb = path.join(__dirname, '../server/prisma/tms.db');
      const bundledVersion = path.join(__dirname, '../server/prisma/db-version');

      // Read bundled schema version
      let bundledVer = '0';
      try { bundledVer = fs.readFileSync(bundledVersion, 'utf8').trim(); } catch {}

      // Read current AppData schema version
      let currentVer = '';
      try { currentVer = fs.readFileSync(versionPath, 'utf8').trim(); } catch {}

      // Copy fresh DB if: first launch OR schema version changed
      if (!fs.existsSync(dbPath) || currentVer !== bundledVer) {
        console.log(`DB upgrade needed: ${currentVer || 'none'} → ${bundledVer}. Copying fresh database...`);
        if (fs.existsSync(bundledDb)) {
          fs.copyFileSync(bundledDb, dbPath);
          fs.writeFileSync(versionPath, bundledVer);
          console.log('Database upgraded successfully.');
        } else {
          console.error('Fatal: Bundled database not found inside installer!');
        }
      }
      
      // Pass the local DB URL directly into process.env so the server can read it
      process.env.DATABASE_URL = `file:${dbPath.replace(/\\/g, '/')}`;
      process.env.PORT = '3001';
      process.env.JWT_SECRET = 'local-offline-secret-key-tms';

      // Boot the Express API server natively inside the Electron process
      // This is necessary because spawned child processes cannot execute files inside a packaged .asar archive!
      try {
        require('../server/src/index.js');
        resolve();
      } catch(err) {
        console.error("Express boot error:", err);
        dialog.showErrorBox('Express Boot Error', `The backend server threw a fatal exception on startup:\n\n${err.stack || err.message}`);
        reject(err);
      }

    } catch (err) {
      dialog.showErrorBox('Startup Error', `Failed to start backend services: ${err.message}`);
      reject(err);
    }
  });
}

// IPC handlers for file/folder dialogs
ipcMain.handle('select-directory', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory'],
    title: 'Select Backup Folder',
  });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.handle('select-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    title: 'Select Backup File',
    filters: [{ name: 'Database', extensions: ['db'] }],
  });
  return result.canceled ? null : result.filePaths[0];
});

ipcMain.handle('get-app-version', () => app.getVersion());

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
  console.log('TMS Desktop closing...');
});