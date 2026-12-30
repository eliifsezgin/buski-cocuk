// ============================================
// AÇIK HAVA SİNEMASI — film ya da video, resimdeki perdenin içinde oynar
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const $ = (i) => document.getElementById(i), perde = $('perde'); if (!perde) return;
  const sahne = perde.closest('.sahne'), citir = $('citir'), film = $('film'), video = $('video'), yazi = $('altyazi'), son = $('perde-son'), kumanda = $('kumanda'), konum = $('konum'), oynat = $('oynat');
  const kartlar = [...document.querySelectorAll('.video-card')], az = () => document.documentElement.classList.contains('az-hareket');
  const sureler = (f) => f.map((s) => Math.max(5200, 1500 + s.m.length * 78)), topla = (l) => l.reduce((a, b) => a + b, 0);
  document.querySelectorAll('[data-sure]').forEach((e) => { const t = Math.round(topla(sureler(SuFilmler[e.dataset.sure])) / 1000); e.textContent = `${t} sn`; });

  /* ---- Türler ---- */
  const dugmeler = [...document.querySelectorAll('.filter-btn')];
  dugmeler.forEach((b) => b.addEventListener('click', () => {
    dugmeler.forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    let n = 0; kartlar.forEach((k) => { const g = b.dataset.filter === 'all' || k.dataset.category === b.dataset.filter; k.hidden = !g; n += g; }); document.querySelector('.video-empty').hidden = n > 0;
  }));

  /* ---- Çizgi film oynatıcı ---- */
  let kart = null, F = null, S = [], T = 0, t = 0, an = -1, oynuyor = false, istek = 0, once = 0, anlat = true, okunan = -1, izlendi = false;
  const bolum = (ms) => { let i = 0, b = 0; while (i < S.length - 1 && ms >= b + S[i]) b += S[i++]; return [i, (ms - b) / S[i], b]; };
  function kamera(img, s, p) {
    const [a, b] = s.k, e = az() ? 1 : p * p * (3 - 2 * p), x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e, w = a[2] + (b[2] - a[2]) * e, G = s.r[0] === 'h' ? 900 : 1672;
    const kar = perde.clientHeight / perde.clientWidth, Y = s.r[0] === 'h' ? 900 : 941, yy = Math.min(Math.max(0, y), Math.max(0, Y - w * kar));
    img.style.width = G / w * 100 + '%'; img.style.transform = `translate(${-x / G * 100}%, ${-yy / Y * 100}%)`;
  }
  function sahneKur(i) {
    an = i; const s = F[i]; film.querySelectorAll('.film__kare').forEach((k) => { k.classList.add('git'); setTimeout(() => k.remove(), 700); });
    const k = document.createElement('div'); k.className = 'film__kare'; k.innerHTML = `<img class="film__zemin" src="assets/${s.r}.webp" alt="">` + s.o.map(([r, x, y, w, h], n) => `<img class="film__oyuncu f-${h}" src="assets/${r}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;--g:-${n * .7}s;--sure:${S[i]}ms">`).join('');
    film.appendChild(k); yazi.textContent = s.m; yazi.hidden = false; if (F[i + 1]) new Image().src = `assets/${F[i + 1].r}.webp`;
    if (i > 0) SuSes.efekt('sayfa'); seslendir();
  }
  function seslendir() { if (anlat && oynuyor && okunan !== an) { okunan = an; SuSes.oku(F[an].m, 'citir'); } }
  function ciz() { const [i, p] = bolum(t); if (i !== an) sahneKur(i); const z = film.querySelector('.film__kare:last-child .film__zemin'); if (z) kamera(z, F[i], p); konum.value = t / T * 1000; konum.style.setProperty('--dolu', t / T * 100 + '%'); }
  function dongu(simdi) {
    istek = 0; if (!oynuyor || !F) return; const [i, , b] = bolum(t), d = Math.min(100, simdi - once); once = simdi;
    // Anlatım sürüyorsa sahne, cümle bitene kadar bekler
    if (t + d >= b + S[i] && okunan === i && window.speechSynthesis?.speaking && SuSes.acikMi()) t = b + S[i] - 1; else t += d;
    if (!izlendi && t > T * .5) { izlendi = true; SuKasifleriProgress.recordVideoWatch(kart.dataset.film); }
    if (t >= T) { t = T; ciz(); return bitti(); } ciz(); istek = requestAnimationFrame(dongu);
  }
  const durumYaz = (o) => { oynuyor = o; oynat.classList.toggle('duruyor', !o); oynat.setAttribute('aria-label', o ? 'Duraklat' : 'Oynat'); sahne.classList.toggle('oynuyor', o); film.classList.toggle('dondu', !o); };
  function basla() { if (F) { if (t >= T) { t = 0; an = -1; okunan = -1; } son.hidden = true; durumYaz(true); once = performance.now(); if (!istek) istek = requestAnimationFrame(dongu); SuSes.kis(true); if (an >= 0) seslendir(); } else video.play().catch(() => {}); }
  function dur() { durumYaz(false); SuSes.sus(); okunan = -1; if (!F) video.pause(); SuSes.kis(false); }
  function bitti() {
    durumYaz(false); SuSes.sus(); SuSes.kis(false); son.hidden = false; yazi.hidden = true; SuSes.efekt('basari'); son.querySelector('button').focus({ preventScroll: true });
    if (!document.fullscreenElement) { sahne.classList.remove('film-var'); citir.classList.remove('gitti'); SuKar.durum(citir, 'kutla'); SuKar.soyle(citir, 'Alkış! En çok hangi yerini sevdin?'); }
  }

  const TANIT = { dongu: 'Bu filmde Damla göğe çıkıyor!', tasarruf: 'Dikkat, bir musluk sırrı geliyor!', deniz: 'Dalgıç gözlükleri takıldı mı?', macera: 'Damla’nın günü başlıyor!', doga: 'Kıyıdan özel haber!' };
  function sec(k) {
    if (k.dataset.yakinda !== undefined) { sahne.scrollIntoView({ behavior: az() ? 'instant' : 'smooth', block: 'center' }); if (!kart) { SuKar.durum(citir, 'salla'); SuKar.soyle(citir, 'Bu filmi henüz çekiyoruz. Başka bir afiş seçelim mi?'); } return; }
    kapat(true); kart = k; izlendi = false; perde.dataset.durum = 'oynat'; sahne.classList.add('film-var'); kumanda.hidden = false; $('film-adi').textContent = k.dataset.title; $('anlat').hidden = !k.dataset.film;
    perde.scrollIntoView({ behavior: az() ? 'instant' : 'smooth', block: 'center' });
    // Çıtır tanıtır, film beklemeden başlar, Çıtır kadrajdan çıkar
    SuKar.ozel(citir); SuKar.soyle(citir, Math.random() < .4 ? 'Şu turuncu kanatları gördün mü?' : TANIT[k.dataset.category] || 'Işıklar, kamera!'); SuSes.efekt('kamera'); clearTimeout(sec.g); sec.g = setTimeout(() => { if (kart) { SuKar.sus(citir); citir.classList.add('gitti'); } }, 1900);
    if (k.dataset.film) { F = SuFilmler[k.dataset.film]; S = sureler(F); T = topla(S); t = 0; an = -1; okunan = -1; film.hidden = false; basla(); }
    else { F = null; video.hidden = false; video.src = k.dataset.src; video.play().catch(() => durumYaz(false)); }
  }
  function kapat(ara) {
    dur(); clearTimeout(sec.g); F = null; kart = null; film.hidden = video.hidden = yazi.hidden = son.hidden = true; film.innerHTML = ''; if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
    kumanda.hidden = !ara; perde.dataset.durum = 'bekle'; if (!ara) { sahne.classList.remove('film-var'); citir.classList.remove('gitti'); if (document.fullscreenElement) document.exitFullscreen(); }
  }
  video.addEventListener('playing', () => { durumYaz(true); SuSes.kis(true); if (kart) SuKasifleriProgress.recordVideoWatch(kart.dataset.src); });
  video.addEventListener('pause', () => { if (!F && kart) durumYaz(false); });
  video.addEventListener('timeupdate', () => { if (video.duration) { konum.value = video.currentTime / video.duration * 1000; konum.style.setProperty('--dolu', konum.value / 10 + '%'); } });
  video.addEventListener('ended', bitti);
  video.addEventListener('error', () => { if (!video.hasAttribute('src')) return; kapat(); SuKar.durum(citir, 'sasir'); SuKar.soyle(citir, 'Film makarası takıldı. Başka bir tane deneyelim mi?'); });

  // Telefonda altyazı perdenin altında durur, resmi kapatmaz
  const dar = matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px)'), yaziYeri = () => { if (dar.matches && !document.fullscreenElement) kumanda.before(yazi); else son.before(yazi); };
  yaziYeri(); dar.addEventListener('change', yaziYeri); document.addEventListener('fullscreenchange', yaziYeri);

  kartlar.forEach((k) => k.addEventListener('click', () => sec(k)));
  $('ilk-film').addEventListener('click', () => sec(kartlar[0]));
  $('tekrar').addEventListener('click', () => sec(kart)); 
  $('siradaki').addEventListener('click', () => { const l = kartlar.filter((k) => k.dataset.yakinda === undefined); sec(l[(l.indexOf(kart) + 1) % l.length]); });
  oynat.addEventListener('click', () => (oynuyor ? dur() : basla()));
  perde.addEventListener('click', (e) => { if (kart && !e.target.closest('button')) oynuyor ? dur() : basla(); });
  konum.addEventListener('input', () => { const o = konum.value / 1000; if (F) { t = Math.min(o * T, T - 1); okunan = -1; SuSes.sus(); son.hidden = true; ciz(); seslendir(); } else if (video.duration) video.currentTime = o * video.duration; });
  $('anlat').addEventListener('click', (e) => { anlat = !anlat; e.currentTarget.setAttribute('aria-pressed', String(anlat)); if (anlat) { okunan = -1; seslendir(); } else SuSes.sus(); });
  const buyut = $('buyut'); buyut.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (perde.requestFullscreen) perde.requestFullscreen().catch(() => {}); else if (video.webkitEnterFullscreen && !F) video.webkitEnterFullscreen(); });
  $('film-kapat').addEventListener('click', () => kapat());
  document.addEventListener('visibilitychange', () => { if (document.hidden && oynuyor) dur(); });
  document.addEventListener('keydown', (e) => { if (!kart || document.querySelector('dialog[open]') || e.target.closest('input, button, a')) return; if (e.key === ' ') { e.preventDefault(); oynuyor ? dur() : basla(); } if (e.key === 'Escape') kapat(); });
});
