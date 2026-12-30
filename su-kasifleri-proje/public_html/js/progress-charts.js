// ============================================
// ROZETLERİM SAYFASI — İlerleme Grafikleri
// (Rozet halkası + oyun skorları çubuk grafiği)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const donutEl = document.getElementById('badge-donut');
  const barsEl = document.getElementById('score-bars');
  if ((!donutEl && !barsEl) || !window.SuKasifleriProgress) return;

  const state = SuKasifleriProgress.load();
  const totalBadges = Object.keys(SuKasifleriProgress.BADGES).length;
  const unlockedBadges = state.badges.length;

  if (donutEl) renderDonut(donutEl, unlockedBadges, totalBadges);
  if (barsEl) renderBars(barsEl, state.gameScores);

  function renderDonut(el, count, total) {
    const size = 120;
    const stroke = 14;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const pct = total > 0 ? count / total : 0;
    const dash = circumference * pct;

    let hint;
    if (count === 0) hint = 'Henüz rozet açılmadı, hadi başla!';
    else if (count === total) hint = 'Tüm rozetleri topladın!';
    else hint = 'Yeni oyunlar ve etkinliklerle daha fazla rozet kazanabilirsin.';

    el.innerHTML = `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#EBD9C6" stroke-width="${stroke}"/>
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#FF6A5E" stroke-width="${stroke}"
          stroke-linecap="round" stroke-dasharray="${dash} ${circumference}"
          transform="rotate(-90 ${size / 2} ${size / 2})"/>
      </svg>
      <div>
        <div>
          <span class="donut-chart__count">${count}</span>
          <span class="donut-chart__total">/ ${total} rozet</span>
        </div>
        <div class="donut-chart__hint">${hint}</div>
      </div>`;
  }

  function renderBars(el, gameScores) {
    const meta = {
      catch: { label: 'Damlayı Yakala' },
      tap: { label: 'Musluğu Kapat' },
      bubble: { label: 'Baloncuk Patlat' },
      sort: { label: 'Doğru Kutuya Ayır' },
      memory: { label: 'Hafıza Kartı', bestMoves: 6 } // skor = hamle; 6 en iyisi
    };

    const entries = Object.entries(gameScores || {}).filter(([, v]) => typeof v === 'number' && v > 0);
    if (!entries.length) {
      el.innerHTML = '<p class="bar-chart__empty">Henüz oyun oynanmadı. Bir oyunu dene, skorun burada görünecek!</p>';
      return;
    }

    const max = Math.max(1, ...entries.filter(([k]) => !(meta[k] && meta[k].bestMoves)).map(([, v]) => v));

    el.innerHTML = entries.map(([key, value]) => {
      const m = meta[key] || { label: key };
      const pct = Math.round((m.bestMoves ? m.bestMoves / value : value / max) * 100);
      return `
        <div class="bar-row">
          <span class="bar-row__label">${m.label}</span>
          <span class="bar-row__track"><span class="bar-row__fill" style="width:${pct}%"></span></span>
          <span class="bar-row__value">${value}${m.bestMoves ? ' hamle' : ''}</span>
        </div>`;
    }).join('');
  }
});