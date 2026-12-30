// ============================================
// ÇIZGİ FİLMLER — perdeye resimlerden kurulan kısa filmler
// sahne: { r: arka resim, k: [x, y, genişlik] → [x, y, genişlik] kamera (1672 × 941 birim; kare resimlerde 900 × 900),
//          o: [[resim, x%, y%, genişlik%, hareket]], m: anlatım }
// ============================================
window.SuFilmler = (function () {
  const D = 'karakter/damla-', N = 'nesne/', K = 'karakter/', M = 'mekan/', H = 'hikaye/';
  const s = (r, k, o, m) => ({ r, k, o, m });
  return {
    'film-dongu': [
      s(M + 'ana-sayfa', [[300, 60, 1100], [420, 100, 900]], [[D + 'mutlu', 14, 34, 24, 'zip'], [N + 'balik-a1', 62, 76, 10, 'yuz']], 'Merhaba! Damla denizde yüzüyor. Güneş onu usulca ısıtıyor.'),
      s(H + '1-1', [[0, 250, 900], [0, 60, 900]], [[D + 'heyecan', 38, 26, 24, 'yuksel']], 'Isınan su minicik buhara dönüşür, göğe yükselir. Buna buharlaşma diyoruz.'),
      s(H + '1-2', [[0, 60, 900], [90, 120, 720]], [[D + 'sasir', 41, 22, 19, 'sal']], 'Yukarısı serin! Buhar damlacıklara döner, damlacıklar birleşip bulut olur.'),
      s(H + '1-3', [[0, 40, 900], [0, 330, 900]], [[D + 'zipla', 38, 8, 25, 'dus']], 'Bulut ağırlaşınca… hop! Yağmur başlar.'),
      s(M + 'kesif-koyu', [[560, 30, 1100], [420, 120, 1160]], [[D + 'isaret', 12, 38, 24, 'sal']], 'Yağmur dereleri, şelaleleri doldurur. Bir kısmı da toprağın altına süzülür.'),
      s(M + 'ana-sayfa', [[500, 60, 900], [0, 0, 1672]], [[D + 'mutlu', 40, 40, 22, 'zip']], 'Dereler denize kavuşur ve yolculuk yeniden başlar. Su hiç durmaz!')
    ],
    'film-tasarruf': [
      s(H + '2-1', [[0, 200, 900], [0, 330, 700]], [], 'Dinle bak. Tık… tık… tık… Bu ses nereden geliyor?'),
      s(H + '2-5', [[150, 0, 750], [0, 300, 900]], [[D + 'sasir', 6, 42, 24, 'sal']], 'Musluk damlıyor! Damlalar küçük ama bir gecede koca bir kova dolabilir.'),
      s(H + '2-7', [[0, 180, 900], [80, 260, 760]], [], 'Musluk bozulduysa hemen bir büyüğüne haber ver. Küçük bir conta işi çözer.'),
      s(H + '1-7', [[0, 60, 900], [250, 60, 640]], [], 'Dişlerini fırçalarken musluğu kapat. Bir bardak su ağzını çalkalamaya yeter.'),
      s(H + '2-8', [[0, 150, 900], [0, 330, 900]], [[D + 'zipla', 63, 8, 22, 'zip']], 'Biriken temiz suyla çiçekleri sulayabilirsin.'),
      s(M + 'laboratuvar', [[380, 100, 1200], [200, 0, 1440]], [[K + 'toska-heyecan', 52, 40, 36, 'sal'], [D + 'heyecan', 20, 38, 24, 'zip']], 'Bugün hangi musluğu kontrol edeceksin, su kahramanı?')
    ],
    'film-deniz': [
      s(M + 'derinlik', [[0, 0, 1300], [200, 60, 1200]], [[N + 'balik-e1', 20, 30, 9, 'gec'], [N + 'balik-e3', 32, 42, 9, 'gec'], [K + 'mavi-mutlu', 52, 34, 34, 'yuz']], 'Suyun altına hoş geldin. Burada herkes komşu!'),
      s(M + 'derinlik', [[1000, 0, 660], [860, 30, 780]], [[N + 'deniz-anasi1', 26, 10, 24, 'yuksel'], [N + 'deniz-anasi2', 58, 30, 14, 'sal']], 'Denizanasının kemiği yoktur. Şemsiye gibi açılıp kapanarak yüzer.'),
      s(M + 'derinlik', [[0, 420, 900], [260, 420, 900]], [[K + 'pofi-heyecan', 48, 20, 40, 'zip']], 'Ahtapotun tam sekiz kolu, üç de kalbi vardır. Pofi hepsiyle sarılır!'),
      s(M + 'ana-sayfa', [[760, 380, 900], [500, 340, 980]], [[K + 'mavi-mutlu', 26, 26, 42, 'yuz']], 'Balina balık değildir. Nefes almak için yüzeye çıkar, suyu püskürtür.'),
      s(H + '3-7', [[0, 60, 900], [0, 300, 900]], [[N + 'balik-a4', 14, 26, 16, 'gec'], [N + 'balik-a5', 30, 48, 15, 'gec'], [N + 'balik-a1', 8, 56, 13, 'gec']], 'Balıklar çoğu zaman sürüyle gezer. Birlikte olunca daha güvendeler.'),
      s(M + 'derinlik', [[300, 200, 1100], [0, 0, 1672]], [[K + 'mavi-mutlu', 10, 34, 30, 'yuz'], [K + 'pofi-mutlu', 60, 40, 26, 'sal'], [D + 'heyecan', 43, 46, 15, 'zip']], 'Temiz bir deniz, hepsinin evi. Evlerini birlikte koruyalım!')
    ],
    'film-macera': [
      s(M + 'kesif-koyu', [[0, 300, 1000], [100, 120, 1300]], [[D + 'mutlu', 18, 34, 28, 'zip']], 'Günaydın! Damla şapkasını taktı, şnorkelini hazırladı. Bugün büyük gün!'),
      s(H + '1-5', [[0, 200, 900], [150, 300, 700]], [[D + 'heyecan', 28, 32, 20, 'sal']], 'Dereye bir yaprak sandal bıraktı. Dere onu şarkı söyleyerek taşıdı.'),
      s(M + 'laboratuvar', [[600, 100, 1070], [300, 60, 1300]], [[K + 'toska-isaret', 46, 38, 38, 'sal'], [D + 'sasir', 18, 40, 22, 'zip']], 'Yolda Toska’ya uğradı. “Yavaş bak,” dedi Toska, “o zaman daha çok görürsün.”'),
      s(M + 'atolye', [[300, 60, 1300], [700, 100, 960]], [[K + 'pofi-boya', 44, 24, 40, 'zip'], [D + 'mutlu', 14, 42, 22, 'sal']], 'Pofi onun resmini yaptı. Biraz boya da Damla’nın burnuna bulaştı!'),
      s(M + 'kutuphane', [[860, 60, 810], [400, 60, 1200]], [[K + 'mavi-oku', 46, 34, 38, 'sal'], [D + 'comel', 18, 50, 20, 'sal']], 'Akşam olunca Mavi bir masal okudu.'),
      s(M + 'sinema', [[0, 0, 1672], [600, 300, 1060]], [[D + 'uyku', 42, 46, 20, 'sal']], 'Damla gökyüzüne baktı. “Yarın da gezelim mi?” Sonra… mışıl mışıl uyudu.')
    ],
    'film-doga': [
      s(M + 'sinema', [[0, 300, 1000], [300, 380, 980]], [[K + 'citir-bak', 48, 26, 32, 'sal']], 'Kıyıdan bildiriyorum! Ben Çıtır. Deniz bugün biraz üzgün gibi.'),
      s(H + '3-5', [[0, 120, 900], [120, 300, 760]], [[N + 'balik-a3', 66, 14, 12, 'gec']], 'Mercanların arasına çöpler sıkışmış. Balıklar yollarını bulamıyor.'),
      s(H + '3-6', [[0, 200, 900], [0, 330, 900]], [[K + 'pofi-heyecan', 6, 14, 42, 'zip']], 'Pofi, Damla ve Mavi kolları sıvadı. Şişe bir yana, poşet bir yana!'),
      s(H + '3-7', [[0, 300, 900], [0, 100, 900]], [[K + 'mavi-mutlu', 48, 32, 36, 'yuz'], [D + 'zipla', 16, 40, 22, 'zip']], 'Oldu! Su yeniden pırıl pırıl akıyor.'),
      s(M + 'laboratuvar', [[0, 0, 1000], [200, 60, 1200]], [[K + 'toska-mutlu', 46, 40, 38, 'sal']], 'Kâğıt, plastik ve cam ayrı kutulara. Toplanan malzeme yeniden işe yarar.'),
      s(M + 'ana-sayfa', [[200, 0, 1100], [0, 0, 1672]], [[K + 'citir-mutlu', 40, 26, 28, 'zip']], 'Kıyıdan ayrılırken çöpünü yanına al. Deniz sana teşekkür eder!')
    ]
  };
})();
