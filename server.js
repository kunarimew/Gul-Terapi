'use strict';
// GoDaddy Node.js Hosting için sunucu: düz HTML siteyi olduğu gibi yayınlar.
const fs = require('fs');
const path = require('path');
const express = require('express');
const compression = require('compression');

const app = express();
const kok = (...p) => path.join(__dirname, ...p);

app.disable('x-powered-by');
app.use(compression());

// Yalnızca siteye ait klasörler ve dosyalar açılır; server.js, package.json ve notlar açılmaz.
// Köke yeni bir sayfa ya da dosya eklenirse aşağıdaki listeye de yazılmalı.
const KLASORLER = ['css', 'js', 'img', 'fonts', 'video'];
const DOSYALAR = [
  'index.html', 'gizlilik.html', 'llms.txt', 'robots.txt', 'sitemap.xml',
  'site.webmanifest', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png'
];

for (const k of KLASORLER) {
  // css ve js her ziyarette yenilik kontrolünden geçer; görsel, font ve video bir gün saklanır.
  const maxAge = k === 'css' || k === 'js' ? 0 : '1d';
  app.use('/' + k, express.static(kok(k), { index: false, redirect: false, maxAge }));
}
app.get('/', (req, res) => res.sendFile(kok('index.html')));
for (const d of DOSYALAR) app.get('/' + d, (req, res) => res.sendFile(kok(d)));

// 404.html GitHub Pages için /Gul-Terapi/ önekli yollar kullanır; burada site kökte olduğu için önek kaldırılır.
const bulunamadi = fs.readFileSync(kok('404.html'), 'utf8').replaceAll('="/Gul-Terapi/', '="/');
app.use((req, res) => res.status(404).type('html').send(bulunamadi));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Gül Terapi sitesi çalışıyor, port: ' + port));
