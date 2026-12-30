// ============================================
// SU KÂŞİFLERİ — Karakter motoru
// Karakterler assets/karakter/parca/ içindeki ayrı görsellerden kurulur;
// göz ve ağızlar çizimdir, bu yüzden her duyguyu gösterebilirler.
//
// Kullanım:  <span class="kar" data-kar="damla"></span>
//   SuKar.durum(el, 'sevin')   salla konus sevin sasir uzul uyu kutla uyan
//   SuKar.soyle(el, 'Merhaba') konuşma balonu (ses açıksa sesli)
//   SuKar.ozel(el)             karakterin kendine özgü hareketi
// ============================================

window.SuKar = (function () {
  const YOL = 'assets/karakter/parca/';
  const NS = 'http://www.w3.org/2000/svg';
  const LACI = '#0B1D4D', MERCAN = '#FF6A5E';

  // parça: [ad, dosya, x, y, en, boy, dönme noktası x, y, sabit dönüşüm]
  const K = {
    damla: {
      ad: 'Damla', vb: [566, 0, 430, 512], ses: { pitch: 1.35, rate: 1.05 },
      parcalar: [
        ['golge'],
        ['bacak-sol', 'damla-bacak', 704, 360, 105, 142, 796, 364, 'translate(1536 -8) scale(-1 1) rotate(-30 796 364)', 742, 356],
        ['bacak-sag', 'damla-bacak', 704, 360, 105, 142, 796, 364, 'translate(0 -8) rotate(-30 796 364)', 796, 356],
        ['kol-sag', 'damla-kol-sag', 894, 257, 89, 85, 899, 270],
        ['govde', 'damla-govde', 637, 13, 265, 357, 768, 366],
        ['yuz'],
        ['damlacik', 'damla-damlacik', 658, 75, 24, 23, 670, 78],
        ['kol-sol', 'damla-kol-sol', 579, 122, 85, 135, 657, 247]
      ],
      golge: [768, 498, 105, 11],
      yuz: { aci: -10, goz: [[749, 226], [838, 209]], agiz: [799, 252], s: 1, acik: 1.05, m: 768, n: 366 }
    },
    pofi: {
      ad: 'Pofi', vb: [482, 0, 520, 530], ses: { pitch: 1.2, rate: 1.12 },
      parcalar: [
        ['golge'],
        ['kol1', 'pofi-kol1', 565, 85, 102, 228, 640, 290],
        ['kol8', 'pofi-kol8', 749, 121, 245, 210, 790, 306],
        ['kol2', 'pofi-kol2', 489, 195, 197, 134, 648, 303],
        ['kol3', 'pofi-kol3', 487, 299, 207, 100, 662, 322],
        ['kol7', 'pofi-kol7', 749, 303, 195, 89, 768, 332],
        ['kol5', 'pofi-kol5', 659, 349, 83, 157, 715, 365],
        ['kol4', 'pofi-kol4', 540, 319, 181, 150, 697, 345],
        ['kol6', 'pofi-kol6', 717, 319, 158, 154, 737, 345],
        ['govde', 'pofi-govde', 603, 124, 218, 237, 712, 350],
        ['yuz']
      ],
      golge: [700, 508, 150, 13],
      yuz: { aci: -4, goz: [[694, 212], [770, 195]], agiz: [738, 238], s: .86, acik: 1.1, m: 712, n: 350 }
    },
    mavi: {
      ad: 'Mavi', vb: [524, 0, 578, 520], ses: { pitch: .92, rate: .88 },
      parcalar: [
        ['golge'],
        ['fiskiye', 'mavi-fiskiye', 711, 12, 168, 118, 782, 128],
        ['kuyruk', 'mavi-kuyruk', 888, 134, 205, 203, 972, 318],
        ['govde', 'mavi-govde', 554, 116, 440, 386, 770, 500],
        ['yuz'],
        ['yuzgec-sol', 'mavi-yuzgec-sol', 530, 340, 57, 74, 566, 400],
        ['kitap', 'mavi-kitap', 538, 294, 238, 163, 650, 455],
        ['sayfa'],
        ['yuzgec-sag', 'mavi-yuzgec-sag', 732, 313, 124, 118, 838, 334]
      ],
      golge: [765, 504, 190, 11],
      yuz: { aci: 9, goz: [[653, 215], [720.5, 228]], agiz: [702, 263], s: .58, acik: 1.18, m: 770, n: 500, agizS: 1.12 }
    },
    toska: {
      ad: 'Toska', vb: [490, 66, 560, 372], ses: { pitch: .72, rate: .86 },
      parcalar: [
        ['golge'],
        ['kol', 'toska-kol', 801, 162, 212, 191, 815, 318],
        ['govde', 'toska-kabuk', 506, 113, 325, 318, 670, 428],
        ['kafa', 'toska-kafa', 768, 81, 170, 172, 806, 236],
        ['yuz'],
        ['fular', 'toska-fular', 706, 190, 144, 138, 815, 258]
      ],
      golge: [670, 424, 170, 10],
      yuz: { aci: 3, goz: [[884, 162], [927, 164]], agiz: [903, 197], s: .72, acik: 1.0, m: 806, n: 236, dar: .62 }
    },
    citir: {
      ad: 'Çıtır', vb: [482, 14, 530, 458], ses: { pitch: 1.6, rate: 1.22 },
      parcalar: [
        ['golge'],
        ['kuyruk', 'citir-kuyruk', 520, 311, 106, 77, 616, 336],
        ['bacak-sol', 'citir-bacak', 749, 341, 127, 82, 761, 366, 'translate(-74 0) rotate(48 761 366)', 687, 366],
        ['bacak-sag', 'citir-bacak', 749, 341, 127, 82, 761, 366, 'translate(-14 -2) rotate(48 761 366)', 747, 364],
        ['kanat-sag', 'citir-kanat-sag', 785, 83, 212, 249, 800, 272],
        ['ibik', 'citir-ibik', 587, 25, 136, 131, 700, 124],
        ['govde', 'citir-govde', 599, 104, 202, 277, 705, 378],
        ['yuz'],
        ['kanat-sol', 'citir-kanat-sol', 494, 150, 197, 167, 677, 256]
      ],
      golge: [722, 458, 95, 9],
      yuz: { aci: -10, goz: [[712, 163], [769, 143]], agiz: [752, 173], s: .82, acik: 1.0, m: 705, n: 378, gaga: true }
    }
  };

  const az = () => document.documentElement.classList.contains('az-hareket') || !Element.prototype.animate;

  /* ---------- Yüz çizimi ---------- */
  const cizgi = (d, k) => `<path d="${d}" fill="none" stroke="${LACI}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`;
  function goz([x, y], yuz, sag) {
    const s = yuz.s * (sag && yuz.dar ? .9 : 1), a = yuz.acik / 1, dar = sag && yuz.dar ? yuz.dar : 1, k = 9;
    const siki = sag ? 'M13-11L-10 0L13 11' : 'M-13-11L10 0L-13 11';
    return `<g transform="translate(${x} ${y}) rotate(${yuz.aci}) scale(${s})">
      <g class="g-acik"><g class="g-kapak"><g transform="scale(${a * dar} ${a})"><ellipse rx="16" ry="18.500" fill="#fff"/>
        <g class="g-bebek"><ellipse cx="1" rx="10" ry="12" fill="${LACI}"/><circle cx="-2.500" cy="-5" r="3.200" fill="#fff"/></g></g></g></g>
      <g class="g-gul">${cizgi(dar < 1 ? 'M-13 8C-11-14 9-16 12 6' : 'M-20 9C-17-17 17-17 20 9', k)}</g>
      <g class="g-uyu">${cizgi(dar < 1 ? 'M-12-3C-8 9 8 9 12-3' : 'M-18-4C-12 11 12 11 18-4', k)}</g>
      <g class="g-siki">${cizgi(siki, k)}</g></g>`;
  }
  function agiz(y) {
    const [ax, ay] = y.agiz, s = y.s * (y.agizS || 1) * (y.gaga ? 1 / y.s : 1);
    const ic = y.gaga ? `
      <g class="a-gulus"><path d="M4 2L58-40Q38 0 58 34Z" fill="#5E1408"/><path d="M-2 1C4-26 34-34 64-46C62-28 40-8 10 5Z" fill="#FF6426"/><path d="M-2 1C10 8 30 22 63 38C44 47 6 36-2 1Z" fill="#F4500F"/></g>
      <g class="a-yarim"><path d="M4 2L54-20Q42 2 52 20Z" fill="#5E1408"/><path d="M-2 0C2-25 36-26 62-24C56-12 36-2 10 4Z" fill="#FF6426"/><path d="M-2 0C10 6 30 12 57 22C42 34 6 32-2 0Z" fill="#F4500F"/></g>
      <g class="a-cizgi"><path d="M-3-21C20-28 46-10 60 1C46 13 20 27-3 21C-10 8-10-8-3-21Z" fill="#FF6426"/><path d="M0 3Q30 11 58 1" fill="none" stroke="#A52C08" stroke-width="3.500" stroke-linecap="round"/></g>
      <g class="a-o"><path d="M-2-24C22-30 46-16 48 0C46 18 22 30-2 24C-10 8-10-8-2-24Z" fill="#FF6426"/><ellipse cx="22" cy="1" rx="11" ry="15" fill="#5E1408"/></g>
      <g class="a-uzgun"><path d="M-3-19C20-26 46-8 56 8C40 8 20 20-3 21C-10 8-10-8-3-19Z" fill="#FF6426"/><path d="M0 6Q28-4 54 8" fill="none" stroke="#A52C08" stroke-width="3.500" stroke-linecap="round"/></g>` : `
      <g class="a-gulus"><path d="M-27-16Q0-4 27-18C30 10 16 27 1 27C-16 27-30 8-27-16Z" fill="${LACI}"/><path d="M-17 17Q1 0 18 16Q10 27 1 27Q-10 27-17 17Z" fill="${MERCAN}"/></g>
      <g class="a-yarim"><path d="M-18-9Q0-3 18-10C19 7 11 16 0 16C-11 16-19 6-18-9Z" fill="${LACI}"/><path d="M-11 9Q0 1 11 9Q6 16 0 16Q-7 16-11 9Z" fill="${MERCAN}"/></g>
      <g class="a-cizgi">${cizgi('M-14-5Q0 11 14-6', 7.5)}</g>
      <g class="a-o"><ellipse rx="10" ry="14" fill="${LACI}"/><ellipse cy="7" rx="6" ry="5" fill="${MERCAN}"/></g>
      <g class="a-uzgun">${cizgi('M-14 7Q0-10 14 7', 7.5)}</g>`;
    return `<g transform="translate(${ax} ${ay}) rotate(${y.gaga ? 0 : y.aci}) scale(${s})">${ic}</g>`;
  }

  function kur(el) {
    const k = K[el.dataset.kar];
    if (!k || el.querySelector('.kar__svg')) return;
    const y = k.yuz;
    let ic = '';
    k.parcalar.forEach((p) => {
      const [ad, dosya, x, yy, w, h, px, py, don, ox, oy] = p;
      if (ad === 'golge') { ic += `<ellipse class="k-golge" cx="${k.golge[0]}" cy="${k.golge[1]}" rx="${k.golge[2]}" ry="${k.golge[3]}" fill="#0B1D4D" opacity=".2"/><g class="k-tum" style="transform-origin:${k.golge[0]}px ${k.golge[1]}px"><g class="k-nefes" style="transform-origin:${k.golge[0]}px ${k.golge[1]}px">`; return; }
      if (ad === 'yuz') { ic += `<g class="k-p k-yuz" data-p="yuz" style="transform-origin:${y.m}px ${y.n}px">${goz(y.goz[0], y)}${goz(y.goz[1], y, true)}${agiz(y)}</g>`; return; }
      if (ad === 'sayfa') { ic += '<g class="k-p k-sayfa" data-p="sayfa" style="transform-origin:643px 345px"><path d="M643 345C628 322 596 304 556 298L552 312C590 322 622 338 643 352Z" fill="#FFE9C4" stroke="#E2C08F" stroke-width="2"/></g>'; return; }
      if (dosya[0] === '<') { ic += `<g class="k-p k-${ad}" data-p="${ad}">${dosya}</g>`; return; }
      ic += `<g class="k-p k-${ad}" data-p="${ad}" style="transform-origin:${ox || px}px ${oy || py}px"><image href="${YOL}${dosya}.webp" x="${x}" y="${yy}" width="${w}" height="${h}"${don ? ` transform="${don}"` : ''}/></g>`;
    });
    ic += '</g></g><g class="k-efekt"></g>';
    el.insertAdjacentHTML('afterbegin', `<svg class="kar__svg" viewBox="${k.vb.join(' ')}" role="img" aria-label="${k.ad}">${ic}</svg>`);
    yuzVer(el, el.dataset.duygu || 'normal');
    if (el.dataset.duygu === 'uyku') el.classList.add('uyuyor');
    kirpistir(el);
    if (el.hasAttribute('data-tikla')) {
      el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
      el.setAttribute('aria-label', k.ad + ' ile konuş');
      const is = () => { const l = (el.dataset.tikla || '').split('|').filter(Boolean); ozel(el); if (l.length) { const n = (+el.dataset.sira || 0) % l.length; el.dataset.sira = n + 1; soyle(el, l[n]); } };
      el.addEventListener('click', is);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); is(); } });
    }
  }

  /* ---------- Yüz ve göz ---------- */
  const YUZ = { normal: ['acik', 'cizgi'], mutlu: ['gul', 'gulus'], heyecan: ['siki', 'gulus'], saskin: ['acik', 'o'], uzgun: ['uyu', 'uzgun'], uyku: ['uyu', 'o'], merak: ['acik', 'gulus'] };
  function yuzVer(el, ad, kalici) {
    const [g, a] = YUZ[ad] || YUZ.normal;
    el.dataset.goz = g; el.dataset.agiz = a;
    if (kalici) el.dataset.duygu = ad;
  }
  const temel = (el) => yuzVer(el, el.dataset.duygu || 'normal');
  function kirpistir(el) {
    setTimeout(function tekrar() {
      if (!el.isConnected) return;
      if (!az() && !document.hidden) { el.classList.add('kirpti'); setTimeout(() => el.classList.remove('kirpti'), 140); }
      setTimeout(tekrar, 2200 + Math.random() * 3800);
    }, 1200 + Math.random() * 2500);
  }
  let bekliyor = false;
  addEventListener('pointermove', (e) => {
    if (bekliyor) return; bekliyor = true;
    requestAnimationFrame(() => {
      bekliyor = false;
      document.querySelectorAll('.kar').forEach((el) => {
        const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .4, u = Math.max(90, Math.hypot(dx, dy));
        const yon = el.classList.contains('kar--ters') ? -1 : 1;
        el.style.setProperty('--gx', (dx / u * 5 * yon).toFixed(1) + 'px'); el.style.setProperty('--gy', (dy / u * 5).toFixed(1) + 'px');
      });
    });
  }, { passive: true });

  /* ---------- Hareketler ---------- */
  const P = (el, ad) => ad === 'tum' ? el.querySelector('.k-tum') : el.querySelector(`[data-p="${ad}"]`);
  const don = (...a) => a.map((d) => ({ transform: `rotate(${d}deg)` }));
  function oynat(el, ad, kareler, sure, ek) {
    const p = P(el, ad); if (!p || az()) return null;
    return p.animate(kareler, Object.assign({ duration: sure, easing: 'ease-in-out' }, ek));
  }
  // El sallayan parça, havaya kalkan parçalar
  const SALLA = { damla: ['kol-sol', 16], pofi: ['kol2', 16], mavi: ['yuzgec-sag', 0], toska: ['kol', 9], citir: ['kanat-sol', 26], kasif: ['kol-sol', 16] };
  const zipla = (yuk) => [{ transform: 'none' }, { transform: 'scale(1.06,.9)', offset: .18 }, { transform: `translateY(${-yuk}px) scale(.96,1.05)`, offset: .46 }, { transform: 'scale(1.05,.93)', offset: .74 }, { transform: 'none' }];

  const ISLER = {
    salla(el, k) {
      yuzVer(el, 'mutlu');
      const [p, a] = SALLA[k];
      if (k === 'mavi') { oynat(el, p, don(0, 118, 92, 124, 96, 118, 0), 1700); oynat(el, 'kuyruk', don(0, 8, -6, 6, 0), 1500); }
      else oynat(el, p, don(0, a, -a * .7, a, -a * .7, a * .5, 0), 1500);
      return 1600;
    },
    sevin(el, k) {
      yuzVer(el, 'heyecan'); oynat(el, 'tum', zipla(46), 620, { iterations: 2 }); uzuvlar(el, k, 14, 310, 4); return 1500;
    },
    kutla(el, k) {
      yuzVer(el, 'mutlu'); oynat(el, 'tum', zipla(70), 640, { iterations: 3 }); uzuvlar(el, k, 20, 320, 6);
      const r = el.getBoundingClientRect(); window.SuAnim?.sicrat(r.left + r.width / 2, r.top + r.height * .3, '#FFC61A', 18); return 2100;
    },
    sasir(el, k) { yuzVer(el, 'saskin'); oynat(el, 'tum', [{ transform: 'none' }, { transform: 'translateY(-14px) scale(.96,1.07)', offset: .25 }, { transform: 'none' }], 520); uzuvlar(el, k, 10, 260, 1); return 1700; },
    uzul(el) { yuzVer(el, 'uzgun'); oynat(el, 'tum', [{ transform: 'none' }, { transform: 'scale(1.03,.94)', offset: .3 }, { transform: 'scale(1.03,.94)', offset: .8 }, { transform: 'none' }], 1900); return 2000; },
    uyu(el) { yuzVer(el, 'uyku', true); el.classList.add('uyuyor'); return 0; },
    uyan(el) { el.classList.remove('uyuyor'); yuzVer(el, 'normal', true); return 0; },
    dusun(el) { yuzVer(el, 'normal'); oynat(el, 'tum', don(0, -4, -4, 0), 1500); return 1500; }
  };
  function uzuvlar(el, k, a, sure, n) {
    const l = { damla: [['kol-sol', -1], ['kol-sag', -2.6]], pofi: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ['kol' + i, i % 2 ? .8 : -.8]), mavi: [['kuyruk', .6], ['yuzgec-sol', -.8]], toska: [['kol', -.7], ['kafa', .3], ['yuz', .3]], citir: [['kanat-sol', 1.6], ['kanat-sag', -.6], ['ibik', .6]], kasif: [['kol-sol', -1], ['kol-sag', -2.6]] }[k];
    l.forEach(([p, c]) => oynat(el, p, don(0, a * c, 0), sure, { iterations: n }));
  }

  // Karaktere özgü hareketler (Hareket-Notlari.txt)
  const efekt = (el, html) => { const g = el.querySelector('.k-efekt'); g.innerHTML = html; return g; };
  const OZEL = {
    // Diz kır, zıpla, suya düş, düğmeyi göster — 0,9 sn
    damla(el) {
      yuzVer(el, 'heyecan');
      const g = efekt(el, '<image href="' + YOL + 'damla-golet.webp" x="612" y="478" width="312" height="43"/><image href="' + YOL + 'damla-sicrama.webp" x="600" y="400" width="336" height="92"/>');
      const [su, sic] = g.children;
      if (az()) { sic.remove(); yuzVer(el, 'mutlu'); return 2400; }
      [su, sic].forEach((s) => { s.style.transformOrigin = '768px 492px'; });
      oynat(el, 'tum', [{ transform: 'none' }, { transform: 'scale(1.1,.8)', offset: .24, easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: 'translateY(-96px) scale(.95,1.07)', offset: .54, easing: 'cubic-bezier(.6,0,.9,.5)' }, { transform: 'scale(1.08,.88)', offset: .84 }, { transform: 'none' }], 900);
      oynat(el, 'kol-sol', don(0, 34, -26, 0), 900); oynat(el, 'kol-sag', [...don(0, 26, -76), { transform: 'rotate(-58deg)', offset: .8 }, { transform: 'rotate(-58deg)' }, { transform: 'rotate(0)' }], 2600);
      oynat(el, 'bacak-sol', [{ transform: 'rotate(0)' }, { transform: 'rotate(34deg)', offset: .5 }, { transform: 'rotate(0)', offset: .84 }, { transform: 'rotate(0)' }], 900); oynat(el, 'bacak-sag', [{ transform: 'rotate(0)' }, { transform: 'rotate(-34deg)', offset: .5 }, { transform: 'rotate(0)', offset: .84 }, { transform: 'rotate(0)' }], 900);
      su.animate([{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, delay: 720, fill: 'both', easing: 'ease-out' });
      sic.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'translateY(-26px) scale(1.12)', opacity: 1, offset: .4 }, { transform: 'translateY(10px) scale(1.2)', opacity: 0 }], { duration: 620, delay: 730, fill: 'both' });
      setTimeout(() => window.SuSes?.efekt('sicrama'), 720); setTimeout(() => yuzVer(el, 'mutlu'), 900);
      setTimeout(() => su.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' }), 2300);
      return 2800;
    },
    // Fırçayı batır, dön, seçilen renkle spiral çiz — 1,2 sn (spiral kalır)
    pofi(el, o) {
      const renk = o.renk || '#1E8FF0'; yuzVer(el, 'mutlu');
      const g = efekt(el, `<path d="M1000 96C1046 60 1106 92 1096 146C1088 188 1030 196 1018 156C1010 128 1044 112 1056 134C1064 150 1050 160 1042 152" fill="none" stroke="${renk}" stroke-width="20" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>`);
      if (az()) return 2200;
      oynat(el, 'kol8', don(0, 42, 42, -14, 8, -6, 0), 1300);
      oynat(el, 'tum', [{ transform: 'none', offset: .3 }, { transform: 'translateY(-26px) scaleX(-1)', offset: .48 }, { transform: 'translateY(-14px) scaleX(1)', offset: .66 }, { transform: 'none' }], 1200);
      [1, 2, 3, 4, 6, 7].forEach((i) => oynat(el, 'kol' + i, don(0, i % 2 ? 14 : -14, 0), 600, { iterations: 2 }));
      g.firstChild.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: 780, fill: 'both' });
      return 1700;
    },
    // Sayfayı çevir, suyla üç yıldız püskürt — 1,6 sn
    mavi(el) {
      yuzVer(el, 'mutlu');
      const yildiz = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-15L4.500-5L15-4L7 3L9.500 14L0 8L-9.500 14L-7 3L-15-4L-4.500-5Z" fill="#FFC61A" stroke="#E79A00" stroke-width="2" stroke-linejoin="round"/>`;
      const g = efekt(el, yildiz(782, -26, 1.9) + yildiz(724, 8, 1.2) + yildiz(842, 2, 1.4));
      if (az()) return 2200;
      oynat(el, 'sayfa', [{ transform: 'scaleX(-1) skewY(0deg)', opacity: 1 }, { transform: 'scaleX(-.1) skewY(-20deg)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1 }], 640);
      oynat(el, 'yuzgec-sol', don(0, -22, 10, 0), 700);
      oynat(el, 'fiskiye', [{ transform: 'none' }, { transform: 'scale(.7,.5)', offset: .45 }, { transform: 'scale(1.35,1.6)', offset: .66 }, { transform: 'none' }], 1600);
      oynat(el, 'kuyruk', don(0, 9, -7, 0), 1600);
      [...g.children].forEach((s, i) => { s.style.transformBox = 'fill-box'; const t = s.getAttribute('transform'); const m = t.match(/-?[\d.]+/g); s.removeAttribute('transform');
        s.animate([{ transform: `translate(782px,118px) scale(.2)`, opacity: 0 }, { transform: `translate(${m[0]}px,${+m[1] - 14}px) scale(${m[2]}) rotate(30deg)`, opacity: 1, offset: .5 }, { transform: `translate(${m[0]}px,${m[1]}px) scale(${m[2]})`, opacity: 1, offset: .8 }, { transform: `translate(${m[0]}px,${+m[1] + 10}px) scale(${m[2]})`, opacity: 0 }], { duration: 1500, delay: 800 + i * 70, fill: 'both' }); });
      setTimeout(() => window.SuSes?.efekt('sayfa'), 60);
      return 2500;
    },
    // Büyüteci yaklaştır, yaprağın ucundaki damla parlasın — 1,8 sn
    toska(el) {
      yuzVer(el, 'normal');
      const g = efekt(el, '<g class="k-parilti" transform="translate(1000 222)"><path d="M0-26L6-6L26 0L6 6L0 26L-6 6L-26 0L-6-6Z" fill="#fff" stroke="#FFC61A" stroke-width="4" stroke-linejoin="round"/></g>');
      if (az()) { yuzVer(el, 'mutlu'); return 2200; }
      oynat(el, 'kol', [{ transform: 'none' }, { transform: 'translate(14px,20px) rotate(10deg)', offset: .4 }, { transform: 'translate(14px,20px) rotate(10deg)', offset: .85 }, { transform: 'none' }], 2300);
      ['kafa', 'yuz'].forEach((p) => oynat(el, p, [{ transform: 'none' }, { transform: 'rotate(7deg)', offset: .4 }, { transform: 'rotate(7deg)', offset: .85 }, { transform: 'none' }], 2300));
      g.firstChild.firstChild.animate([{ transform: 'scale(0) rotate(0)' }, { transform: 'scale(1.3) rotate(60deg)', offset: .5 }, { transform: 'scale(0) rotate(120deg)' }], { duration: 800, delay: 900, fill: 'both' });
      setTimeout(() => yuzVer(el, 'mutlu'), 1200);
      return 2500;
    },
    // Kelebeği gör, kamerayı kaldır, zıpla — 0,8 sn
    citir(el) {
      yuzVer(el, 'merak');
      const g = efekt(el, '<g><image class="k-kelebek" href="' + YOL + 'kelebek.webp" x="940" y="10" width="74" height="72"/></g>');
      if (az()) { yuzVer(el, 'mutlu'); return 2200; }
      g.firstChild.animate([{ transform: 'translate(120px,50px)', opacity: 0 }, { transform: 'translate(0,0)', opacity: 1, offset: .25 }, { transform: 'translate(-30px,-14px)', opacity: 1, offset: .7 }, { transform: 'translate(90px,-80px)', opacity: 0 }], { duration: 2200, fill: 'both' });
      oynat(el, 'kanat-sag', don(16, 16, -8, -8, 0), 1700);
      oynat(el, 'kanat-sol', don(0, 30, -8, 30, 0), 800);
      oynat(el, 'tum', [{ transform: 'none', offset: .3 }, { transform: 'scale(1.05,.92)', offset: .45 }, { transform: 'translateY(-56px)', offset: .7 }, { transform: 'none' }], 800);
      setTimeout(() => yuzVer(el, 'mutlu'), 350);
      return 2300;
    }
  };

  OZEL.kasif = OZEL.damla;

  const sayac = new WeakMap();
  function bitir(el, ms) {
    clearTimeout(sayac.get(el));
    if (ms) sayac.set(el, setTimeout(() => { if (!el.classList.contains('konusuyor')) temel(el); }, ms));
  }
  const bul = (el) => typeof el === 'string' ? document.querySelector(el) : el;
  function durum(el, ad) {
    el = bul(el); if (!el || !ISLER[ad]) return;
    if (ad !== 'uyu') el.classList.remove('uyuyor');
    bitir(el, ISLER[ad](el, el.dataset.kar));
  }
  function ozel(el, o) {
    el = bul(el); if (!el || !OZEL[el.dataset.kar]) return;
    if (el.classList.contains('uyuyor')) ISLER.uyan(el);
    bitir(el, OZEL[el.dataset.kar](el, o || {}));
  }

  /* ---------- Konuşma ---------- */
  const konusma = new WeakMap();
  function sus(el) {
    el = bul(el); if (!el) return;
    const t = konusma.get(el); if (t) { clearInterval(t.agiz); clearTimeout(t.son); clearTimeout(t.balon); konusma.delete(el); }
    el.classList.remove('konusuyor'); el.querySelector('.kar__balon')?.classList.remove('acik'); temel(el);
  }
  // Ağzı oynatır (balonsuz)
  function agizOynat(el, acik) {
    el = bul(el); if (!el) return;
    const t = konusma.get(el) || {}; clearInterval(t.agiz);
    el.classList.toggle('konusuyor', acik);
    if (acik && !az()) { const s = ['yarim', 'gulus', 'cizgi', 'yarim', 'o', 'gulus']; let i = 0; t.agiz = setInterval(() => { el.dataset.agiz = s[i++ % s.length]; }, 130); konusma.set(el, t); }
    else temel(el);
  }
  function soyle(el, metin, o) {
    el = bul(el); if (!el || !metin) return; o = Object.assign({ sesli: false, kal: 0 }, o);
    sus(el);
    let b = el.querySelector('.kar__balon');
    if (!b) { b = document.createElement('span'); b.className = 'kar__balon'; b.setAttribute('role', 'status'); el.appendChild(b); }
    b.textContent = metin; requestAnimationFrame(() => { b.classList.add('acik'); sigdir(b); });
    agizOynat(el, true);
    const sure = Math.max(1100, metin.length * 55), t = konusma.get(el) || {};
    t.son = setTimeout(() => agizOynat(el, false), Math.min(sure, 3200));
    if (o.kal !== Infinity) t.balon = setTimeout(() => b.classList.remove('acik'), o.kal || sure + 3400);
    konusma.set(el, t);
    // Sesli istenmişse okur; değilse karakter kendi sesiyle kısaca mırıldanır
    if (!(o.sesli && window.SuSes?.turkceVarMi() && SuSes.oku(metin, el.dataset.kar))) window.SuSes?.mirilti?.(el.dataset.kar, metin);
  }
  // Balon ekranın dışına taşmasın
  function sigdir(b) {
    b.style.setProperty('--kay', '0px'); const r = b.getBoundingClientRect(), p = 10;
    const k = r.left < p ? p - r.left : r.right > innerWidth - p ? innerWidth - p - r.right : 0;
    b.style.setProperty('--kay', k + 'px');
  }

  const hepsiniKur = (kok) => (kok || document).querySelectorAll('.kar[data-kar]').forEach(kur);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => hepsiniKur()); else hepsiniKur();
  // Ekranda olmayan karakterler dursun
  if ('IntersectionObserver' in window) document.addEventListener('DOMContentLoaded', () => {
    const g = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('kar--dur', !e.isIntersecting)));
    document.querySelectorAll('.kar').forEach((e) => g.observe(e));
  });

  return { kur: hepsiniKur, kurTek: kur, durum, ozel, soyle, sus, agizOynat, yuz: yuzVer, KISILER: K };
})();
