// The only bridge between the game page and the desktop shell.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  quit: () => ipcRenderer.send('quit'),
  toggleFullScreen: () => ipcRenderer.send('toggle-fullscreen'),
  platform: process.platform,
});
