// Dibuja el icono de la app (256 px) y lo guarda en build/icon.png. Uso: npm run icon
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

const draw = `(() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const lg = g.createLinearGradient(0, 0, 0, 256); lg.addColorStop(0, '#2fd3c8'); lg.addColorStop(1, '#0f8f89');
  g.fillStyle = lg; g.beginPath(); g.roundRect(0, 0, 256, 256, 72); g.fill();
  const sg = g.createRadialGradient(165, 75, 4, 172, 83, 36); sg.addColorStop(0, '#ffe9a8'); sg.addColorStop(1, '#d4a72c');
  g.fillStyle = sg; g.beginPath(); g.arc(172, 83, 35, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 11; g.lineCap = 'round';
  g.beginPath(); g.moveTo(32, 173); g.bezierCurveTo(64, 154, 96, 154, 128, 173); g.bezierCurveTo(160, 192, 192, 192, 224, 173); g.stroke();
  [[64, 198, '#fff'], [128, 186, '#fff'], [192, 198, '#d4a72c']].forEach(([x, y, f]) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); });
  return c.toDataURL('image/png');
})()`;

app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false });
  await w.loadURL('about:blank');
  const url = await w.webContents.executeJavaScript(draw);
  const out = path.join(__dirname, '..', 'build', 'icon.png');
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
  console.log('Icono guardado en', out);
  app.quit();
});
