// Toska'nın Doğa Laboratuvarı
document.addEventListener('DOMContentLoaded', () => {
  const $ = (i) => document.getElementById(i), P = SuKasifleriProgress, toska = $('toska');

  /* ---- Araştırma defteri (bilgi kartları) ---- */
  const basliklar = document.querySelectorAll('.category-card__header'), acilan = new Set();
  basliklar.forEach((b) => b.addEventListener('click', () => {
    const acik = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!acik)); b.nextElementSibling.classList.toggle('is-open', !acik);
    if (!acik) { acilan.add(b); SuSes.efekt('sayfa'); if (acilan.size === basliklar.length) P.unlockBadge('orman-kasifi'); }
  }));

  /* ---- Yeni bilgi: Toska filizi fark eder, mercek parlarken kart değişir ---- */
  const bilgi = Array.isArray(window.BILGI_SPOTLIGHT) && window.BILGI_SPOTLIGHT.length ? window.BILGI_SPOTLIGHT : ['Su, hayatın kaynağıdır!'], yazi = $('spotlight-text'); let i = 0;
  yazi.textContent = bilgi[0];
  $('spotlight-next').addEventListener('click', () => {
    i = (i + 1) % bilgi.length; const t = $('toska2'); SuKar.ozel(t); SuKar.soyle(t, 'Biraz daha yakından bakalım mı?');
    const yaz = () => { yazi.textContent = bilgi[i]; if (!SuAnim.kapali()) yazi.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], 400); };
    if (SuAnim.kapali()) yaz(); else setTimeout(yaz, 700);
  });

  /* ---- Mikroskop ---- */
  const mercek = $('mercek'), netlik = $('netlik'), toplam = Object.keys(CANLILAR).length;
  const net = () => { const f = Math.abs(netlik.value - 74); mercek.style.setProperty('--bulanik', Math.max(0, (f - 7) / 6).toFixed(1) + 'px'); return f < 16; };
  const say = () => { const l = P.liste('canlilar'); mercek.querySelectorAll('.canli').forEach((c) => c.classList.toggle('bulundu', l.includes(c.dataset.canli))); $('canli-sayi').textContent = `${l.length} / ${toplam} canlı tanıdın`; };
  let netti = false; net(); say();
  netlik.addEventListener('input', () => { const n = net(); if (n && !netti) { SuSes.efekt('sihir'); $('canli-ad').textContent = 'İşte netleşti!'; $('canli-metin').textContent = 'Şimdi merak ettiğin canlıya dokun.'; } netti = n; });
  mercek.addEventListener('click', (e) => {
    const c = e.target.closest('.canli'); if (!c) return;
    if (!net()) { $('canli-ad').textContent = 'Hımm, tam göremiyorum'; $('canli-metin').textContent = 'Netlik düğmesini biraz daha çevirelim mi?'; SuSes.efekt('merak'); return; }
    const [ad, m] = CANLILAR[c.dataset.canli]; $('canli-ad').textContent = ad; $('canli-metin').textContent = m; SuSes.efekt('kabarcik'); SuAnim.zipla(c);
    const s = P.isle('canlilar', c.dataset.canli); if (s.yeni) P.addPoints(2); say(); if (s.liste.length === toplam) P.unlockBadge('deniz-dostu');
  });

  /* ---- Büyüteç ---- */
  const lup = $('lup'), cam = lup.querySelector('.lup__mercek'), ic = lup.querySelector('.lup__ic'), Z = 2.3;
  const GIZLI = [['karakter/parca/kelebek', 22, 30, 5], ['nesne/balik-a1', 45, 62, 6], ['karakter/parca/filiz', 61, 24, 4], ['nesne/balik-e1', 74, 74, 5], ['karakter/parca/damla-golet', 14, 82, 5]], bulunan = new Set();
  GIZLI.forEach(([r, x, y, w]) => { const g = new Image(); g.src = `assets/${r}.webp`; g.alt = ''; g.style.cssText = `left:${x}%;top:${y}%;width:${w}%`; ic.appendChild(g); }); let kx = .5, ky = .45;
  const yerles = () => { const W = lup.clientWidth, H = lup.clientHeight, r = cam.clientWidth / 2; cam.style.transform = `translate(${kx * W}px,${ky * H}px)`; ic.style.width = W * Z + 'px'; ic.style.height = H * Z + 'px'; ic.style.transform = `translate(${r - kx * W * Z}px,${r - ky * H * Z}px)`; };
  const oyna = (e) => { const r = lup.getBoundingClientRect(); kx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); ky = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); yerles(); };
  const bak = () => GIZLI.forEach(([, x, y], n) => {
    if (bulunan.has(n) || Math.hypot((x / 100 - kx) * lup.clientWidth, (y / 100 - ky) * lup.clientHeight) > cam.offsetWidth / 2 / Z + 8) return;
    bulunan.add(n); ic.children[n].classList.add('bulundu'); SuSes.efekt('dogru'); const r = lup.getBoundingClientRect(); SuAnim.sicrat(r.left + kx * r.width, r.top + ky * r.height, '#FFC61A', 12);
    const t = bulunan.size === GIZLI.length; $('lup-durum').textContent = `${bulunan.size} / 5 bulundu${t ? '. Harika bir gözlemcisin!' : ''}`; if (t) { SuAnim.kutla(40); if (P.isle('izler', 'buyutec').yeni) P.addPoints(10); }
  });
  lup.addEventListener('pointermove', oyna); lup.addEventListener('pointerdown', (e) => { oyna(e); }); lup.addEventListener('pointerup', bak);
  lup.addEventListener('keydown', (e) => { const a = { ArrowLeft: [-.03, 0], ArrowRight: [.03, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[e.key]; if (a) { e.preventDefault(); kx = Math.min(1, Math.max(0, kx + a[0])); ky = Math.min(1, Math.max(0, ky + a[1])); yerles(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bak(); } });
  new ResizeObserver(yerles).observe(lup);

  /* ---- Saksı: ne az ne çok ---- */
  let boy = 1, nem = 0, susuz = true; const govde = $('bitki-govde'), m = $('saksi-metin');
  const bitki = () => {
    const h = 40 + boy * 34, solgun = nem === 0 && susuz, r = solgun ? '#A9A54B' : nem > 2 ? '#B5C24A' : '#5FAE46'; let s = `<path d="M150 214Q${150 + (solgun ? 22 : 6)} ${214 - h / 2} 150 ${214 - h}" fill="none" stroke="#2F6E33" stroke-width="8" stroke-linecap="round"/>`;
    for (let k = 0; k <= boy; k++) { const y = 214 - h + k * 34, d = solgun ? 46 : 14; s += `<g transform="translate(150 ${y})"><path transform="rotate(${d})" d="M0 0Q28-34 66-14 42 20 0 0Z" fill="${r}" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/><path transform="scale(-1 1) rotate(${d})" d="M0 0Q28-34 66-14 42 20 0 0Z" fill="${r}" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/></g>`; }
    if (boy >= 4) s += `<g transform="translate(150 ${214 - h - 8})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-17" rx="11" ry="16" transform="rotate(${a})" fill="#FF6A5E" stroke="#0B1D4D" stroke-width="3.500"/>`).join('')}<circle r="10" fill="#FFC61A" stroke="#0B1D4D" stroke-width="3.500"/></g>`;
    govde.innerHTML = s; $('toprak').setAttribute('fill', ['#B98A5A', '#8A5A34', '#6E4427', '#5A9BB0'][Math.min(nem, 3)]); $('saksi-cizim').setAttribute('viewBox', boy > 4 ? '0 -40 300 370' : '0 0 300 330');
  }; bitki();
  $('sula').addEventListener('click', () => { nem = Math.min(4, nem + 1); susuz = false; SuSes.efekt('damla'); m.textContent = nem > 2 ? 'Ay, toprak göl oldu! Kökler nefes alamıyor. Birkaç gün bekleyelim.' : nem === 2 ? 'Toprak güzelce nemlendi. Bir gün bekleyip bakalım mı?' : 'Kökler suyu çekmeye başladı.'; bitki(); });
  $('bekle').addEventListener('click', () => {
    if (nem > 2) { nem--; m.textContent = 'Fazla su yavaş yavaş süzülüyor. Biraz daha sabır.'; } else if (nem > 0) { nem--; if (boy < 5) { boy++; SuSes.efekt('sihir'); m.textContent = boy >= 4 ? 'Çiçek açtı! Tam ihtiyacı kadar su verdin.' : 'Yeni yapraklar çıktı. Bitkiler suyla büyür.'; if (boy === 4) { SuAnim.kutla(30); if (P.isle('izler', 'saksi').yeni) P.addPoints(5); } } else m.textContent = 'Bitkin çok mutlu, boyu kapağa vardı!'; } else { susuz = true; m.textContent = 'Toprak kurudu, yapraklar boynunu büktü. Sence neye ihtiyacı var?'; }
    bitki();
  });

  /* ---- Mini testler: her açılışta beş soru ---- */
  const SORU = [
    { s: 'Güneş ısıtınca su neye dönüşür?', c: ['Buhara', 'Buza', 'Kuma'], d: 0, a: 'Su buhar olup göğe yükselir.', i: 'Çaydanlığın üstünde ne görürdün, düşün.' },
    { s: 'Bulutlar neyden oluşur?', c: ['Pamuktan', 'Minik su damlalarından', 'Dumandan'], d: 1, a: 'Milyonlarca minik damla bir aradadır.', i: 'Bulut ağırlaşınca yere ne düşer?' },
    { s: 'Dünyadaki suyun ne kadarı içilebilir tatlı su?', c: ['Yarısı', 'Hepsi', 'Yüzde biri kadar'], d: 2, a: 'Çok az, bu yüzden çok değerli.', i: 'Denizin suyu tuzludur. Geriye ne kadar kalır?' },
    { s: 'Dişini fırçalarken musluk nasıl olmalı?', c: ['Kapalı', 'Açık', 'Az açık'], d: 0, a: 'Dakikada 6-8 litre su korursun.', i: 'O sırada suyu kullanıyor musun?' },
    { s: 'Bitki suyu en çok neresiyle içer?', c: ['Çiçeğiyle', 'Kökleriyle', 'Dallarıyla'], d: 1, a: 'Kökler topraktaki suyu emer.', i: 'Çiçeği sularken suyu nereye dökersin?' },
    { s: 'Musluktan akan su eve gelmeden önce nereye uğrar?', c: ['Okula', 'Arıtma tesisine', 'Markete'], d: 1, a: 'Orada süzülür ve temizlenir.', i: 'Göl suyu içilebilir hâle gelmeli. Nerede?' },
    { s: 'Ördekler neden ıslanmaz?', c: ['Tüyleri yağlıdır', 'Çok hızlı yüzer', 'Şemsiyesi vardır'], d: 0, a: 'Su, yağlı tüylerin üstünden kayar.', i: 'Yağın üstüne su damlatınca ne olur?' },
    { s: 'Damlayan bir musluk gördün. Ne yaparsın?', c: ['Hoşuma gider, izlerim', 'Büyüğüme haber veririm', 'Kapıyı kapatırım'], d: 1, a: 'Günde binlerce damla kurtulur.', i: 'Onu kim onarabilir?' },
    { s: 'Hangisi daha az su harcar?', c: ['Küveti doldurmak', 'Kısa bir duş'], d: 1, a: 'Üç dört kat daha az!', i: 'Küvete kaç kova su sığar, düşün.' },
    { s: 'Gökkuşağı için güneşle birlikte ne gerekir?', c: ['Rüzgâr', 'Havadaki su damlaları', 'Kar'], d: 1, a: 'Işık damlaların içinde renklerine ayrılır.', i: 'Gökkuşağını en çok ne zaman görürüz?' }
  ];
  $('pano-test').addEventListener('pano-acildi', () => SuSoru.kur($('lab-test'), [...SORU].sort(() => Math.random() - .5).slice(0, 5), { karakter: '#toska', son: 'Toska defterine “çok dikkatli bir kâşif” yazdı.', bitti: (n) => P.addPoints(n) }));
  document.querySelectorAll('dialog.pano').forEach((p) => p.addEventListener('pano-acildi', () => SuSes.efekt('sihir')));
});
