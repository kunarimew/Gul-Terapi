/* =========================================================
   Google Analytics 4 + çerez izni
   1) Analytics'te "Ölçüm Kimliği"ni (G- ile başlar) aşağıya yazın.
   2) Kimlik G-XXXXXXXXXX olarak kalırsa Analytics hiç yüklenmez.
   3) Analytics yalnızca ziyaretçi "Kabul et" derse yüklenir (KVKK).
   Ölçülen olaylar: whatsapp_click, phone_click, instagram_click,
   directions_click, maps_click, map_open. Analytics'te
   whatsapp_click ve phone_click olaylarını "Önemli etkinlik" yapın.
   ========================================================= */
var GA_OLCUM_KIMLIGI = 'G-XXXXXXXXXX';

(function () {
  'use strict';
  var KEY = 'gt_cerez_tercihi';
  var active = /^G-[A-Z0-9]+$/.test(GA_OLCUM_KIMLIGI) && GA_OLCUM_KIMLIGI !== 'G-XXXXXXXXXX';
  var loaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function load() {
    if (!active || loaded) return;
    loaded = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_OLCUM_KIMLIGI;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_OLCUM_KIMLIGI, { anonymize_ip: true });
  }

  window.gtTrack = function (name, place) {
    if (loaded) gtag('event', name, { yer: place });
  };

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function init() {
    var box = document.querySelector('.consent');
    var choice = getChoice();
    if (choice === 'granted') load();
    if (box && active && !choice) box.hidden = false;

    document.querySelectorAll('[data-consent]').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-consent');
        setChoice(v);
        if (box) box.hidden = true;
        if (v === 'granted') load();
        else if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
      });
    });
    document.querySelectorAll('[data-consent-open]').forEach(function (b) {
      b.addEventListener('click', function () { if (box) box.hidden = false; });
      if (!active) b.hidden = true;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
