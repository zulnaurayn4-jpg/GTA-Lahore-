const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1280, height: 720, autoHideMenuBar: true, backgroundColor: '#0d1220' });
  win.loadFile('www/index.html');
});
app.on('window-all-closed', () => app.quit());
