// ============================================
// KÂŞİF ODASI — gardırop, ayna ve hazine sandığı
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const $ = (i) => document.getElementById(i), ben = $('kasifim'), ayna = $('yansima'), prova = $('prova'); if (!ben || !window.SuKasif) return;
  let p = SuKasif.profil(), sekme = 'color'; const ilerleme = SuKasifleriProgress;
  const kacis = (s) => { const d = document.createElement('i'); d.textContent = s; return d.innerHTML; };

  function goster() {
    [ben, ayna, prova].forEach((e) => SuKasif.ciz(e, p)); $('selam').textContent = `Merhaba, ${p.name || 'Kâşif'}!`;
    document.querySelectorAll('.dolap-esya').forEach((b) => { const t = p[b.dataset.tur] === b.dataset.deger; b.setAttribute('aria-pressed', String(t)); b.classList.toggle('takili', t); });
  }
  function giy(alan, deger, sessiz) {
    if (alan === 'aksesuar') p.aksesuar = p.aksesuar.includes(deger) ? p.aksesuar.filter((a) => a !== deger) : [...p.aksesuar, deger]; else p[alan] = deger;
    ilerleme.setProfile({ [alan]: p[alan] }); goster(); raf(); if (!sessiz) { SuSes.efekt(alan === 'color' ? 'firca' : 'pop'); const k = $('dolap').open ? prova : ben; SuKar.durum(k, 'sevin'); }
  }

  /* ---- Gardırop ---- */
  const resim = (r) => !r ? '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="21" fill="none" stroke="#0B1D4D" stroke-width="5" stroke-dasharray="9 8"/></svg>' : r[0] === '<' ? `<svg class="esya-svg" viewBox="${r.includes('738 84') ? '606 -4 270 170' : r.includes('738 70') ? '612 -30 250 170' : r.includes('793 217') ? '680 150 226 134' : '628 200 284 178'}" aria-hidden="true">${r}</svg>` : `<img src="assets/${r}.webp" alt="">`;
  function raf() {
    const r = $('dolap-raf'); let l;
    if (sekme === 'color') l = SuKasif.RENK.map(([k, , ad]) => [k, ad, `<span class="renk-top" style="background:${k}"></span>`, p.color.toLowerCase() === k.toLowerCase()]);
    else if (sekme === 'ayak') l = Object.entries(SuKasif.AYAK).map(([k, ad]) => [k, ad, resim('kasif/cizme-' + k), p.ayak === k]);
    else { const T = { sapka: SuKasif.SAPKA, gozluk: SuKasif.GOZLUK, aksesuar: SuKasif.AKSESUAR }[sekme]; l = Object.entries(T).map(([k, [ad, g]]) => [k, ad, resim(g), sekme === 'aksesuar' ? p.aksesuar.includes(k) : p[sekme] === k]); }
    const odak = r.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    r.setAttribute('aria-labelledby', 's-' + sekme); r.innerHTML = l.map(([k, ad, g, s]) => `<button type="button" class="esya" data-k="${k}" aria-pressed="${s}" data-sessiz>${g}<span>${ad}</span></button>`).join('');
    if (odak) r.querySelector(`[data-k="${odak}"]`)?.focus();
  }
  $('dolap-raf').addEventListener('click', (e) => { const b = e.target.closest('.esya'); if (b) giy(sekme, b.dataset.k); });
  const sekmeler = [...document.querySelectorAll('[data-sekme]')];
  const sec = (b) => { sekme = b.dataset.sekme; sekmeler.forEach((x) => { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); raf(); };
  sekmeler.forEach((b, i) => { b.addEventListener('click', () => sec(b)); b.addEventListener('keydown', (e) => { const y = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (y) { const n = sekmeler[(i + y + sekmeler.length) % sekmeler.length]; n.focus(); sec(n); } }); });
  $('surpriz').addEventListener('click', () => {
    const rs = (l) => l[Math.floor(Math.random() * l.length)]; p.color = rs(SuKasif.RENK)[0]; p.sapka = rs(Object.keys(SuKasif.SAPKA)); p.gozluk = rs(Object.keys(SuKasif.GOZLUK)); p.ayak = rs(Object.keys(SuKasif.AYAK)); p.aksesuar = Object.keys(SuKasif.AKSESUAR).filter(() => Math.random() < .4);
    ilerleme.setProfile({ color: p.color, sapka: p.sapka, gozluk: p.gozluk, ayak: p.ayak, aksesuar: p.aksesuar }); goster(); raf(); SuSes.efekt('sihir'); SuKar.durum(prova, 'sasir');
  });
  document.querySelectorAll('.dolap-esya').forEach((b) => b.addEventListener('click', () => { const t = b.dataset.tur; giy(t, p[t] === b.dataset.deger ? 'yok' : b.dataset.deger); }));

  /* ---- Ad ---- */
  const ad = $('profile-name'); ad.value = p.name || '';
  document.querySelectorAll('[data-ad]').forEach((b) => b.addEventListener('click', () => { ad.value = b.dataset.ad; ad.focus(); }));
  $('ad-form').addEventListener('submit', (e) => { e.preventDefault(); p.name = ad.value.trim().slice(0, 14); ilerleme.setProfile({ name: p.name }); goster(); $('ad-pano').close(); SuKar.durum(ben, 'kutla'); SuKar.soyle(ben, p.name ? `${p.name}! Ne güzel bir ad.` : 'Adsız bir kâşif… Çok gizemli!'); });

  /* ---- Ayna, pencere, sandık ---- */
  const AYNA = ['Bu ben miyim? Harika!', 'Bir tur döneyim de her yanımı göreyim.', 'Ayna ayna, en meraklı kâşif kim?']; let an = 0;
  $('ayna').addEventListener('click', () => { SuSes.efekt('sihir'); SuKar.durum(ben, 'salla'); SuKar.durum(ayna, 'salla'); SuKar.soyle(ben, AYNA[an++ % AYNA.length]); });
  const DENIZ = ['Tekne ufka gidiyor. Bugün rüzgâr güzel!', 'Karşı ada mı o, yoksa uyuyan bir balina mı?']; let dn = 0;
  $('pencere').addEventListener('click', () => { SuSes.efekt('kus'); SuKar.soyle(ben, DENIZ[dn++ % DENIZ.length]); });
  function hazine() {
    const s = ilerleme.load(), B = ilerleme.BADGES, l = s.badges.filter((b) => B[b]), sv = ilerleme.getLevel(s.points), son = ilerleme.getNextLevel(s.points);
    $('sandik-yazi').textContent = l.length ? `Sandıkta ${s.points} su damlası ve ${l.length} rozet var.` : 'Sandık şimdilik boş. İlk rozet bir oyunun ya da üç yeni yerin uzağında!';
    const kart = (b) => `<div class="hazine">${ilerleme.madalya(B[b], 84)}<b>${kacis(B[b].title)}</b></div>`;
    $('sandik-ic').innerHTML = l.map(kart).join(''); $('son-rozet').innerHTML = l.length ? l.slice(-4).reverse().map(kart).join('') : '<p>Henüz rozetin yok. Bir oyunla başlayalım mı?</p>';
    $('seviye-ad').textContent = sv.title; $('seviye-yol').style.width = (son ? Math.min(100, (s.points - sv.min) / (son.min - sv.min) * 100) : 100) + '%'; $('seviye-ipucu').textContent = son ? `${s.points} su damlan var. ${son.title} olmana ${son.min - s.points} damla kaldı.` : `${s.points} su damlan var. En yüksek seviyedesin!`;
  }
  $('sandik').addEventListener('pano-acildi', () => { hazine(); SuSes.efekt('rozet'); });
  goster(); raf(); hazine(); setTimeout(() => SuKar.durum(ben, 'salla'), 700);
});
