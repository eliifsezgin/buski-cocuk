// ============================================
// HİKAYE KÖŞESİ — kapağı açılan, sayfası çevrilen kitap
//
// Konum: 0 = kapalı kitap, 1…n = hikaye sayfaları, n+1 = "Son".
// Her açılımda resim solda, yazı sağdadır. Yaprağın önünde o anki yazı,
// arkasında bir sonraki resim bulunur; gerçek kitaptaki gibi.
// Dar ekranda resim ve yazı tek sayfada alt alta gelir.
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  const kitaplar = Array.isArray(window.HIKAYE_KITAPLAR) ? window.HIKAYE_KITAPLAR : [];
  const raf = document.getElementById('bookshelf');
  if (!raf || !kitaplar.length) return;

  const okuyucu = document.getElementById('book-viewer');
  const kitapEl = document.getElementById('book');
  const baslikEl = document.getElementById('book-viewer-title');
  const kapatBtn = document.getElementById('book-close');
  const geriBtn = document.getElementById('book-prev');
  const ileriBtn = document.getElementById('book-next');
  const durumEl = document.getElementById('book-progress');

  const dar = window.matchMedia('(max-width: 820px)');
  const sakin = { get matches() { return document.documentElement.classList.contains('az-hareket'); } };
  const mavi = document.getElementById('okuyan-mavi'), dinleBtn = document.getElementById('dinle'), tamBtn = document.getElementById('tam-ekran');
  let dinliyor = false, ayracli = 0; // ayracli: açılışta ayracın durduğu sayfa

  let kitap = null;
  let kapakBtn = null;
  let konum = 0;
  let donuyor = false;
  let oturum = 0; // kitap kapanınca bekleyen işleri geçersiz kılar

  const kacis = (s) => {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  };
  const son = () => kitap.sayfalar.length + 1;

  /* ---------- Sayfa yüzleri ---------- */

  const kapakYuzu = () => kapakBtn.querySelector('.kitap-kapak').outerHTML;
  const AYRAC = '<svg class="yildiz-ayrac" viewBox="0 0 44 92" role="img" aria-label="Yıldız ayraç"><path d="M5 0H39V90L22 76 5 90Z" stroke="#0B1D4D" stroke-width="3"/><path d="M22 32L26.500 42 37 43 29 50 31.500 61 22 55 12.500 61 15 50 7 43 17.500 42Z" fill="#FFC61A" stroke="#0B1D4D" stroke-width="2.500" stroke-linejoin="round"/></svg>';

  const resimYuzu = (i) => {
    const icerik = i === son() ? kapakBtn.querySelector('.kitap-kapak').innerHTML : kitap.sayfalar[i - 1].sahne;
    return `<div class="sayfa sayfa--resim${i === son() ? ' sayfa--arka' : ''}" aria-hidden="true">${icerik || ''}</div>`;
  };

  const TEKNE = '<img src="assets/nesne/tekne.webp" alt="">';

  const yaziYuzu = (i) => {
    if (i === son()) {
      return `<div class="sayfa sayfa--yazi sayfa--son"><strong>Son</strong>
        <p>“${kacis(kitap.baslik)}” burada bitti.</p>
        ${kitap.sorular.length ? '<button class="btn" type="button" data-is="sorular">Mini sorular</button>' : ''}
        <button class="btn btn--acik" type="button" data-is="bastan">Baştan oku</button>
        <button class="btn btn--acik" type="button" data-is="kapat">Başka kitap seç</button></div>`;
    }
    const n = kitap.sayfalar.length;
    const paragraflar = (kitap.sayfalar[i - 1].metin || '').split(/\r?\n\s*\r?\n/)
      .map((p) => `<p>${kacis(p).replace(/\r?\n/g, '<br>')}</p>`).join('');
    const yol = n > 1 ? (i - 1) / (n - 1) : 1;
    return `<div class="sayfa sayfa--yazi">${i === ayracli ? AYRAC : ''}
      <div class="sayfa__metin"><div>${paragraflar}</div></div>
      <div class="sayfa__deniz" style="--yol:${yol.toFixed(3)}" aria-hidden="true">
        <span class="sayfa__tekne">${TEKNE}</span>
        <svg viewBox="0 0 480 56" preserveAspectRatio="none"><path d="M0 14Q30 2 60 14T120 14T180 14T240 14T300 14T360 14T420 14T480 14V56H0Z" fill="#1FB4DC"/><path d="M0 28Q40 16 80 28T160 28T240 28T320 28T400 28T480 28V56H0Z" fill="#0F6E93"/></svg>
        <span class="sayfa__no">${i}</span>
      </div></div>`;
  };

  const sol = (i) => (i === 0 ? '' : resimYuzu(i));
  const sag = (i) => (i === 0 ? kapakYuzu() : yaziYuzu(i));
  const tek = (i) => `<div class="tek">${sol(i)}${sag(i)}</div>`;

  /* ---------- Çizim ---------- */

  function durumuYaz() {
    const n = kitap.sayfalar.length;
    kitapEl.classList.toggle('is-kapali', konum === 0);
    geriBtn.disabled = konum <= 1;
    ileriBtn.disabled = konum === son();
    if (kitap && konum > 0) SuKasifleriProgress.ayrac(kitap.id, konum === son() ? 0 : konum);
    durumEl.textContent = konum === 0 ? 'Kapak' : konum === son() ? 'Hikâye bitti' : `Sayfa ${konum} / ${n}`;
  }

  function ciz() {
    kitapEl.innerHTML = dar.matches
      ? `<div class="yarim yarim--sag">${tek(konum)}</div>`
      : `<div class="yarim yarim--sol">${sol(konum)}</div><div class="yarim yarim--sag">${sag(konum)}</div>`;
    durumuYaz();
  }

  // Yaprağı döndürür. Animasyon herhangi bir nedenle bitmezse süre dolunca
  // devam eder; böylece düğmeler kilitlenmez.
  function dondur(yaprak, ileri) {
    const uc = dar.matches ? -115 : -180;
    const kareler = [
      { transform: 'rotateY(0deg)' },
      { transform: `rotateY(${uc}deg)` },
    ];
    // Saydamlık 3B yüzleri düzleştirir; yalnız tek yüzlü telefon yaprağında kullan
    if (dar.matches) { kareler[0].opacity = 1; kareler[1].opacity = 0; }
    const ayar = { duration: 850, easing: 'cubic-bezier(0.45, 0.05, 0.3, 1)', direction: ileri ? 'normal' : 'reverse', fill: 'both' };
    const donus = yaprak.animate(kareler, ayar);
    yaprak.querySelectorAll('.yaprak__yuz').forEach((y) => {
      y.animate([{ opacity: 0 }, { opacity: 0.32 }, { opacity: 0 }], { ...ayar, pseudoElement: '::after' });
    });
    return Promise.race([donus.finished.catch(() => {}), new Promise((r) => setTimeout(r, 1200))]);
  }

  async function git(hedef) {
    if (!kitap || donuyor || hedef === konum || hedef < 0 || hedef > son()) return;
    const ileri = hedef > konum;
    const bu = oturum;
    if (!dinliyor) SuSes.sus();
    SuSes.efekt('sayfa'); if (ayracli && hedef !== ayracli) ayracli = 0;

    if (!sakin.matches) {
      donuyor = true;
      const [once, sonra] = ileri ? [konum, hedef] : [hedef, konum];
      const sagEl = kitapEl.querySelector('.yarim--sag');
      const solEl = kitapEl.querySelector('.yarim--sol');
      const yaprak = document.createElement('div');
      yaprak.className = 'yaprak';
      if (dar.matches) {
        yaprak.innerHTML = `<div class="yaprak__yuz yaprak__yuz--on">${tek(once)}</div><div class="yaprak__yuz yaprak__yuz--arka"></div>`;
        if (ileri) sagEl.innerHTML = tek(sonra);
      } else {
        yaprak.innerHTML = `<div class="yaprak__yuz yaprak__yuz--on">${sag(once)}</div><div class="yaprak__yuz yaprak__yuz--arka">${sol(sonra)}</div>`;
        if (ileri) sagEl.innerHTML = sag(sonra);
        else solEl.innerHTML = sol(once);
      }
      kitapEl.append(yaprak);
      konum = hedef;
      durumuYaz();
      await dondur(yaprak, ileri);
      if (bu !== oturum) return;
      donuyor = false;
    }

    const odakKitapta = kitapEl.contains(document.activeElement);
    konum = hedef;
    ciz();
    if (odakKitapta || document.activeElement === document.body) baslikEl.focus({ preventScroll: true });
    if (ileri && konum > 1 && window.SuKasifleriProgress) {
      SuKasifleriProgress.unlockBadge('hikaye-sever', { silent: true });
    }
    if (konum === son()) { SuSes.efekt('basari'); SuKar.durum(mavi, 'sevin'); SuKar.soyle(mavi, 'Ne güzel okuduk!'); dinle(false); }
    else if (dinliyor) sayfayiOku();
  }

  /* ---------- Aç / kapat ---------- */

  function ac(btn) {
    const no = +btn.dataset.book, secilen = kitaplar[no];
    if (!secilen || !secilen.sayfalar.length || okuyucu.open) return;
    kitap = secilen;
    kapakBtn = btn;
    konum = 0;
    donuyor = false;
    const bu = ++oturum, kaldi = Math.min(SuKasifleriProgress.ayrac(kitap.id) || 0, kitap.sayfalar.length);
    ayracli = kaldi > 1 ? kaldi : 0;
    ['--sirt', '--kapak'].forEach((o) => okuyucu.style.setProperty(o, getComputedStyle(btn).getPropertyValue(o)));
    baslikEl.textContent = kitap.baslik;
    okuyucu.showModal();
    ciz();
    baslikEl.focus({ preventScroll: true });
    try { localStorage.setItem('su-kasifleri-son-kitap', kitap.id); } catch (e) { /* gizli pencere */ }
    // Kapak bir an görünsün, sonra kitap kaldığı yerden açılsın
    setTimeout(() => {
      if (bu !== oturum || konum !== 0) return;
      git(ayracli || 1); SuKar.ozel(mavi);
      SuKar.soyle(mavi, ayracli ? 'İşte ayracımız! Burada kalmıştık.' : 'Hazırsan başlıyoruz.');
    }, sakin.matches ? 0 : 650);
  }

  function kapat() {
    if (document.fullscreenElement) document.exitFullscreen();
    if (okuyucu.open) okuyucu.close();
  }
  okuyucu.addEventListener('close', () => {
    oturum++; donuyor = false; dinle(false); SuKar.sus(mavi);
    kitapEl.innerHTML = ''; kitap = null; rafiYaz();
    if (kapakBtn) kapakBtn.focus();
  });

  /* ---------- Mavi okusun ---------- */
  function dinle(acik) {
    dinliyor = acik; dinleBtn.setAttribute('aria-pressed', String(acik));
    if (!acik) { SuSes.sus(); SuKar.agizOynat(mavi, false); }
  }
  function sayfayiOku() {
    const bu = oturum, s = konum;
    SuSes.oku(kitap.sayfalar[s - 1].metin, 'mavi', {
      basladi: () => SuKar.agizOynat(mavi, true),
      bitti: (tamam) => { SuKar.agizOynat(mavi, false); if (tamam && dinliyor && bu === oturum && s === konum) setTimeout(() => { if (dinliyor && bu === oturum && s === konum) git(s + 1); }, 700); else if (!tamam && dinliyor && s === konum) dinle(false); }
    });
  }
  dinleBtn.addEventListener('click', () => {
    if (dinliyor) return dinle(false);
    if (!SuSes.turkceVarMi()) { SuKar.soyle(mavi, 'Bu cihazda Türkçe okuma sesi yok. Sayfaları sen oku, ben dinleyeyim.'); return; }
    if (!SuSes.acikMi()) SuSes.ayarla(true);
    dinle(true); if (konum === 0 || konum === son()) git(1); else sayfayiOku();
  });

  /* ---------- Tam ekran ---------- */
  if (!document.fullscreenEnabled) tamBtn.hidden = true;
  tamBtn.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); });
  document.addEventListener('fullscreenchange', () => tamBtn.setAttribute('aria-pressed', String(!!document.fullscreenElement)));

  /* ---------- Hikâye sonu mini soruları ---------- */
  function sorulariAc(kap) {
    const k = kitap; kap.innerHTML = '<div></div>';
    SuSoru.kur(kap.firstElementChild, k.sorular, { karakter: '#okuyan-mavi', son: 'Bu hikâyenin yıldızı artık senin.', bitti: () => {
      const { liste } = SuKasifleriProgress.isle('hikaye', k.id); if (liste.length >= 3) SuKasifleriProgress.unlockBadge('hikaye-ustasi'); rafiYaz();
      kap.insertAdjacentHTML('beforeend', '<button class="btn" type="button" data-is="kapat">Başka kitap seç</button>');
    } });
  }

  /* ---------- Raf: ayraç ve biten kitaplar ---------- */
  function rafiYaz() {
    const biten = SuKasifleriProgress.liste('hikaye');
    raf.querySelectorAll('.book-cover').forEach((b) => {
      const id = +b.dataset.id, s = SuKasifleriProgress.ayrac(id) || 0, e = b.querySelector('.serit');
      e.hidden = s < 2; e.textContent = s; b.querySelector('.book-cover__oku').textContent = s > 1 ? `Sayfa ${s}’den devam et`.replace(/(\d)’den/, (m, r) => r + ({ 3: '’ten', 4: '’ten', 5: '’ten', 6: '’dan', 9: '’dan' }[r] || '’den')) : biten.includes(id) ? 'Yeniden oku' : 'Kitabı aç';
    });
    document.getElementById('usta-yol').textContent = biten.length >= 3 ? 'Hikâye Ustası rozeti sende!' : `Üç hikâyenin mini sorularını bitir, Hikâye Ustası ol: ${biten.length} / 3`;
  }

  document.querySelectorAll('.book-cover, .sahne-kitap').forEach((btn) => btn.addEventListener('click', () => ac(btn)));
  kapatBtn.addEventListener('click', kapat);
  ileriBtn.addEventListener('click', () => git(konum + 1));
  geriBtn.addEventListener('click', () => git(konum - 1));

  kitapEl.addEventListener('click', (e) => {
    const is = e.target.closest('[data-is]')?.dataset.is;
    if (is === 'sorular') sorulariAc(e.target.closest('.sayfa'));
    if (is === 'bastan') git(1);
    if (is === 'kapat') kapat();
  });

  document.addEventListener('keydown', (e) => {
    if (!okuyucu.open) return;
    if (e.key === 'ArrowRight') git(konum + 1);
    if (e.key === 'ArrowLeft' && konum > 1) git(konum - 1);
  });

  // Parmakla kaydırarak çevirme
  let bas = null;
  kitapEl.addEventListener('touchstart', (e) => { bas = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  kitapEl.addEventListener('touchend', (e) => {
    if (!bas) return;
    const dx = e.changedTouches[0].clientX - bas[0];
    const dy = e.changedTouches[0].clientY - bas[1];
    bas = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0) git(konum + 1);
    else if (konum > 1) git(konum - 1);
  }, { passive: true });

  /* ---------- Kütüphanedeki nesneler ---------- */
  rafiYaz();
  const sahneEl = document.querySelector('.sahne'), oda = document.getElementById('mavi'), lamba = document.getElementById('lambalar');
  lamba.addEventListener('click', () => { const a = sahneEl.classList.toggle('isik-az'); lamba.setAttribute('aria-pressed', String(!a)); SuSes.efekt(a ? 'tik' : 'sihir'); if (a) SuKar.durum(oda, 'uyu'); else { SuKar.durum(oda, 'uyan'); SuKar.durum(oda, 'sevin'); } SuKar.soyle(oda, a ? 'Işıklar kısıldı… uykum geldi.' : 'Yıldızlar yeniden parlıyor!'); });
  document.getElementById('koltuk').addEventListener('click', () => {
    let id = 0; try { id = +localStorage.getItem('su-kasifleri-son-kitap'); } catch (e) { /* gizli pencere */ }
    const b = raf.querySelector(`.book-cover[data-id="${id}"]`); if (b && SuKasifleriProgress.ayrac(id) > 1) ac(b); else SuKar.soyle(oda, 'Bu koltuk seni bekliyor. Önce bir kitap seçelim.');
  });
  const DENIZ = ['Balıklar kitapları camdan okumayı sever.', 'Denizdeki su ile içtiğin su, aynı yolculuğun parçası.', 'Bu gece ay ışığı ta buraya kadar iniyor.']; let dn = 0;
  document.getElementById('pencere').addEventListener('click', () => { SuSes.efekt('balik'); SuKar.durum(oda, 'salla'); SuKar.soyle(oda, DENIZ[dn++ % DENIZ.length]); });

  dar.addEventListener('change', () => { if (kitap && !donuyor) ciz(); });
});
