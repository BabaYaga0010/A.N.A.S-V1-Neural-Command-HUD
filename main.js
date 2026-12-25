const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    frame: false,             // REMOVES the default OS window border and buttons (True HUD style)
    transparent: true,        // Allows the background to be strictly controlled by your custom UI
    backgroundColor: '#02050a', // Deep matrix-dark fallback
    webPreferences: {
      nodeIntegration: false, // CRITICAL SECURITY: Disabled to prevent React from directly touching OS files
      contextIsolation: true, // CRITICAL SECURITY: Forces React to talk through preload.js
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Dynamic Routing: Detects if we are live-coding or running the final compiled system
  const isDev = process.env.NODE_ENV !== 'production' && !app.isPackaged;

  // CRITICAL DEBUG ENGINE: Forces Chrome DevTools to slide open immediately on boot
  // Only in development so shipping builds don't flash a console at the user
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  if (isDev) {
    // Connects to the Vite hot-reload server
    mainWindow.loadURL('http://localhost:3000');
  } else {
    // Loads the final compiled React application
    mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }

  // Basic HUD Window Controls
  ipcMain.on('window-minimize', () => {
    mainWindow.minimize();
  });

  ipcMain.on('window-close', () => {
    mainWindow.close();
  });
}

// Hardware Initialization
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Clean Shutdown Protocol
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});