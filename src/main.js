const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const STORAGE_FILE = path.join(app.getPath('userData'), 'task-state.json');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 750,
    minWidth: 700,
    minHeight: 600,
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 16 },
    backgroundColor: '#ffffff',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    title: 'Tech Job Hunt'
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

// Storage handlers
ipcMain.handle('storage-get', (_event, key) => {
  try {
    const data = JSON.parse(fs.readFileSync(STORAGE_FILE, 'utf8'));
    return data[key] ?? null;
  } catch { return null; }
});

ipcMain.handle('storage-set', (_event, key, value) => {
  try {
    let data = {};
    try { data = JSON.parse(fs.readFileSync(STORAGE_FILE, 'utf8')); } catch {}
    data[key] = value;
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(data), 'utf8');
    return true;
  } catch { return false; }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
