// Mini sorular: yanlışta üzülmek yok, karakter merak uyandıran bir ipucu verir
window.SuSoru = {
  kur(kap, sorular, o) {
    o = o || {}; let i = 0, ilk = 0, denendi = false; const kar = () => o.karakter && document.querySelector(o.karakter);
    const ciz = () => {
      const s = sorular[i]; denendi = false;
      kap.innerHTML = `<p class="soru__sira">Soru ${i + 1} / ${sorular.length}</p><p class="soru__metin" tabindex="-1">${s.s}</p><div class="soru__secenek">${s.c.map((x, n) => `<button type="button" class="soru__dugme" data-n="${n}" data-sessiz>${x}</button>`).join('')}</div><p class="soru__yanit" role="status"></p>`;
    };
    kap.classList.add('soru'); ciz();
    kap.onclick = (e) => {
      const b = e.target.closest('.soru__dugme'), ileri = e.target.closest('[data-ileri]'), bastan = e.target.closest('[data-bastan]'), y = kap.querySelector('.soru__yanit');
      if (bastan) { i = 0; ilk = 0; ciz(); return; }
      if (ileri) {
        if (++i < sorular.length) { ciz(); kap.querySelector('.soru__metin').focus(); return; }
        kap.innerHTML = `<p class="soru__metin" tabindex="-1">${ilk === sorular.length ? 'Hepsini ilk seferde buldun!' : `Hepsini buldun! ${ilk} tanesini ilk seferde bildin.`}</p><p>${o.son || 'Merak ettikçe öğreniyoruz.'}</p><button type="button" class="btn btn--acik" data-bastan>Yeniden dene</button>`;
        kap.querySelector('.soru__metin').focus(); window.SuSes?.efekt('basari'); window.SuAnim?.kutla(40); if (kar()) SuKar.durum(kar(), 'kutla'); o.bitti?.(ilk); return;
      }
      if (!b || b.disabled) return; const s = sorular[i];
      if (+b.dataset.n === s.d) {
        if (!denendi) ilk++; b.classList.add('dogru'); kap.querySelectorAll('.soru__dugme').forEach((x) => { x.disabled = true; }); window.SuSes?.efekt('dogru'); const r = b.getBoundingClientRect(); window.SuAnim?.sicrat(r.left + r.width / 2, r.top + 20, '#FFC61A', 14);
        y.innerHTML = `<b>Evet!</b> ${s.a} <button type="button" class="btn" data-ileri>${i + 1 < sorular.length ? 'Sıradaki soru' : 'Bitir'}</button>`; if (kar()) SuKar.durum(kar(), 'sevin'); y.querySelector('button').focus();
      } else { denendi = true; b.disabled = true; b.classList.add('degil'); window.SuSes?.efekt('merak'); y.innerHTML = `<b>Hımm…</b> ${s.i}`; if (kar()) SuKar.durum(kar(), 'dusun'); }
    };
  }
};
