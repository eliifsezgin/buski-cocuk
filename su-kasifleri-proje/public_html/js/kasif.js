// ============================================
// KÂŞİFİM — çocuğun giydirdiği karakter
// Eski profildeki renk ve şapka korunur; yeni parçalar yanına yazılır.
// ============================================
window.SuKasif = (function () {
  const L = '#0B1D4D', KY = '../../kasif/', N = '../../nesne/';
  const RENK = [['#2FA8D9', 'mavi', 'Mavi'], ['#4CAF7D', 'yesil', 'Yeşil'], ['#FF7A59', 'turuncu', 'Turuncu'], ['#9B7FE0', 'mor', 'Mor'], ['#FF5DA2', 'pembe', 'Pembe'], ['#FFC93C', 'sari', 'Sarı'], ['#2FE0C4', 'turkuaz', 'Turkuaz']];
  const cz = (d, f, k) => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${k || 7}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const KEP = `<g transform="translate(738 84) rotate(-9)">${cz('M-62-6V34Q0 62 62 34V-6Z', '#2D4E9E')}${cz('M0-62L122-22 0 22-122-22Z', '#3E66C4')}${cz('M0-22L84 0V44', 'none', 6)}<path d="M74 40H94L98 72H70Z" fill="#FFC61A" stroke="${L}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const TAC = `<g transform="translate(738 70) rotate(-9)">${cz('M-84 46L-98-44-46-4 0-66 46-4 98-44 84 46Q0 70-84 46Z', '#FFC61A')}<path d="M-84 30Q0 54 84 30" fill="none" stroke="#E79A00" stroke-width="7"/>${[[-98, -48], [0, -72], [98, -48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#FF6A5E" stroke="${L}" stroke-width="6"/>`).join('')}<circle cy="14" r="13" fill="#1FB4DC" stroke="${L}" stroke-width="6"/></g>`;
  const cam = (f, k, c) => `<g transform="translate(793 217) rotate(-10)">${f}<path d="M-14-4Q0-14 14-4" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/></g>`;
  const YUVARLAK = cam('<circle cx="-46" r="34" fill="#fff" fill-opacity=".22" stroke="#E79A00" stroke-width="9"/><circle cx="46" r="34" fill="#fff" fill-opacity=".22" stroke="#E79A00" stroke-width="9"/>', 9, '#E79A00');
  const yil = (x) => `<path transform="translate(${x} 0) scale(1.18)" d="M0-40L11-14 39-12 17 6 25 33 0 18-25 33-17 6-39-12-11-14Z" fill="#FF8FB8" fill-opacity=".45" stroke="#D83B7D" stroke-width="7" stroke-linejoin="round"/>`;
  const YILDIZ = cam(yil(-47) + yil(47), 9, '#D83B7D');
  const YELEK = `<path d="M646 226Q637 262 651 300Q662 326 684 341Q706 358 746 366L740 322Q700 268 646 226ZM890 216Q899 256 885 296Q874 324 852 339Q830 356 794 364L796 322Q838 262 890 216Z" fill="#FF7A2E" stroke="${L}" stroke-width="5" stroke-linejoin="round"/><path d="M650 284Q690 312 726 360M888 276Q846 306 814 358" fill="none" stroke="#FFE27A" stroke-width="11"/><path d="M740 342H797" stroke="${L}" stroke-width="9"/><rect x="754" y="329" width="30" height="25" rx="6" fill="#FFC61A" stroke="${L}" stroke-width="5"/>`;
  // [ad, etiket, küçük resim, parça(lar)]
  const SAPKA = { yok: ['Şapkasız'], sari: ['Yağmur şapkası', 'nesne/sapka-sari', ['sapka', N + 'sapka-sari', 616, -56, 268, 212, 750, 110, 'rotate(-8 750 60)']], kaptan: ['Kaptan şapkası', 'nesne/sapka-kaptan', ['sapka', N + 'sapka-kaptan', 624, -28, 226, 139, 740, 90, 'rotate(-9 740 50)']], bere: ['Kırmızı bere', 'nesne/sapka-bere', ['sapka', N + 'sapka-bere', 642, -52, 194, 191, 740, 90, 'rotate(-8 740 50)']], kep: ['Bilgin kepi', KEP, ['sapka', KEP]], tac: ['Deniz tacı', TAC, ['sapka', TAC]] };
  const GOZLUK = { yok: ['Gözlüksüz'], maske: ['Dalış maskesi', 'kasif/maske-sari'], snorkel: ['Şnorkel', 'nesne/deniz-gozlugu'], yuvarlak: ['Yuvarlak gözlük', YUVARLAK, ['gozluk', YUVARLAK]], yildiz: ['Yıldız gözlük', YILDIZ, ['gozluk', YILDIZ]] };
  const AYAK = { sari: 'Sarı çizme', kirmizi: 'Kırmızı çizme', mavi: 'Mavi çizme', yesil: 'Yeşil çizme', mor: 'Mor çizme' };
  const AKSESUAR = { papyon: ['Papyon', 'kasif/papyon', ['papyon', KY + 'papyon', 744, 296, 112, 58, 800, 325, 'rotate(-8 800 325)']], canta: ['Keşif çantası', 'kasif/canta', ['canta', KY + 'canta', 642, 282, 118, 90, 700, 325]], buyutec: ['Büyüteç', 'kasif/buyutec', ['buyutec', KY + 'buyutec', 902, 156, 104, 114, 902, 280]], yelek: ['Can yeleği', YELEK, ['yelek', YELEK]] };
  const ESKI = { '🎩': 'kaptan', '🧢': 'bere', '🎓': 'kep', '👑': 'tac' };

  function profil() {
    const p = SuKasifleriProgress.getProfile(), y = Object.assign({}, p);
    if (!SAPKA[y.sapka]) y.sapka = ESKI[p.hat] || 'yok'; if (!GOZLUK[y.gozluk]) y.gozluk = 'maske'; if (!AYAK[y.ayak]) y.ayak = 'sari';
    y.aksesuar = Array.isArray(p.aksesuar) ? p.aksesuar.filter((a) => AKSESUAR[a]) : p.hat === '🦺' ? ['yelek'] : [];
    return y;
  }
  function parcalar(y) {
    const r = (RENK.find((k) => k[0].toLowerCase() === String(y.color).toLowerCase()) || RENK[0])[1], bot = KY + 'cizme-' + y.ayak, sapkali = y.sapka !== 'yok', l = [['golge'],
      ['bacak-sol', bot, 704, 360, 105, 142, 796, 364, 'translate(1536 -8) scale(-1 1) rotate(-30 796 364)', 742, 356], ['bacak-sag', bot, 704, 360, 105, 142, 796, 364, 'translate(0 -8) rotate(-30 796 364)', 796, 356],
      ['kol-sag', 'damla-kol-sag', 894, 257, 89, 85, 899, 270], ['govde', KY + 'kasif-govde-' + r, 638, 14, 260, 355, 768, 366]];
    const a = (ad) => y.aksesuar.includes(ad) && l.push(AKSESUAR[ad][2]);
    a('yelek'); a('canta');
    if (y.gozluk === 'maske') l.push(['maske', KY + 'maske-sari', 652, sapkali ? 124 : 31, 249, 165, 768, 200]);
    if (y.gozluk === 'snorkel') l.push(['maske', N + 'deniz-gozlugu', 660, sapkali ? 118 : 40, 290, 205, 768, 200, `rotate(-9 780 ${sapkali ? 200 : 130})`]);
    l.push(['yuz']); if (GOZLUK[y.gozluk][2]) l.push(GOZLUK[y.gozluk][2]); if (sapkali) l.push(SAPKA[y.sapka][2]);
    a('papyon'); l.push(['kol-sol', 'damla-kol-sol', 579, 122, 85, 135, 657, 247]); a('buyutec'); return l;
  }
  function ciz(el, y) {
    y = y || profil(); const D = SuKar.KISILER.damla;
    SuKar.KISILER.kasif = { ad: y.name || 'Kâşifim', vb: [556, -84, 460, 596], ses: { pitch: 1.3, rate: 1.05 }, golge: D.golge, yuz: Object.assign({}, D.yuz, { aci: -10 }), parcalar: parcalar(y) };
    el.dataset.kar = 'kasif'; el.querySelector('.kar__svg')?.remove(); SuKar.kurTek(el);
  }
  return { RENK, SAPKA, GOZLUK, AYAK, AKSESUAR, profil, ciz };
})();
