// ============================================
// EFEKTLER — sıçrayan damla, süzülen yazı, konfeti, belirme
// ============================================
window.SuAnim = (function () {
  const RENKLER = ['#FF6A5E', '#FFC61A', '#1FB4DC', '#4E9A4B', '#6E4AA8', '#FDF1E3'], EN_FAZLA = 160;
  let katman = null;
  const kapali = () => document.documentElement.classList.contains('az-hareket') || !Element.prototype.animate;
  const r = (a, b) => a + Math.random() * (b - a);

  // Açık bir pencere varsa parçacıklar onun içinde görünmeli
  function parca(sinif) {
    const yuva = [...document.querySelectorAll('dialog[open]')].pop() || document.fullscreenElement || document.body;
    if (!katman || !katman.isConnected || katman.parentElement !== yuva) { katman?.remove(); katman = document.createElement('div'); katman.className = 'efekt-katmani no-print'; katman.setAttribute('aria-hidden', 'true'); yuva.appendChild(katman); }
    if (katman.childElementCount >= EN_FAZLA) return null;
    const el = document.createElement('span'); el.className = 'efekt-parca' + (sinif ? ' ' + sinif : ''); katman.appendChild(el); return el;
  }
  const oynat = (el, k, a) => { const x = el.animate(k, a); x.onfinish = x.oncancel = () => el.remove(); };
  function sicrat(x, y, renk, adet) {
    if (kapali()) return;
    for (let i = 0; i < (adet || 10); i++) {
      const el = parca(); if (!el) return; const b = r(6, 13);
      el.style.cssText = `width:${b}px;height:${b * 1.25}px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:${renk || '#1FB4DC'}`;
      const a = r(0, Math.PI * 2), u = r(24, 70), dx = Math.cos(a) * u, dy = Math.sin(a) * u - 20;
      oynat(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 1 }, { transform: `translate(${x + dx}px,${y + dy}px) scale(.9)`, opacity: 1, offset: .55 }, { transform: `translate(${x + dx * 1.2}px,${y + dy + 50}px) scale(.2)`, opacity: 0 }], { duration: r(450, 750), easing: 'ease-out' });
    }
  }
  function yazi(x, y, metin) {
    if (kapali()) return; const el = parca('efekt-yazi'); if (!el) return; el.textContent = metin;
    oynat(el, [{ transform: `translate(${x - 12}px,${y - 20}px) scale(.5)`, opacity: 0 }, { transform: `translate(${x - 12}px,${y - 42}px) scale(1.25)`, opacity: 1, offset: .3 }, { transform: `translate(${x - 12}px,${y - 88}px)`, opacity: 0 }], { duration: 900, easing: 'ease-out' });
  }
  function kutla(adet) {
    if (kapali()) return; const g = innerWidth, y = innerHeight;
    for (let i = 0; i < (adet || 60); i++) {
      const el = parca(); if (!el) return;
      el.style.cssText = `width:${r(9, 15)}px;height:${r(9, 17)}px;border-radius:${i % 3 ? '50% 4px 50% 50%' : '50%'};background:${RENKLER[i % 6]}`;
      const x = r(0, g), k = r(-90, 90), d = r(360, 1080);
      oynat(el, [{ transform: `translate(${x}px,-30px) rotate(0)`, opacity: 1 }, { transform: `translate(${x + k}px,${y * .6}px) rotate(${d * .6}deg)`, opacity: 1, offset: .65 }, { transform: `translate(${x - k * .4}px,${y + 30}px) rotate(${d}deg)`, opacity: 0 }], { duration: r(1700, 3000), delay: r(0, 350), easing: 'cubic-bezier(.3,.5,.6,1)', fill: 'backwards' });
    }
  }
  const zipla = (el) => { if (el && !kapali()) el.animate([{ scale: 1 }, { scale: 1.25 }, { scale: 1 }], { duration: 320, easing: 'ease-out' }); };
  const salla = (el) => { if (el && !kapali()) el.animate(['0', '-8px', '8px', '-5px', '5px', '0'].map((translate) => ({ translate })), { duration: 380 }); };
  function say(el, hedef) {
    const yaz = (n) => { el.textContent = Math.round(n).toLocaleString('tr-TR'); }; if (kapali()) return yaz(hedef);
    const b = performance.now(); yaz(0);
    (function kare(s) { const t = Math.min(1, Math.max(0, (s - b) / 1200)); yaz(hedef * (1 - (1 - t) ** 3)); if (t < 1) requestAnimationFrame(kare); })(b);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Belirme: sınıfı yalnız JS ekler, JS yoksa her şey görünür kalır
    if (!kapali() && 'IntersectionObserver' in window) {
      const g = new IntersectionObserver((gr) => gr.filter((x) => x.isIntersecting).forEach((x, i) => {
        g.unobserve(x.target); x.target.classList.remove('anim-bekle');
        x.target.animate([{ opacity: 0, translate: '0 30px', rotate: '-1.2deg', offset: 0 }], { duration: 560, delay: Math.min(i, 8) * 70, easing: 'cubic-bezier(.34,1.3,.64,1)', fill: 'backwards' });
      }), { threshold: .08 });
      document.querySelectorAll('[data-belir] > *, .event-card, .gallery-card, .tip-card, .printable-card, .cycle-diagram, .progress-chart-card').forEach((el) => { el.classList.add('anim-bekle'); g.observe(el); });
    }
    if ('IntersectionObserver' in window) {
      const d = new IntersectionObserver((gr) => gr.forEach((x) => x.target.classList.toggle('anim-durdu', !x.isIntersecting)));
      document.querySelectorAll('.sahne, .kapak, .derin, .cycle-diagram__stage').forEach((el) => d.observe(el));
    }
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return; let x = e.clientX, y = e.clientY;
      if (!x && !y) { const k = e.target.getBoundingClientRect(); x = k.left + k.width / 2; y = k.top + k.height / 2; }
      if (e.target.closest('.catch-drop')) { sicrat(x, y, '#1FB4DC', 12); yazi(x, y, '+1'); }
      else if (e.target.closest('.bubble')) { sicrat(x, y, '#9BE3F5', 14); yazi(x, y, '+1'); }
      else if (e.target.closest('.numcolor-region.is-correct')) sicrat(x, y, e.target.closest('.numcolor-region').getAttribute('fill'), 8);
      else if (e.target.closest('.game-btn, .btn, .calc-submit, .pack-download-btn, .message-form__submit, .spotlight-card__next')) sicrat(x, y, '#FFC61A', 8);
    });
    document.querySelectorAll('.game-card__score, #progress-widget').forEach((el) => {
      let eski = el.textContent.trim();
      new MutationObserver(() => { const y = el.textContent.trim(); if (y !== eski) { eski = y; zipla(el); } }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  });
  return { sicrat, yazi, kutla, zipla, salla, say, kapali };
})();
