// ============================================
// BOYAMA — fırça, silgi, doldurma, geri alma ve PNG
// Boya alttaki tuvalde, çizgiler üstteki tuvalde durur; çizgi hiç bozulmaz.
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const $ = (i) => document.getElementById(i), boya = $('boya'), cizgi = $('cizgi'); if (!boya) return;
  const x = boya.getContext('2d', { willReadFrequently: true }), c = cizgi.getContext('2d', { willReadFrequently: true }), W = boya.width, H = boya.height, pofi = $('pofi');
  let renk = '#FF6A5E', arac = 'dolgu', boy = 30, etkin = null, duvar = null, ilkRenk = true; const kayit = {}, gecmis = [];

  /* ---- Resim seçimi: her resmin boyası bu sayfada kaldığı sürece saklanır ---- */
  const sablonlar = [...document.querySelectorAll('.sablon')];
  function resimAl(b) {
    if (b.dataset.cizgi) { const i = new Image(); i.src = b.dataset.cizgi; return i.decode().then(() => i); }
    const s = $(b.dataset.svg).querySelector('svg').cloneNode(true), v = (s.getAttribute('viewBox') || '0 0 300 300').split(/[ ,]+/).map(Number);
    s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', v[2] * 3); s.setAttribute('height', v[3] * 3);
    s.querySelectorAll('.colorable').forEach((e) => { e.setAttribute('fill', '#fff'); e.setAttribute('stroke', '#0B1D4D'); e.setAttribute('stroke-width', '4'); e.setAttribute('stroke-linejoin', 'round'); });
    const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s)); return i.decode().then(() => i);
  }
  async function sec(b) {
    if (etkin) kayit[etkin.dataset.ad] = x.getImageData(0, 0, W, H);
    etkin = b; sablonlar.forEach((s) => s.setAttribute('aria-pressed', String(s === b)));
    const im = await resimAl(b); if (etkin !== b) return;
    // Çizimi kendi sınırlarına kırpıp kâğıda ortala
    const t = document.createElement('canvas'); t.width = im.naturalWidth || 900; t.height = im.naturalHeight || 900; const tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(im, 0, 0, t.width, t.height);
    const d = tx.getImageData(0, 0, t.width, t.height).data; let a = t.width, u = t.height, s = 0, l = 0; for (let j = 0; j < t.height; j += 2) for (let i = 0; i < t.width; i += 2) if (d[(j * t.width + i) * 4 + 3] > 30) { a = Math.min(a, i); s = Math.max(s, i); u = Math.min(u, j); l = Math.max(l, j); }
    const o = Math.min((W - 90) / (s - a), (H - 80) / (l - u)); c.clearRect(0, 0, W, H); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.drawImage(t, a, u, s - a, l - u, (W - (s - a) * o) / 2, (H - (l - u) * o) / 2, (s - a) * o, (l - u) * o);
    const q = c.getImageData(0, 0, W, H).data; duvar = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) duvar[i] = q[i * 4] < 135 ? 1 : 0;
    x.clearRect(0, 0, W, H); if (kayit[b.dataset.ad]) x.putImageData(kayit[b.dataset.ad], 0, 0); gecmis.length = 0; geriDurum();
    boya.setAttribute('aria-label', `${b.textContent.trim()} boyama kâğıdı`);
  }
  sablonlar.forEach((b) => b.addEventListener('click', () => { if (b !== etkin) { SuSes.efekt('sayfa'); sec(b); } }));

  /* ---- Geri al ---- */
  const geriDurum = () => { $('geri').disabled = !gecmis.length; };
  const sakla = () => { gecmis.push(x.getImageData(0, 0, W, H)); if (gecmis.length > 14) gecmis.shift(); geriDurum(); };
  $('geri').addEventListener('click', () => { const g = gecmis.pop(); if (g) { x.putImageData(g, 0, 0); SuSes.efekt('sayfa'); } geriDurum(); });
  $('color-clear').addEventListener('click', () => { sakla(); x.clearRect(0, 0, W, H); SuSes.efekt('dalis'); });

  /* ---- Doldurma: çizgiye kadar yayılır, pastel boya dokusu bırakır ---- */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  function doldur(px, py) {
    let b = (py | 0) * W + (px | 0); if (duvar[b]) { let bul = -1; for (let r = 1; r < 12 && bul < 0; r++) for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) { const k = b + dx + dy * W; if (k >= 0 && k < W * H && !duvar[k]) { bul = k; break; } } if (bul < 0) return false; b = bul; }
    const m = new Uint8Array(W * H), yigin = [b]; m[b] = 1;
    while (yigin.length) { const i = yigin.pop(), sx = i % W; if (sx > 0 && !m[i - 1] && !duvar[i - 1]) { m[i - 1] = 1; yigin.push(i - 1); } if (sx < W - 1 && !m[i + 1] && !duvar[i + 1]) { m[i + 1] = 1; yigin.push(i + 1); } if (i >= W && !m[i - W] && !duvar[i - W]) { m[i - W] = 1; yigin.push(i - W); } if (i < W * (H - 1) && !m[i + W] && !duvar[i + W]) { m[i + W] = 1; yigin.push(i + W); } }
    sakla(); const g = x.getImageData(0, 0, W, H), d = g.data, [R, G, B] = rgb(renk);
    for (let y = 3; y < H - 3; y++) for (let k = 3; k < W - 3; k++) { const i = y * W + k; if (!(m[i] || (duvar[i] && (m[i - 1] || m[i + 1] || m[i - W] || m[i + W] || m[i - 3] || m[i + 3] || m[i - 3 * W] || m[i + 3 * W])))) continue; const n = (Math.sin(k * .21 + y * .34) + Math.sin(k * .053 - y * .19)) * 3.5 + (Math.random() - .5) * 17; d[i * 4] = R + n; d[i * 4 + 1] = G + n; d[i * 4 + 2] = B + n; d[i * 4 + 3] = 255; }
    x.putImageData(g, 0, 0); return true;
  }

  /* ---- Fırça ve silgi ---- */
  let son = null; const yer = (e) => { const r = boya.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  function cek(a, b, bas) {
    x.globalCompositeOperation = arac === 'silgi' ? 'destination-out' : 'source-over'; x.strokeStyle = x.fillStyle = renk; x.lineCap = 'round'; x.lineWidth = boy * (bas ? .6 + bas * .8 : 1); x.beginPath(); x.moveTo(...a); x.lineTo(b[0] + .01, b[1]); x.stroke();
    if (arac === 'firca') { x.globalAlpha = .16; for (let i = 0; i < 5; i++) { const o = (Math.random() - .5) * boy * .8; x.fillStyle = i % 2 ? '#fff' : '#0B1D4D'; x.fillRect(b[0] + o, b[1] + (Math.random() - .5) * boy * .8, 2.5, 2.5); } x.globalAlpha = 1; } x.globalCompositeOperation = 'source-over';
  }
  boya.addEventListener('pointerdown', (e) => {
    if (e.button) return; const p = yer(e); if (arac === 'dolgu') { if (doldur(...p)) { SuSes.efekt('firca'); SuAnim.sicrat(e.clientX, e.clientY, renk, 9); if (Math.random() < .2) SuKar.durum(pofi, 'sevin'); } return; }
    boya.setPointerCapture(e.pointerId); sakla(); son = p; cek(p, p, e.pointerType === 'pen' ? e.pressure : 0); SuSes.efekt('firca');
  });
  boya.addEventListener('pointermove', (e) => { if (!son) return; (e.getCoalescedEvents?.() || [e]).forEach((k) => { const p = yer(k); cek(son, p, e.pointerType === 'pen' ? k.pressure : 0); son = p; }); });
  ['pointerup', 'pointercancel'].forEach((o) => boya.addEventListener(o, () => { son = null; }));

  /* ---- Araçlar ve renkler ---- */
  const aracSec = (a) => { arac = a; document.querySelectorAll('[data-arac]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.arac === a))); };
  document.querySelectorAll('[data-arac]').forEach((b) => b.addEventListener('click', () => aracSec(b.dataset.arac)));
  document.querySelectorAll('.boy').forEach((b) => b.addEventListener('click', () => { boy = +b.dataset.boy; document.querySelectorAll('.boy').forEach((k) => k.setAttribute('aria-pressed', String(k === b))); if (arac === 'dolgu') aracSec('firca'); }));
  function renkSec(r, sessiz) {
    renk = r; document.querySelectorAll('.kavanoz').forEach((k) => k.classList.toggle('secili', k.dataset.renk.toLowerCase() === r.toLowerCase())); document.documentElement.style.setProperty('--secili-renk', r); if (arac === 'silgi') aracSec('firca'); if (sessiz) return;
    SuSes.efekt('damla'); if (ilkRenk) { ilkRenk = false; SuKar.ozel(pofi, { renk: r }); SuKar.soyle(pofi, 'Aa, bu rengin adı ne olsun?'); }
  }
  document.querySelectorAll('.kavanoz').forEach((k) => k.addEventListener('click', () => renkSec(k.dataset.renk)));
  $('ozel-renk').addEventListener('input', (e) => renkSec(e.target.value));

  /* ---- PNG ---- */
  $('color-download').addEventListener('click', () => {
    const t = document.createElement('canvas'); t.width = W; t.height = H; const k = t.getContext('2d'); k.fillStyle = '#FFFDF6'; k.fillRect(0, 0, W, H); k.drawImage(boya, 0, 0); k.globalCompositeOperation = 'multiply'; k.drawImage(cizgi, 0, 0);
    t.toBlob((b) => { const a = document.createElement('a'); a.download = `su-kasifleri-${etkin.dataset.ad}.png`; a.href = URL.createObjectURL(b); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); SuKar.durum(pofi, 'kutla'); SuKar.soyle(pofi, 'Bunu buzdolabına asalım!'); SuKasifleriProgress.unlockBadge('renk-ustasi'); });
  });

  const q = new URLSearchParams(location.search), r = q.get('renk'), ilk = sablonlar.find((s) => s.dataset.ad === q.get('resim')) || sablonlar[0];
  renkSec(/^[0-9a-f]{6}$/i.test(r || '') ? '#' + r : '#FF6A5E', true); sec(ilk);
});
