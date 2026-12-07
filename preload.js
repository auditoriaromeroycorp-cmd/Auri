// Puente seguro entre la página y Windows: solo expone estas funciones.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  notify: (body, taskId) => ipcRenderer.invoke('notify', { body, taskId }),
  status: (count, tip) => ipcRenderer.send('status', { count, tip }),
  info: () => ipcRenderer.invoke('info'),
  setLogin: (on) => ipcRenderer.invoke('set-login', on),
  checkUpdates: () => ipcRenderer.invoke('check-updates'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  show: () => ipcRenderer.send('show'),
  onCmd: (fn) => ipcRenderer.on('cmd', (_e, data) => fn(data)),
  onUpdate: (fn) => ipcRenderer.on('update', (_e, data) => fn(data))
});
