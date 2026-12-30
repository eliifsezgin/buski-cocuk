// Damla'nın Keşif Koyu: doğa nesneleri, suyun izi ve günün görevleri
document.addEventListener('DOMContentLoaded', () => {
  const $ = (i) => document.getElementById(i), damla = $('koy-damla'), P = SuKasifleriProgress, az = () => SuAnim.kapali();
  const NESNE = {
    gunes: ['Güneş', 'Güneş gölün üstünü ısıtır. Isınan suyun bir kısmı göremediğimiz kadar küçük parçalara ayrılıp havaya karışır. Buna buharlaşma denir. Islak saçın kuruması da böyle olur.', 'Yağmurdan sonra su birikintileri nereye gider sence?', 26, 8, 620],
    bulut: ['Bulut', 'Bulut pamuktan değil, milyonlarca minik su damlasından oluşur. Damlalar o kadar hafiftir ki havada asılı kalır. Birleşip ağırlaştıklarında yağmur başlar.', 'Bulutlar neden bazen gri görünür?', 45, 7, 520],
    selale: ['Şelale', 'Nehir yüksek bir kayaya gelince aşağı atlar, işte şelale budur. Su, en yüksekten en alçağa gitmek ister ve sonunda göle ya da denize ulaşır.', 'Şelalenin dibi neden bembeyaz köpük olur?', 88, 30, 270],
    yusufcuk: ['Yusufçuk', 'Yusufçuk yumurtalarını suya bırakır, yavruları suyun içinde büyür. Bir gölde yusufçuk görürsen sevin: suyu temiz demektir.', 'Yusufçuk neden suya yakın uçmayı sever?', 9, 28, 420],
    nilufer: ['Nilüfer', 'Nilüferin yaprağı suda yüzer ama uzun sapı gölün dibindeki çamura bağlıdır. Yaprakları gölge yapar, balıklar serin kalır.', 'Nilüfer yaprağının üstüne su damlarsa ne olur?', 70, 93, 520],
    agac: ['Ağaç', 'Ağaç kökleriyle topraktan su içer, yapraklarından havaya geri verir. Buna terleme denir. Kökler toprağı da tutar, böylece dere bulanmaz.', 'Ormanın içi neden daha serindir?', 99, 8, 380]
  };
  let secili = 'gunes';
  document.querySelectorAll('[data-nesne]').forEach((n) => {
    const id = n.dataset.nesne; if (P.liste('nesneler').includes(id)) n.classList.add('bulundu');
    n.addEventListener('click', () => {
      secili = id; const [ad, metin, soru, x, y, z] = NESNE[id]; $('pano-nesne-b').textContent = ad; $('nesne-metin').textContent = metin; $('nesne-soru').textContent = soru; $('nesne-resim').style.cssText = `--r:url(../assets/mekan/kesif-koyu.webp);--kx:${x}%;--ky:${y}%;--kz:${z}%`;
      if (id === 'bulut') yagdir(); if (id === 'yusufcuk') SuSes.efekt('kus');
      n.classList.add('bulundu'); const s = P.isle('nesneler', id); if (s.yeni) P.addPoints(2); if (s.liste.length === Object.keys(NESNE).length) setTimeout(() => P.unlockBadge('su-dedektifi'), 900);
    });
  });
  $('nesne-oku').addEventListener('click', () => SuSes.oku($('nesne-metin').textContent + ' ' + $('nesne-soru').textContent, 'damla'));
  $('pano-nesne').addEventListener('close', () => { SuSes.sus(); SuKar.durum(damla, 'sevin'); });

  /* Bulut: yağmur çiseler */
  const dunya = document.querySelector('.sahne__dunya');
  function yagdir() {
    if (az()) return; for (let i = 0; i < 34; i++) { const d = document.createElement('i'); d.className = 'yagmur'; d.style.left = 38 + Math.random() * 16 + '%'; d.style.top = '14%'; dunya.appendChild(d); const u = 260 + Math.random() * 120; d.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: .9, offset: .15 }, { transform: `translateY(${u / 941 * dunya.offsetHeight}px)`, opacity: .8 }], { duration: 760, delay: i * 55, easing: 'ease-in', fill: 'backwards' }).onfinish = () => d.remove(); }
  }

  /* Suyun izi: Damla gölden buluta, yağmurla şelaleye, yeniden göle */
  const IZ = [[[960, 640], [520, 300], 'Güneş suyu ısıttı, buhar olup yükseliyorum!'], [[520, 300], [765, 95], 'Burası serin. Bulutun içinde arkadaşlarımla buluştum.'], [[765, 95], [1010, 330], 'Ağırlaştık, yağmur olup iniyoruz!'], [[1330, 100], [1330, 430], 'Şelaleden atlıyorum, hoop!'], [[1330, 430], [960, 640], 'İşte yine göldeyim. Yolculuk baştan başlıyor.']];
  const gez = $('gezgin'), adim = [...document.querySelectorAll('#iz-adimlar li')], dugme = $('iz-basla'); let akis = 0;
  dugme.addEventListener('click', async () => {
    const no = ++akis; dugme.disabled = true; document.querySelector('.sahne').scrollIntoView({ block: 'start' }); await bekle(700); gez.hidden = false;
    const kaydir = document.querySelector('.sahne__kaydir');
    for (let i = 0; i < IZ.length && no === akis; i++) {
      const [a, b, m] = IZ[i], yuzde = ([x, y]) => ({ left: x / 16.72 + '%', top: y / 9.41 + '%' }); adim.forEach((e, k) => e.classList.toggle('simdi', k === Math.min(i, 3)));
      SuKar.soyle(damla, m, { sesli: true, kal: 3000 }); if (i === 2) yagdir(); if (i > 2) SuSes.efekt('sicrama');
      kaydir.scrollTo({ left: dunya.offsetWidth * b[0] / 1672 - kaydir.clientWidth / 2, behavior: az() ? 'auto' : 'smooth' });
      Object.assign(gez.style, yuzde(b)); if (!az()) gez.animate([{ ...yuzde(a), scale: i ? 1 : .4 }, { ...yuzde(b), scale: 1 }], { duration: 2300, easing: 'ease-in-out' }); await bekle(3300);
    }
    if (no === akis) { gez.hidden = true; dugme.disabled = false; dugme.textContent = 'Yeniden izle'; adim.forEach((e) => e.classList.remove('simdi')); if (P.isle('izler', 'dongu').yeni) P.addPoints(5); document.querySelector('.iz').scrollIntoView({ block: 'center' }); }
  });
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Günün üç görevi: tarihe göre herkese aynı üçlü */
  const K = 'assets/karakter/', GOREV = [['musluk', 'Musluk bekçisi', 'Dişini fırçalarken musluğu kapalı tut.', 'damla-comel'], ['bulut', 'Bulut avcısı', 'Gökyüzüne bak, bir bulutu bir şeye benzet.', 'damla-isaret'], ['bardak', 'Son yudum', 'Bardağına içebileceğin kadar su koy, sonunu dökme.', 'damla-mutlu'], ['bitki', 'Bitki dostu', 'Bir bitkinin toprağına dokun: kuruysa sula.', 'toska-isaret'], ['ses', 'Su dedektifi', 'Evdeki muslukları dinle, damlayan var mı?', 'damla-sasir'], ['resim', 'Göl ressamı', 'Bir şelale ya da göl resmi çiz.', 'pofi-boya'], ['kus', 'Kuş kulağı', 'Bir dakika sessiz dur, kaç farklı ses duyuyorsun?', 'citir-bak'], ['dus', 'Hızlı duş', 'Bugün duşunu iki şarkıdan kısa tut.', 'damla-heyecan'], ['hikaye', 'Hikâye saati', 'Mavi’nin kütüphanesinden bir kitap oku.', 'mavi-oku'], ['cop', 'Kıyı bekçisi', 'Yerde gördüğün bir çöpü büyüğünle birlikte çöpe at.', 'toska-yuru'], ['anlat', 'Küçük öğretmen', 'Suyun yolculuğunu birine anlat.', 'mavi-mutlu'], ['yagmur', 'Yağmur kabı', 'Bir kabı dışarı koy, ne kadar yağmur toplayacağını tahmin et.', 'damla-uyku']];
  const g = new Date(), gun = `${g.getFullYear()}-${g.getMonth() + 1}-${g.getDate()}`, sayi = Math.floor(new Date(g.getFullYear(), g.getMonth(), g.getDate()).getTime() / 864e5), bugun = [0, 1, 2].map((i) => GOREV[(sayi * 3 + i) % GOREV.length]);
  function gorevCiz() {
    const y = P.liste('gorev-' + gun);
    document.querySelectorAll('[data-gorev-liste]').forEach((l) => { l.innerHTML = bugun.map(([id, ad, m, r]) => { const t = y.includes(id); return `<div class="gorev${t ? ' tamam' : ''}"><img src="${K + r}.webp" alt=""><p><b>${ad}</b>${m}</p><button class="btn" type="button" data-gorev="${id}"${t ? ' disabled' : ''}>${t ? 'Tamam ✓' : 'Yaptım!'}</button></div>`; }).join(''); });
  }
  gorevCiz();
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gorev]'); if (!b) return; const s = P.isle('gorev-' + gun, b.dataset.gorev); if (!s.yeni) return;
    P.addPoints(5); SuSes.efekt('basari'); SuAnim.yazi(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, '+5'); SuKar.durum(damla, 'sevin'); gorevCiz(); if (s.liste.length === 3) { SuAnim.kutla(); P.unlockBadge('doga-koruyucusu'); }
  });
});
