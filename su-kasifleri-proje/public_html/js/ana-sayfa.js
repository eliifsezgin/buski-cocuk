// Ana sayfa: Damla karşılar, atlayıp suya dalar; kaydırdıkça derinleşiriz
document.addEventListener('DOMContentLoaded', () => {
  const damla = document.getElementById('ana-damla'), dugme = document.getElementById('yolculuk'), derin = document.getElementById('derinlik'), kok = document.documentElement;
  const az = () => kok.classList.contains('az-hareket');

  // “Yolculuğa başla” belirdiğinde Damla çömelir, atlar, düğmeyi gösterir (bir kez)
  setTimeout(() => { if (scrollY < 200) { SuKar.ozel(damla, { hedef: dugme }); setTimeout(() => SuKar.soyle(damla, 'Sence yağmur yere düşünce nereye gider?'), 950); } }, 1100);

  dugme.addEventListener('click', (e) => {
    e.preventDefault(); SuKar.sus(damla); SuKar.durum(damla, 'sevin'); SuSes.efekt('dalis');
    if (az()) { derin.scrollIntoView(); derin.focus?.(); return; }
    SuAnim.sicrat(e.clientX || innerWidth / 3, e.clientY || innerHeight / 2, '#1FB4DC', 26);
    // Suya dalış: damlayla birlikte aşağı süzül
    const bas = scrollY, son = derin.getBoundingClientRect().top + scrollY - 60, t0 = performance.now(), sure = 1500; let iptal = false;
    const dur = () => { iptal = true; }; ['wheel', 'touchstart', 'keydown'].forEach((o) => addEventListener(o, dur, { once: true, passive: true }));
    kok.style.scrollBehavior = 'auto';
    (function kare(t) { const u = Math.min(1, Math.max(0, (t - t0) / sure)), k = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; scrollTo(0, bas + (son - bas) * k); if (u < 1 && !iptal) requestAnimationFrame(kare); else { kok.style.scrollBehavior = ''; history.replaceState(null, '', '#derinlik'); } })(t0);
  });

  // Yelkenliye dokununca sallanır ve su sıçratır
  document.getElementById('tekne-dugme').addEventListener('click', (e) => {
    SuSes.efekt('sicrama'); const r = e.currentTarget.getBoundingClientRect(); SuAnim.sicrat(r.left + r.width / 2, r.bottom, '#5FD0EA', 24);
    if (!az()) document.querySelector('.n-tekne')?.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(0)' }], { duration: 1500, easing: 'ease-in-out' });
  });

  // Derinlik ölçeği, ışık paralaksı ve yer sesi
  const olcek = document.querySelector('.dalis'); let altta = false, bekle = false;
  const guncelle = () => {
    bekle = false; const oran = Math.min(1, scrollY / Math.max(1, kok.scrollHeight - innerHeight)); kok.style.setProperty('--dal', oran.toFixed(3));
    olcek.classList.toggle('acik', scrollY > innerHeight * .5);
    const simdi = derin.getBoundingClientRect().top < innerHeight * .5; if (simdi !== altta) { altta = simdi; SuSes.yer(altta ? 'derin' : 'deniz'); }
  };
  addEventListener('scroll', () => { if (!bekle) { bekle = true; requestAnimationFrame(guncelle); } }, { passive: true }); guncelle();

  // Bugün öğrenelim
  const BILGI = ['Dünyadaki suyun sadece %1\'i içilebilir tatlı sudur!', 'Diş fırçalarken musluğu kapatırsan dakikada 6-8 litre su tasarruf edersin.', 'Bir damla su, barajdan musluğuna gelene kadar uzun bir yolculuk yapar.', 'Duş almak, küvet doldurmaktan çok daha az su harcar.', 'Yağmur suyunu saksılarını sulamak için biriktirebilirsin.', 'Bozuk bir musluk günde binlerce damla su israf edebilir.'];
  let i = 0; const yazi = document.querySelector('.fact-card__text'), toska = document.getElementById('dip-toska');
  document.querySelector('.fact-card__next').addEventListener('click', () => {
    i = (i + 1) % BILGI.length; yazi.textContent = BILGI[i]; if (!az()) yazi.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], 350);
    SuKar.ozel(toska); SuKar.soyle(toska, 'Biraz daha yakından bakalım mı?');
  });
});
