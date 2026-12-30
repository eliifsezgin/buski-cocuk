// ============================================
// SU KÂŞİFLERİ — Service Worker (PWA)
// Statik sayfaları ve dosyaları önbelleğe alır.
// .php sayfalar veritabanı gerektirdiği için
// önbelleğe ALINMAZ — her zaman canlı sunucudan istenir.
// ============================================

const CACHE_NAME = 'su-kasifleri-v8';

// Önbelleğe alınacak statik sayfalar ve dosyalar
const CACHE_ASSETS = [
  'index.html',
  'kesif-koyu.html',
  'oyunlar.html',
  'profil.html',
  'rozetlerim.html',
  'ebeveyn.html',
  'iletisim.html',
  'hesaplayici.html',
  'css/ana-sayfa.css',
  'css/bilgi.css',
  'css/boyama.css',
  'css/bulmaca.css',
  'css/dongu-diyagram.css',
  'css/ebeveyn.css',
  'css/etkinlikler.css',
  'css/galeri.css',
  'css/hesaplayici.css',
  'css/hikaye-kosesi.css',
  'css/iletisim.css',
  'css/karakter.css',
  'css/kesif-koyu.css',
  'css/oyunlar.css',
  'css/profil.css',
  'css/rozetlerim.css',
  'css/sahne.css',
  'css/sorular.css',
  'css/style.css',
  'css/su-surecleri.css',
  'css/video.css',
  'js/ana-sayfa.js',
  'js/animasyon.js',
  'js/audio.js',
  'js/bilgi.js',
  'js/boyama.js',
  'js/bulmaca.js',
  'js/ebeveyn.js',
  'js/etkinlikler.js',
  'js/filmler.js',
  'js/hesaplayici.js',
  'js/hikaye-kosesi.js',
  'js/iletisim.js',
  'js/karakter.js',
  'js/kasif.js',
  'js/kesif-koyu.js',
  'js/main.js',
  'js/oyunlar.js',
  'js/profil.js',
  'js/progress-charts.js',
  'js/progress.js',
  'js/rozetlerim.js',
  'js/sahne.js',
  'js/sorular.js',
  'js/video.js',

  'assets/mekan/ana-sayfa.webp',
  'assets/mekan/atolye.webp',
  'assets/mekan/derinlik.webp',
  'assets/mekan/kesif-koyu.webp',
  'assets/mekan/kutuphane.webp',
  'assets/mekan/laboratuvar.webp',
  'assets/mekan/profil-odasi.webp',
  'assets/mekan/sinema.webp',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png'
];

// ---------- Kurulum: dosyaları tek tek önbelleğe al ----------
// (cache.addAll hepsi-ya-da-hiçbiri şeklinde çalışır; tek dosya
//  eksik/hatalı olsa bile kurulumun tamamen başarısız olmaması
//  için her dosyayı ayrı ayrı ekliyoruz.)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        CACHE_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[SW] Önbelleğe alınamadı:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// ---------- Aktifleşme: eski sürüm önbelleklerini temizle ----------
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ---------- İstekleri karşılama ----------
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Sadece GET isteklerini ele al
  if (event.request.method !== 'GET') return;

  // .php sayfaları ve admin paneli asla önbelleğe alınmaz —
  // her zaman canlı sunucudan (veritabanından) istenir.
  if (url.pathname.endsWith('.php') || url.pathname.includes('/admin/')) {
    return; // tarayıcı normal ağ isteğini yapar, dokunmuyoruz
  }

  // Yazı tipleri vb. dış kaynaklara ve yüklenen resimlere dokunma
  if (url.origin !== self.location.origin || url.pathname.includes('/uploads/')) return;

  // Diğer istekler: önce ağ (güncellemeler hemen görünsün), çevrimdışıysa önbellek
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.status === 200) {
          const clone = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || Response.error()))
  );
});
