// Auri — proceso principal (Electron)
const { app, BrowserWindow, Tray, Menu, Notification, ipcMain, nativeImage, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

const APP_ID = 'com.romeroycorp.auri';
const ICON = path.join(__dirname, 'build', 'icon.png');
const startHidden = process.argv.includes('--hidden');

let win = null;
let tray = null;
let quitting = false;
let trayHintShown = false;
let updateState = { state: 'idle', version: null };

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => showWindow());
}

app.setAppUserModelId(APP_ID);

function showWindow() {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function send(channel, payload) {
  if (win && !win.isDestroyed()) win.webContents.send(channel, payload);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1120,
    height: 780,
    minWidth: 380,
    minHeight: 520,
    show: false,
    title: 'Auri',
    icon: ICON,
    backgroundColor: '#ffffff',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
      autoplayPolicy: 'no-user-gesture-required'
    }
  });
  win.removeMenu();
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  win.once('ready-to-show', () => { if (!startHidden) win.show(); });

  // Enlaces externos: solo https, en el navegador del sistema.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e) => e.preventDefault());

  // Cerrar la ventana la esconde en la bandeja para que los recordatorios sigan funcionando.
  win.on('close', (e) => {
    if (quitting) return;
    e.preventDefault();
    win.hide();
    if (!trayHintShown && Notification.isSupported()) {
      trayHintShown = true;
      new Notification({ title: 'Auri', body: 'Sigo aquí en la bandeja, cuidando tus recordatorios.', icon: ICON }).show();
    }
  });
}

function trayImage() {
  return nativeImage.createFromPath(ICON).resize({ width: 32, height: 32 });
}

function buildTrayMenu(count = 0) {
  return Menu.buildFromTemplate([
    { label: count ? `${count} pendiente${count > 1 ? 's' : ''}` : 'Todo al día', enabled: false },
    { type: 'separator' },
    { label: 'Mostrar', click: showWindow },
    { label: 'Nuevo pendiente', click: () => { showWindow(); send('cmd', { cmd: 'new' }); } },
    { label: 'Pausar recordatorios 1 h', click: () => send('cmd', { cmd: 'pause' }) },
    { label: 'Buscar actualizaciones', click: () => checkUpdates(true) },
    { type: 'separator' },
    { label: 'Salir', click: () => { quitting = true; app.quit(); } }
  ]);
}

function createTray() {
  tray = new Tray(trayImage());
  tray.setToolTip('Auri');
  tray.setContextMenu(buildTrayMenu());
  tray.on('click', showWindow);
}

/* ---------- auto-actualización desde GitHub Releases ---------- */
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

function setUpdate(state, version = null, message = null) {
  updateState = { state, version, message };
  send('update', updateState);
}

autoUpdater.on('checking-for-update', () => setUpdate('checking'));
autoUpdater.on('update-available', (i) => setUpdate('downloading', i.version));
autoUpdater.on('update-not-available', () => setUpdate('none', app.getVersion()));
autoUpdater.on('update-downloaded', (i) => {
  setUpdate('ready', i.version);
  if (Notification.isSupported()) {
    const n = new Notification({ title: 'Auri', body: `La versión ${i.version} está lista. Se instalará al reiniciar la app.`, icon: ICON });
    n.on('click', showWindow);
    n.show();
  }
});
autoUpdater.on('error', (err) => setUpdate('error', null, String(err && err.message || err).slice(0, 200)));

function checkUpdates(manual = false) {
  if (!app.isPackaged) {
    if (manual) setUpdate('dev');
    return;
  }
  autoUpdater.checkForUpdates().catch((err) => setUpdate('error', null, String(err.message || err).slice(0, 200)));
}

/* ---------- inicio con Windows (activado la primera vez) ---------- */
function firstRunSetup() {
  const flag = path.join(app.getPath('userData'), 'first-run.json');
  if (fs.existsSync(flag) || !app.isPackaged) return;
  app.setLoginItemSettings({ openAtLogin: true, args: ['--hidden'] });
  try { fs.writeFileSync(flag, JSON.stringify({ at: Date.now() })); } catch (e) { /* sin permiso: no pasa nada */ }
}

/* ---------- puente con la página ---------- */
// Se guardan las notificaciones vivas para que Windows no pierda el clic si se liberan de memoria.
const liveNotes = new Set();
ipcMain.handle('notify', (_e, { body, taskId }) => {
  if (!Notification.isSupported()) return false;
  const n = new Notification({ title: 'Auri', body: String(body || '').slice(0, 300), icon: ICON });
  liveNotes.add(n);
  const done = () => liveNotes.delete(n);
  n.on('click', () => { done(); showWindow(); if (taskId) send('cmd', { cmd: 'open', id: taskId }); });
  n.on('close', done);
  n.on('failed', done);
  n.show();
  setTimeout(done, 10 * 60 * 1000);
  return true;
});
ipcMain.on('status', (_e, { count, tip }) => {
  if (!tray) return;
  tray.setToolTip(String(tip || 'Auri').slice(0, 120));
  tray.setContextMenu(buildTrayMenu(Number(count) || 0));
  if (win) win.setTitle(count ? `Auri (${count})` : 'Auri');
});
ipcMain.handle('info', () => ({
  version: app.getVersion(),
  packaged: app.isPackaged,
  openAtLogin: app.getLoginItemSettings().openAtLogin,
  update: updateState
}));
ipcMain.handle('set-login', (_e, on) => {
  app.setLoginItemSettings({ openAtLogin: !!on, args: ['--hidden'] });
  return app.getLoginItemSettings().openAtLogin;
});
ipcMain.handle('check-updates', () => { checkUpdates(true); return true; });
ipcMain.handle('install-update', () => {
  if (updateState.state !== 'ready') return false;
  quitting = true;
  autoUpdater.quitAndInstall(false, true);
  return true;
});
ipcMain.on('show', showWindow);

app.whenReady().then(() => {
  firstRunSetup();
  createWindow();
  createTray();
  setTimeout(() => checkUpdates(false), 8000);
  setInterval(() => checkUpdates(false), 60 * 60 * 1000);
  // Revisa también al volver a mostrar la ventana, como mucho cada 10 minutos.
  let lastShowCheck = Date.now();
  win.on('show', () => {
    if (Date.now() - lastShowCheck > 10 * 60 * 1000) { lastShowCheck = Date.now(); checkUpdates(false); }
  });
});

app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { /* se queda en la bandeja */ });
