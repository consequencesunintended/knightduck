// Desktop shell for the game (Electron). The game itself is ../index.html, unchanged
// between web and desktop; it switches to its full-window view when window.desktop exists.
const { app, BrowserWindow, Menu, ipcMain, screen } = require('electron');
const path = require('path');
const fs = require('fs');

// The Steam overlay draws into the game window only with the GPU in-process and
// without DirectComposition on Windows.
if (process.platform === 'win32') {
  app.commandLine.appendSwitch('in-process-gpu');
  app.commandLine.appendSwitch('disable-direct-composition');
}
// Steam's Linux runtime (and the Steam Deck) runs games in a container where Chromium's
// sandbox can't start; the game only loads its own local files, so run without it there.
if (process.platform === 'linux' && (process.env.SteamAppId || process.env.STEAM_RUNTIME)) {
  app.commandLine.appendSwitch('no-sandbox');
}
// let a controller start the game without first clicking the window
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

if (!app.requestSingleInstanceLock()) app.quit();

// remembers windowed/fullscreen and the window size between runs
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
function loadSettings() {
  try { return JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch { return {}; }
}
function saveSettings(s) {
  try { fs.writeFileSync(settingsFile(), JSON.stringify(s)); } catch {}
}

let win;
// the size the window goes back to when it leaves fullscreen
function windowedBounds() {
  const s = loadSettings();
  const area = screen.getDisplayMatching(win.getBounds()).workArea;
  let w = Math.round(Math.min(area.width * 0.8, (area.height * 0.8 * 16) / 9));
  let h = Math.round((w * 9) / 16);
  if (s.width && s.height && s.width < area.width && s.height < area.height) { w = s.width; h = s.height; }
  return { x: Math.round(area.x + (area.width - w) / 2), y: Math.round(area.y + (area.height - h) / 2), width: w, height: h };
}
// On Windows a window that started fullscreen has no windowed size of its own, so leaving
// fullscreen would keep it covering the screen: set the windowed size and position explicitly.
function toggleFullScreen() {
  if (!win || win.isDestroyed()) return;
  if (win.isFullScreen()) {
    const b = windowedBounds();
    win.once('leave-full-screen', () => { win.setBounds(b); win.center(); });
    win.setFullScreen(false);
    if (win.isMaximized()) win.unmaximize();
    win.setBounds(b);
  } else {
    win.setFullScreen(true);
  }
}
ipcMain.on('toggle-fullscreen', toggleFullScreen);
function createWindow() {
  const s = loadSettings();
  const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize;
  // default window: the largest 16:9 size that fits in 80% of the screen
  const w = Math.round(Math.min(sw * 0.8, (sh * 0.8 * 16) / 9));
  win = new BrowserWindow({
    width: s.width || w,
    height: s.height || Math.round((w * 9) / 16),
    minWidth: 512,
    minHeight: 288,
    fullscreen: s.fullscreen !== false, // fullscreen unless the player turned it off
    backgroundColor: '#000000',
    title: 'Knight & Duck',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      devTools: !app.isPackaged,
      spellcheck: false,
    },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.on('page-title-updated', (e) => e.preventDefault()); // keep the window titled 'Knight & Duck'

  // F11 or Alt+Enter: toggle fullscreen. F12 (unpackaged only): dev tools.
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    const enter = input.key === 'Enter' || input.code === 'Enter' || input.code === 'NumpadEnter';
    if (input.key === 'F11' || (enter && (input.alt || (input.modifiers || []).includes('alt')))) {
      e.preventDefault();
      if (!input.isAutoRepeat) toggleFullScreen();
    } else if (input.key === 'F12' && !app.isPackaged) {
      win.webContents.toggleDevTools();
    }
  });
  const remember = () => {
    if (!win || win.isDestroyed()) return;
    const full = win.isFullScreen();
    const s2 = loadSettings();
    s2.fullscreen = full;
    if (!full && !win.isMaximized()) { const [width, height] = win.getSize(); s2.width = width; s2.height = height; }
    saveSettings(s2);
  };
  win.on('enter-full-screen', remember);
  win.on('leave-full-screen', remember);
  win.on('resized', remember);

  // keep the game self-contained: no navigation or pop-up windows
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
}

ipcMain.on('quit', () => app.quit());
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
