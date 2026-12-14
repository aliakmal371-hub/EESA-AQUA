const { app, BrowserWindow } = require('electron');
const path = require('path');
function createWindow() {
  const w = new BrowserWindow({ width: 1200, height: 800, autoHideMenuBar: true, title: 'EESA AQUA' });
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
