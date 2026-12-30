// ============================================
// SU TASARRUFU HESAPLAYICI
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calc-form');
  const submitBtn = document.getElementById('calc-submit');
  const resultEl = document.getElementById('calc-result');
  const restartBtn = document.getElementById('calc-restart');
  if (!form) return;

  // Her soru: seçilirse günlük litre tasarrufu ve gösterilmeyecek ipucu metni
  const QUESTIONS = {
    q1: {
      good: { liters: 15, tip: null },
      bad: { liters: 0, tip: 'Duş alırken sabunlanma sırasında musluğu kapatmayı dene. Günde 15 litreye kadar su korursun.' }
    },
    q2: {
      good: { liters: 8, tip: null },
      bad: { liters: 0, tip: 'Diş fırçalarken musluğu kapalı tutmak günde yaklaşık 8 litre su korur.' }
    },
    q3: {
      good: { liters: 20, tip: null },
      bad: { liters: 0, tip: 'Küvet yerine kısa bir duş almak, yaklaşık 20 litre daha az su harcamanı sağlar.' }
    },
    q4: {
      good: { liters: 20, tip: null },
      bad: { liters: 0, tip: 'Damlayan bir musluk gördüğünde büyüklerine haber ver. Haftada 140 litreye kadar suyun boşa akmasını önlersin.' }
    }
  };

  // Seçim davranışı
  form.querySelectorAll('.calc-question').forEach((q) => {
    const key = q.dataset.q;
    q.querySelectorAll('.calc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        q.querySelectorAll('.calc-option').forEach((b) => { b.classList.toggle('is-selected', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
        q.dataset.answer = btn.dataset.value;
        checkComplete();
      });
    });
  });

  function checkComplete() {
    const allAnswered = Array.from(form.querySelectorAll('.calc-question'))
      .every((q) => q.dataset.answer);
    submitBtn.disabled = !allAnswered;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let dailyLiters = 0;
    const tips = [];

    form.querySelectorAll('.calc-question').forEach((q) => {
      const key = q.dataset.q;
      const answer = q.dataset.answer; // 'good' veya 'bad'
      const info = QUESTIONS[key][answer];
      dailyLiters += info.liters;
      if (info.tip) tips.push(info.tip);
    });

    const yearlyLiters = dailyLiters * 365;
    const yearlyBuckets = Math.round(yearlyLiters / 5); // 5 litre = 1 kova

    showResult(yearlyLiters, yearlyBuckets, tips);

    if (window.SuKasifleriProgress) {
      SuKasifleriProgress.unlockBadge('su-hesapcisi');
    }
  });

  function showResult(liters, buckets, tips) {
    form.hidden = true;
    resultEl.hidden = false;

    [['calc-result-number', liters], ['calc-result-buckets', buckets]].forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (window.SuAnim) SuAnim.say(el, value);
      else el.textContent = value.toLocaleString('tr-TR');
    });

    const fillPct = Math.max(8, Math.min(100, Math.round((liters / 25000) * 100)));
    requestAnimationFrame(() => {
      document.getElementById('calc-drop-fill').setAttribute('height', 108 * fillPct / 100);
      document.getElementById('calc-drop-fill').setAttribute('y', 113 - (108 * fillPct / 100)); // damla y=5–113 arasında
    });

    const tipList = document.getElementById('calc-tip-list');
    if (tips.length) {
      tipList.hidden = false;
      tipList.innerHTML = tips.map((t) => `<li>${t}</li>`).join('');
    } else {
      tipList.hidden = false;
      tipList.innerHTML = '<li>Dört soruda da suyu koruyan yolu seçtin. Toska sana şapka çıkarıyor!</li>';
    }

    resultEl.focus({ preventScroll: true }); resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    SuSes.efekt('basari'); SuKar.durum('#toska', 'sevin');
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      resultEl.hidden = true;
      form.querySelectorAll('.calc-question').forEach((q) => {
        delete q.dataset.answer;
        q.querySelectorAll('.calc-option').forEach((b) => { b.classList.remove('is-selected'); b.setAttribute('aria-pressed', 'false'); });
      });
      submitBtn.disabled = true;
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});

// ============================================
// GÜNLÜK SU TESTİ
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const kova = document.getElementById('kovalar'); if (!kova) return;
  const ENCOK = { dus: 20, dis: 5, el: 15, sifon: 12, bardak: 12 }, n = {}, $ = (i) => document.getElementById(i);
  Object.keys(ENCOK).forEach((k) => { n[k] = +$('g-' + k).textContent; });
  const KOVA = (o) => `<svg viewBox="0 0 50 54"><path d="M5 12H45L40 50H10Z" fill="#FFF9EE"/><path d="M${5 + 5 * (1 - o)} ${12 + 38 * (1 - o)}H${45 - 5 * (1 - o)}L40 50H10Z" fill="#1FB4DC"/><path d="M5 12H45L40 50H10ZM8 12Q25-8 42 12" fill="none" stroke="#0B1D4D" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  let litre = 0;
  function hesapla() {
    const kapali = $('g-kapali').checked;
    litre = Math.round(n.dus * (kapali ? 7 : 10) + n.dis * (kapali ? 1 : 12) + n.el * 2 + n.sifon * 6 + n.bardak * .2);
    $('gun-litre').textContent = litre; const k = litre / 10, l = []; for (let i = 0; i < Math.min(24, Math.ceil(k)); i++) l.push(KOVA(Math.min(1, k - i))); kova.innerHTML = l.join('');
    $('gun-yazi').textContent = litre ? `Bu, 10 litrelik ${k.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kova eder.` : 'Hiç su yok mu? En azından bir bardak su içelim!'; $('gun-oneri').textContent = '';
  }
  document.querySelectorAll('[data-gun]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.gun; n[k] = Math.max(0, Math.min(ENCOK[k], n[k] + +b.dataset.d)); $('g-' + k).textContent = n[k]; SuSes.efekt('damla'); hesapla(); }));
  $('g-kapali').addEventListener('change', hesapla);
  $('gun-bitir').addEventListener('click', () => {
    let o; if (!$('g-kapali').checked) o = `Fırçalarken ve sabunlanırken musluğu kapatsan bugün ${n.dus * 3 + n.dis * 11} litre su korurdun.`; else if (n.dus > 6) o = `Duşu 5 dakikaya indirsen ${(n.dus - 5) * 7} litre su korurdun. Bir şarkı süresi yeter!`; else if (n.bardak < 5) o = 'Suyu iyi koruyorsun. Kendini de unutma, biraz daha su iç!'; else o = 'Suyu özenle kullanıyorsun. Bu alışkanlığı evdekilere de anlat!';
    $('gun-oneri').textContent = o; SuSes.efekt('basari'); SuKar.durum('#toska', 'sevin'); SuKasifleriProgress.unlockBadge('tasarruf-kahramani');
  });
  hesapla();
});
