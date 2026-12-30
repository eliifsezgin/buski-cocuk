// ============================================
// SU KÂŞİFLERİ — Ortak davranışlar
// Pencereler, hareket ayarı, sayfa geçişleri, PWA kaydı
// ============================================
(function () {
  const kok = document.documentElement;
  const azMi = () => kok.classList.contains('az-hareket');

  /* ---------- Kâğıt pencereler ---------- */
  window.SuPano = {
    ac(id) {
      const p = typeof id === 'string' ? document.getElementById(id) : id;
      if (!p || p.open) return p;
      p.showModal(); p.querySelector('.pano__kagit')?.scrollTo(0, 0);
      window.SuSes?.efekt('kabarcik'); p.dispatchEvent(new CustomEvent('pano-acildi', { bubbles: true }));
      return p;
    },
    kapat(p) { p?.close(); }
  };
  const KAPAT = '<button class="pano__kapat" type="button" data-kapat aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="#0B1D4D" stroke-width="4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';

  /* ---------- Sayfa geçişi: hedef yere göre su, baloncuk, dalış, kitap, yakınlaşma ---------- */
  const GECIS = [[/hikaye-kosesi|ebeveyn/, 'kitap'], [/oyunlar|bulmaca|rozetlerim/, 'baloncuk'], [/boyama|galeri|bilgi|hesaplayici|profil/, 'yakin'], [/derinlik/, 'dalis'], [/index|kesif|video|etkinlik|iletisim|\/$/, 'dalga']];
  window.SuGecis = function (href, tur, x, y) {
    if (azMi()) { location.href = href; return; }
    tur = tur || (GECIS.find(([r]) => r.test(href)) || [0, 'dalga'])[1];
    try { sessionStorage.setItem('su-gecis', tur); } catch (e) { /* olmasın */ }
    const o = document.createElement('div'); o.className = 'gecis gecis--' + tur; o.setAttribute('aria-hidden', 'true');
    if (x) { o.style.setProperty('--gx', x + 'px'); o.style.setProperty('--gy', y + 'px'); }
    document.body.appendChild(o);
    window.SuSes?.efekt({ kitap: 'sayfa', baloncuk: 'kabarcik', yakin: 'tik', dalis: 'dalis', dalga: 'sicrama' }[tur]);
    setTimeout(() => { location.href = href; }, 440);
  };
  window.addEventListener('pageshow', (e) => { if (e.persisted) { document.querySelectorAll('dialog.pano[open]').forEach((p) => p.close()); document.querySelectorAll('.gecis').forEach((g) => g.remove()); try { sessionStorage.removeItem('su-gecis'); } catch (x) { /* olmasın */ } } });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('dialog.pano').forEach((p) => {
      if (!p.querySelector('[data-kapat]')) p.querySelector('.pano__kagit').insertAdjacentHTML('beforebegin', KAPAT);
      p.addEventListener('click', (e) => { if (e.target === p || e.target.closest('[data-kapat]')) p.close(); });
    });
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return;
      const ac = e.target.closest('[data-pano]');
      if (ac && !ac.closest('.sahne__dunya')) { SuPano.ac(ac.dataset.pano); return; }
      if (e.target.closest('[data-hareket-dugmesi]')) return hareket(!azMi());
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || u.pathname.includes('/admin/') || /\.(png|jpe?g|webp|pdf|mp4)$/i.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.search === location.search) return;
      e.preventDefault(); SuGecis(a.href, a.dataset.gecis, e.clientX, e.clientY);
    });
    if (location.hash.startsWith('#pano-')) SuPano.ac(location.hash.slice(1));
    dugme();
  });

  /* ---------- Hareket ayarı ---------- */
  function hareket(az) {
    kok.classList.toggle('az-hareket', az);
    try { localStorage.setItem('su-kasifleri-hareket', az ? 'az' : 'tam'); } catch (e) { /* gizli pencere */ }
    dugme(); document.dispatchEvent(new CustomEvent('su-hareket', { detail: { az } }));
  }
  function dugme() { document.querySelectorAll('[data-hareket-dugmesi]').forEach((b) => { b.setAttribute('aria-pressed', String(!azMi())); b.title = azMi() ? 'Hareketleri aç' : 'Hareketleri azalt'; }); }
})();

// ---------- PWA ----------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('service-worker.js').catch((err) => console.warn('[PWA] Service worker kaydı başarısız:', err)); });
}
