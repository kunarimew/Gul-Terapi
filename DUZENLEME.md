# Gül Terapi sitesi: düzenleme rehberi

Site derleme gerektirmeyen düz HTML/CSS/JS'tir. Klasörün içeriğini herhangi bir hostinge (cPanel, Netlify, Vercel, GitHub Pages) olduğu gibi yükleyin. `DUZENLEME.md`, `PRODUCT.md`, `.claude/`, `.impeccable/`, `.kaynak_video/` ve `.kaynak_foto/` klasörlerini **yüklemeyin** (ham video ve renk ayarı yapılmamış orijinal fotoğraflar, sitede kullanılmaz).

## Yayına almadan önce yapılacaklar

1. **Yayın adresi:** `https://gulterapimasajsalonu.com/`. Site GoDaddy Node.js Hosting için hazırlandı (depo `kunarimew/Gul-Terapi`, `main` dalı). Build komutu `npm run build`, start komutu `npm start`; sunucu dosyası `server.js`.
   - **Köke yeni bir sayfa ya da dosya eklerseniz** adını `server.js` içindeki `DOSYALAR` listesine de yazın, yoksa açılmaz.
   - **Stil:** `css/site.css` düzenlenir; sunucu onu sayfaların içine kendisi gömer (hız için). `www`'lu adres ana adrese yönlenir.
   - **Her güncellemeden sonra** GoDaddy panelinde yeni sürümün yayınlandığını kontrol edin.
   - **Alan adı değişirse:** Şu dosyalarda `https://gulterapimasajsalonu.com/` yerine yeni adresi yazın: `index.html`, `gizlilik.html`, `sitemap.xml`, `robots.txt`, `llms.txt`.
2. **Google Analytics:** `js/analytics.js` dosyasının en üstündeki `G-XXXXXXXXXX` yerine Ölçüm Kimliğini yazın. Kimlik yazılmadan Analytics ve çerez kutusu hiç görünmez.
   - Analytics yalnızca ziyaretçi çerez kutusunda "Kabul et" derse yüklenir (KVKK).
   - Ölçülen tıklamalar: `whatsapp_click`, `phone_click`, `instagram_click`, `directions_click`, `maps_click`, `map_open`. Analytics > Yönetici > Etkinlikler bölümünde `whatsapp_click` ve `phone_click` olaylarını **Önemli etkinlik** olarak işaretleyin.
3. **Google Search Console:** Siteyi ekleyin ve `https://gulterapimasajsalonu.com/sitemap.xml` adresini gönderin.
4. **Google İşletme Profili:** "Web sitesi" alanına yeni adresi yazın. Profilde şu an web sitesi yok.
5. **Bing Places:** İşletmeyi Bing Places'e de ekleyin (Google profilinden içe aktarılabiliyor). ChatGPT ve Copilot yerel bilgiyi Bing'den alıyor.

## Sık yapılan değişiklikler

| Ne değişecek | Nerede |
|---|---|
| Telefon / WhatsApp numarası | `index.html` içinde `905352516467` ve `0535 251 64 67` geçen her yer (Bul ve değiştir) + `gizlilik.html` + `llms.txt` |
| Çalışma saatleri | `index.html`: "12:00" ve "Son seans 22:00" geçen yerler **ve** üstteki JSON-LD'de `openingHoursSpecification` + SSS'deki cevap |
| Masaj açıklamaları | `index.html` içinde "MASAJLAR" bölümü **ve** JSON-LD'deki `hasOfferCatalog` |
| Sık sorulan sorular | `index.html` içinde "SIK SORULANLAR" bölümü **ve** JSON-LD'deki `FAQPage`. İkisi aynı olmalı. |
| Renkler, fontlar | `css/site.css` dosyasının başındaki `:root` bölümü |
| Adres / kat bilgisi | `index.html`'de "5. kat" geçen yerler + JSON-LD `streetAddress` + SSS |
| Sağ alttaki WhatsApp butonu | `index.html` en altta `class="wa-float"` (aynısı `gizlilik.html` ve `404.html` içinde de var) |
| Paylaşım görseli (WhatsApp önizlemesi) | `img/og-gul-terapi.jpg` (1200×630) |

Bir bilgiyi değiştirdiğinizde `index.html`'deki `"dateModified"` tarihini ve `sitemap.xml`'deki `lastmod` tarihini güncelleyin. Yapay zekâ aramaları güncel sayfaları tercih ediyor.

## Tasarım

Koyu patlıcan moru zemin, şampanya altını ayrıntılar ve sedef tonlu açık bölümler (ayrıntısı `DESIGN.md` içinde). Fontlar: başlıklarda Bodoni Moda, metinde Hanken Grotesk. İkisi de `fonts/` klasöründe ve ücretsiz Google Fonts.

## Giriş videosu

`video/giris-dikey.mp4` (masaüstü, 1,9 MB) ve `video/giris-mobil.mp4` (telefon, 1 MB), salonun kendi Instagram videosundan kesildi; logolu üst kısım ve telefon yazısı kadraja girmiyor. Video masaj anıyla başlar, sessiz döner, kaydırmaya bağlı değildir. Kapak görselleri aynı adla `.webp`. Videoyu değiştirmek için dosyaları aynı adla değiştirin (dikey, 2:3 ve 27:50 oranında).

## Fotoğraflar

- `img/salon/`: salonun kendi Instagram videolarından alınmış kareler (480 ve 900 px WebP). Sitenin mum ışığı havasına uysun diye hafif sıcak renk ayarı yapıldı; orijinalleri `.kaynak_foto/salon/` içinde. Salon bölümünde, galeride ve harita kapağında kullanılır. Galeriye fotoğraf eklemek için aynı kalıpla `index.html` içindeki `class="gallery-track"` bölümüne bir `<figure>` ekleyin.
- Masaj satırlarındaki fotoğraflar Pexels'ten (ücretsiz, kaynak göstermek zorunlu değil). Salonun kendi masaj fotoğrafları çekilirse aynı adla değiştirilebilir:

| Dosya | Pexels |
|---|---|
| `img/masaj-klasik-*.webp` | https://www.pexels.com/photo/6628601/ |
| `img/masaj-mix-*.webp` | https://www.pexels.com/photo/9146367/ |
| `img/masaj-soft-*.webp` | https://www.pexels.com/photo/38407788/ |
| `img/masaj-aroma-*.webp` | https://www.pexels.com/photo/6628696/ |

- İletişimdeki harita `img/harita.webp` (ve `-550`): OpenStreetMap verisinden üretilmiş statik görsel; salon tam ortada, altın iğne CSS ile konuyor. Altındaki "© OpenStreetMap katkıda bulunanlar" yazısı lisans gereği kalmalı. "Haritayı göster" butonu gerçek Google haritasını açar.

Logo Instagram profil fotoğrafından alındı (150 px). Orijinal logo dosyası gelirse `img/logo-gul-terapi.jpg`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` ve `img/icon-*.png` yenilenmeli.

## Yerelde açmak

```
npx http-server . -p 5173
```
