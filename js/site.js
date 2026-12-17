/* Gül Terapi: sayfa davranışları (menü, giriş videosu, masaj fotoğrafları, galeri, harita, tıklama ölçümü) */
(function () {
  'use strict';

  /* 1. Telefon menüsü */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  function setMenu(open) {
    if (!btn) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    document.body.classList.toggle('menu-open', open);
  }
  if (btn && nav) {
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* 2. Giriş videosu: ekrana uyan tek video yüklenir ve sessizce döner.
        Hareket istemeyen ziyaretçide yalnızca kapak görseli kalır. */
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var big = window.matchMedia('(min-width: 960px)').matches;
  var vid = document.querySelector(big ? '.hero-video-lg' : '.hero-video-sm');
  if (vid && !still) {
    vid.src = vid.getAttribute('data-src');
    var p = vid.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* 3. Masajlar: masaüstünde fotoğraf imlecin olduğu yerde açılır */
  if (window.matchMedia('(hover: hover) and (min-width: 960px)').matches) {
    document.querySelectorAll('.service').forEach(function (row) {
      row.addEventListener('pointermove', function (e) {
        var r = row.getBoundingClientRect();
        var x = Math.min(Math.max(e.clientX - r.left, 170), r.width - 170);
        row.style.setProperty('--imlec', x + 'px');
      });
    });
  }

  /* 4. Galeri: fareyle sürükleyerek kaydırma */
  var track = document.querySelector('.gallery-track');
  if (track) {
    var down = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-drag'); }
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () { down = false; track.classList.remove('is-drag'); });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  }

  /* 5. Harita: tıklanınca yüklenir */
  document.querySelectorAll('[data-map-load]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('.map');
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-map-src');
      f.title = 'Gül Terapi konumu, Google Haritalar';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      box.appendChild(f);
      var cover = box.querySelector('.map-cover');
      if (cover) cover.remove();
      if (window.gtTrack) window.gtTrack('map_open', 'harita');
    });
  });

  /* 6. Tıklama ölçümü: data-track olan bağlantılar Analytics'e olay olarak gider */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-track]');
    if (a && window.gtTrack) window.gtTrack(a.getAttribute('data-track'), a.getAttribute('data-yer') || '');
  });
})();
