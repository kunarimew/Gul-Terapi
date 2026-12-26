'use strict';
// GoDaddy Node.js Hosting için sunucu: düz HTML siteyi olduğu gibi yayınlar.
const fs = require('fs');
const path = require('path');
const express = require('express');
const compression = require('compression');

const app = express();
const KOK = { root: __dirname };

app.disable('x-powered-by');
// www'lu adres tek adrese yönlenir: Google aynı siteyi iki kez görmesin.
app.use((req, res, next) => {
  if (req.hostname === 'www.gulterapimasajsalonu.com') {
    return res.redirect(301, 'https://gulterapimasajsalonu.com' + req.originalUrl);
  }
  next();
});
app.use(compression());

// Yalnızca siteye ait klasörler ve dosyalar açılır; server.js, package.json ve notlar açılmaz.
// Köke yeni bir sayfa ya da dosya eklenirse aşağıdaki listeye de yazılmalı.
const KLASORLER = ['css', 'js', 'img', 'fonts', 'video'];
const DOSYALAR = [
  'llms.txt', 'robots.txt', 'sitemap.xml',
  'site.webmanifest', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png'
];

for (const k of KLASORLER) {
  // css ve js her ziyarette yenilik kontrolünden geçer; görsel, font ve video bir gün saklanır.
  const maxAge = k === 'css' || k === 'js' ? 0 : '1d';
  app.use('/' + k, express.static(path.join(__dirname, k), { index: false, redirect: false, maxAge }));
}
// Sayfalar stil dosyası içine gömülü gönderilir: tarayıcı css/site.css'i beklemeden çizer, sayfa daha hızlı açılır.
// Düzenleme yine css/site.css içinde yapılır; değişiklik sunucu yeniden başlayınca görünür.
const STIL = fs.readFileSync(path.join(__dirname, 'css', 'site.css'), 'utf8').replace(/url\(\.\.\//g, 'url(/');
const sayfa = (dosya) => {
  const html = fs.readFileSync(path.join(__dirname, dosya), 'utf8')
    .replace('<link rel="stylesheet" href="css/site.css">', () => '<style>' + STIL + '</style>');
  return (req, res) => res.set('Cache-Control', 'public, max-age=0').type('html').send(html);
};
app.get(['/', '/index.html'], sayfa('index.html'));
app.get('/gizlilik.html', sayfa('gizlilik.html'));
for (const d of DOSYALAR) app.get('/' + d, (req, res) => res.sendFile(d, KOK));

app.use((req, res) => res.status(404).sendFile('404.html', KOK));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Gül Terapi sitesi çalışıyor, port: ' + port));
