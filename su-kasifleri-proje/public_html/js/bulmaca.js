// ============================================
// BULMACA KÖŞESİ — Kelime Bulmaca / Labirent / Boyalı-Sayı
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- SEKME GEÇİŞİ ---------- */
  const tabs = document.querySelectorAll('.puzzle-tab');
  const panels = document.querySelectorAll('.puzzle-panel');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      panels.forEach((p) => { p.hidden = (p.id !== tab.dataset.target); });
    });
  });

  /* ============================================
     1) KELİME BULMACA
     ============================================ */
  (function initWordSearch() {
    const gridEl = document.getElementById('wordsearch-grid');
    const wordsListEl = document.getElementById('wordsearch-words');
    const progressEl = document.getElementById('wordsearch-progress');
    const newBtn = document.getElementById('wordsearch-new');
    if (!gridEl) return;

    const SIZE = 10;
    const WORDS_PER_GRID = 9;
    const usable = Array.from(new Set(window.BULMACA_KELIMELER || [])).filter((w) => w.length <= SIZE);
    const POOL = usable.length >= 3
      ? usable
      : ['SU', 'DAMLA', 'YAĞMUR', 'NEHİR', 'GÖL', 'BULUT', 'MUSLUK', 'BALIK', 'DENİZ'];
    let WORDS = [];
    const LETTERS = 'ABCÇDEGĞHIİKLMNOÖRSŞTUÜYZ';
    const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]]; // sağ, aşağı, çapraz-sağaşağı, çapraz-sağyukarı

    function pickWords() {
      const pool = POOL.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, WORDS_PER_GRID);
    }

    let grid, foundWords, cells, selecting, selStart, selCells;

    function tryBuild() {
      const g = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
      for (const word of WORDS) {
        let placed = false;
        for (let attempt = 0; attempt < 200 && !placed; attempt++) {
          const dir = DIRS[Math.floor(Math.random() * DIRS.length)];
          const row = Math.floor(Math.random() * SIZE);
          const col = Math.floor(Math.random() * SIZE);
          const endRow = row + dir[1] * (word.length - 1);
          const endCol = col + dir[0] * (word.length - 1);
          if (endRow < 0 || endRow >= SIZE || endCol < 0 || endCol >= SIZE) continue;

          let fits = true;
          for (let i = 0; i < word.length; i++) {
            const cell = g[row + dir[1] * i][col + dir[0] * i];
            if (cell !== null && cell !== word[i]) { fits = false; break; }
          }
          if (!fits) continue;

          for (let i = 0; i < word.length; i++) g[row + dir[1] * i][col + dir[0] * i] = word[i];
          placed = true;
        }
        if (!placed) return null;
      }
      return g;
    }

    // Listeden rastgele kelimeler seçer ve HEPSİ tabloya sığana kadar yeniden dener
    function buildGrid() {
      grid = null;
      for (let tries = 0; !grid; tries++) {
        // Çok uzun kelimeler sığmıyorsa 20 denemede bir kelime sayısını azalt
        WORDS = pickWords().slice(0, Math.max(1, WORDS_PER_GRID - Math.floor(tries / 20)));
        grid = tryBuild();
      }

      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (!grid[r][c]) grid[r][c] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
        }
      }
    }

    function render() {
      buildGrid();
      foundWords = new Set();
      gridEl.innerHTML = '';
      cells = [];

      for (let r = 0; r < SIZE; r++) {
        cells[r] = [];
        for (let c = 0; c < SIZE; c++) {
          const cell = document.createElement('div');
          cell.className = 'ws-cell';
          cell.textContent = grid[r][c];
          cell.dataset.row = r;
          cell.dataset.col = c;
          gridEl.appendChild(cell);
          cells[r][c] = cell;
        }
      }

      wordsListEl.innerHTML = WORDS.map((w) => `<li data-word="${w}">${w}</li>`).join('');
      updateProgress();

      selecting = false;
      selStart = null;
      selCells = [];
    }

    function updateProgress() {
      progressEl.textContent = foundWords.size + ' / ' + WORDS.length + ' bulundu';
      if (foundWords.size === WORDS.length) window.SuAnim?.kutla();
      if (foundWords.size === WORDS.length && window.SuKasifleriProgress) {
        SuKasifleriProgress.unlockBadge('kelime-avcisi');
      }
    }

    function cellFromPoint(x, y) {
      const el = document.elementFromPoint(x, y);
      return el && el.classList.contains('ws-cell') ? el : null;
    }

    function clearSelectingStyle() {
      selCells.forEach((c) => c.classList.remove('is-selecting'));
    }

    function computeLine(start, end) {
      const r0 = +start.dataset.row, c0 = +start.dataset.col;
      const r1 = +end.dataset.row, c1 = +end.dataset.col;
      const dr = r1 - r0, dc = c1 - c0;
      const steps = Math.max(Math.abs(dr), Math.abs(dc));
      if (steps === 0) return [start];
      if (Math.abs(dr) !== Math.abs(dc) && dr !== 0 && dc !== 0) return null; // düz veya çapraz olmalı
      const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
      const stepC = dc === 0 ? 0 : dc / Math.abs(dc);
      const line = [];
      for (let i = 0; i <= steps; i++) {
        const r = r0 + stepR * i, c = c0 + stepC * i;
        if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return null;
        line.push(cells[r][c]);
      }
      return line;
    }

    function checkSelection() {
      const word = selCells.map((c) => c.textContent).join('');
      const wordRev = word.split('').reverse().join('');
      const match = WORDS.find((w) => (w === word || w === wordRev) && !foundWords.has(w));
      if (match) {
        foundWords.add(match);
        selCells.forEach((c) => c.classList.add('is-found'));
        const li = wordsListEl.querySelector(`[data-word="${match}"]`);
        if (li) li.classList.add('is-found');
        updateProgress();
      }
    }

    function startSelect(cell) {
      selecting = true;
      selStart = cell;
      selCells = [cell];
      cell.classList.add('is-selecting');
    }
    function moveSelect(cell) {
      if (!selecting || !cell) return;
      const line = computeLine(selStart, cell);
      if (!line) return;
      clearSelectingStyle();
      selCells = line;
      selCells.forEach((c) => c.classList.add('is-selecting'));
    }
    function endSelect() {
      if (!selecting) return;
      selecting = false;
      checkSelection();
      clearSelectingStyle();
      selCells = [];
    }

    gridEl.addEventListener('mousedown', (e) => {
      if (e.target.classList.contains('ws-cell')) startSelect(e.target);
    });
    gridEl.addEventListener('mousemove', (e) => {
      if (e.target.classList.contains('ws-cell')) moveSelect(e.target);
    });
    document.addEventListener('mouseup', endSelect);

    gridEl.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      const cell = cellFromPoint(t.clientX, t.clientY);
      if (cell) startSelect(cell);
    }, { passive: true });
    gridEl.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      moveSelect(cellFromPoint(t.clientX, t.clientY));
    }, { passive: true });
    document.addEventListener('touchend', endSelect);

    if (newBtn) newBtn.addEventListener('click', render);
    render();
  })();

  /* ============================================
     2) LABİRENT (üretilir + yazdırılır)
     ============================================ */
  (function initMaze() {
    const stage = document.getElementById('maze-stage');
    const newBtn = document.getElementById('maze-new');
    const printBtn = document.getElementById('maze-print');
    if (!stage) return;

    const COLS = 12, ROWS = 8, CELL = 40;

    function generateMaze() {
      const grid = Array.from({ length: ROWS }, () =>
        Array.from({ length: COLS }, () => ({ visited: false, walls: { top: true, right: true, bottom: true, left: true } }))
      );

      function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      }

      function carve(r, c) {
        grid[r][c].visited = true;
        const dirs = shuffle([
          { dr: -1, dc: 0, wall: 'top', opp: 'bottom' },
          { dr: 1, dc: 0, wall: 'bottom', opp: 'top' },
          { dr: 0, dc: -1, wall: 'left', opp: 'right' },
          { dr: 0, dc: 1, wall: 'right', opp: 'left' }
        ]);
        dirs.forEach(({ dr, dc, wall, opp }) => {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !grid[nr][nc].visited) {
            grid[r][c].walls[wall] = false;
            grid[nr][nc].walls[opp] = false;
            carve(nr, nc);
          }
        });
      }

      carve(0, 0);
      return grid;
    }

    function render() {
      const grid = generateMaze();
      const w = COLS * CELL, h = ROWS * CELL;
      let lines = '';
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const x = c * CELL, y = r * CELL;
          const cell = grid[r][c];
          if (cell.walls.top) lines += `<line x1="${x}" y1="${y}" x2="${x + CELL}" y2="${y}"/>`;
          if (cell.walls.left) lines += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + CELL}"/>`;
          if (r === ROWS - 1 && cell.walls.bottom) lines += `<line x1="${x}" y1="${y + CELL}" x2="${x + CELL}" y2="${y + CELL}"/>`;
          if (c === COLS - 1 && cell.walls.right) lines += `<line x1="${x + CELL}" y1="${y}" x2="${x + CELL}" y2="${y + CELL}"/>`;
        }
      }

      stage.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="Labirent">
          <rect x="0" y="0" width="${w}" height="${h}" fill="#FFFDF6"/>
          <g stroke="#0B1D4D" stroke-width="4" stroke-linecap="round">${lines}</g>
          <path d="M${w - CELL + 5} ${h - 9}q7-7 15 0t15 0M${w - CELL + 5} ${h - 19}q7-7 15 0t15 0M${w - CELL + 5} ${h - 29}q7-7 15 0t15 0" fill="none" stroke="#1FB4DC" stroke-width="4" stroke-linecap="round"/><polyline class="iz-cizgi no-print" fill="none" stroke="#FFC61A" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><image class="maze-damla" href="assets/karakter/damla-zipla.webp" x="3" y="2" width="34" height="36"/>
        </svg>`;
      labirent = grid; kr = 0; kc = 0; yol = [[0, 0]]; bitti = false; ciz(); if (durum) durum.textContent = 'Damla yola hazır.';
    }

    // Damla duvarlardan geçemez; geldiği yoldan geri dönebilir
    const durum = document.getElementById('labirent-durum'); let labirent, kr, kc, yol, bitti;
    function ciz() { const o = stage.querySelector('.maze-damla'); o.style.transform = `translate(${kc * CELL}px, ${kr * CELL}px)`; stage.querySelector('.iz-cizgi').setAttribute('points', yol.map(([r, c]) => `${c * CELL + 20},${r * CELL + 20}`).join(' ')); }
    function yuru(dx, dy) {
      if (bitti) return; const w = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'bottom' : 'top'; if (labirent[kr][kc].walls[w]) { window.SuSes?.efekt('tik'); return; }
      kr += dy; kc += dx; const o = yol[yol.length - 2]; if (o && o[0] === kr && o[1] === kc) yol.pop(); else yol.push([kr, kc]); ciz(); window.SuSes?.efekt('damla');
      if (kr === ROWS - 1 && kc === COLS - 1) { bitti = true; durum.textContent = 'Damla denize kavuştu!'; window.SuAnim?.kutla(); window.SuSes?.efekt('basari'); const p = document.getElementById('pofi'); if (p) SuKar.durum(p, 'kutla'); SuKasifleriProgress.unlockBadge('labirent-gezgini'); }
    }
    document.querySelectorAll('[data-yon]').forEach((b) => b.addEventListener('click', () => yuru(...b.dataset.yon.split(',').map(Number))));
    document.addEventListener('keydown', (e) => { const y = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!y || document.getElementById('panel-labirent').hidden || document.querySelector('dialog[open]') || e.target.closest('input, textarea')) return; e.preventDefault(); yuru(...y); });
    stage.addEventListener('pointermove', (e) => { if (!e.buttons) return; const g = stage.querySelector('svg').getBoundingClientRect(), c = Math.floor((e.clientX - g.left) / g.width * COLS), r = Math.floor((e.clientY - g.top) / g.height * ROWS); if (Math.abs(c - kc) + Math.abs(r - kr) === 1) yuru(c - kc, r - kr); });

    if (newBtn) newBtn.addEventListener('click', render);
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        document.body.classList.add('is-printing-maze');
        window.print();
        setTimeout(() => document.body.classList.remove('is-printing-maze'), 500);
        if (window.SuKasifleriProgress) SuKasifleriProgress.unlockBadge('labirent-gezgini');
      });
    }
    render();
  })();

  /* ============================================
     3) BOYALI-SAYI
     ============================================ */
  (function initNumColor() {
    const stage = document.getElementById('numcolor-stage');
    const legend = document.getElementById('numcolor-legend');
    const statusEl = document.getElementById('numcolor-status');
    const resetBtn = document.getElementById('numcolor-reset');
    if (!stage) return;

    const PALETTE = [
      { num: 1, color: '#FF6A5E' },
      { num: 2, color: '#FFC61A' },
      { num: 3, color: '#FDF1E3' },
      { num: 4, color: '#1FB4DC' },
      { num: 5, color: '#8B63D6' }
    ];

    // Yelkenli sahnesi: her bölgenin bir hedef numarası var (data-answer)
    const REGIONS = [
      { id: 'gunes', d: 'M262 22a26 26 0 1 0 .1 0Z', answer: 2, labelX: 262, labelY: 53 },
      { id: 'bulut', d: 'M34 70a16 16 0 0 1 4-31 24 24 0 0 1 44-5 18 18 0 0 1 22 36Z', answer: 3, labelX: 68, labelY: 60 },
      { id: 'yelken1', d: 'M146 34Q92 92 84 142H146Z', answer: 3, labelX: 122, labelY: 118 },
      { id: 'yelken2', d: 'M158 50Q206 92 216 142H158Z', answer: 5, labelX: 180, labelY: 122 },
      { id: 'bayrak', d: 'M152 10L190 20 152 32Z', answer: 2, labelX: 163, labelY: 25 },
      { id: 'tekne', d: 'M66 154H238L212 198H92Z', answer: 1, labelX: 152, labelY: 182 },
      { id: 'deniz1', d: 'M0 200Q38 184 76 200T152 200 228 200 304 200V238Q266 222 228 238T152 238 76 238 0 238Z', answer: 4, labelX: 40, labelY: 222 },
      { id: 'deniz2', d: 'M0 238Q38 222 76 238T152 238 228 238 304 238V290H0Z', answer: 5, labelX: 34, labelY: 272 },
      { id: 'balik', d: 'M150 262Q176 240 206 262L224 250V276L206 264Q176 286 150 262Z', answer: 1, labelX: 184, labelY: 268 }
    ];

    let selectedNum = null;
    let correctCount = 0;

    function renderLegend() {
      legend.innerHTML = PALETTE.map((p) =>
        `<button type="button" class="numcolor-swatch" data-num="${p.num}">
           <span class="numcolor-swatch__dot" style="background:${p.color}"></span>
           <span>${p.num}</span>
         </button>`
      ).join('');

      legend.querySelectorAll('.numcolor-swatch').forEach((sw) => {
        sw.addEventListener('click', () => {
          legend.querySelectorAll('.numcolor-swatch').forEach((s) => s.classList.remove('is-selected'));
          sw.classList.add('is-selected');
          selectedNum = +sw.dataset.num;
        });
      });
    }

    function renderStage() {
      correctCount = 0;
      const regionsSvg = REGIONS.map((r) =>
        `<path class="numcolor-region" data-answer="${r.answer}" d="${r.d}" fill="#ffffff"/>
         <text class="numcolor-label" x="${r.labelX}" y="${r.labelY}" text-anchor="middle">${r.answer}</text>`
      ).join('');

      stage.innerHTML = `<svg viewBox="-4 0 312 294" aria-label="Sayıyla boyama: yelkenli">
        ${regionsSvg}
        <path d="M152 8V154" stroke="#0B1D4D" stroke-width="5" stroke-linecap="round" pointer-events="none"/><circle cx="162" cy="258" r="2.500" fill="#0B1D4D"/>
      </svg>`;

      stage.querySelectorAll('.numcolor-region').forEach((region) => {
        region.addEventListener('click', () => {
          if (region.classList.contains('is-correct')) return;
          if (selectedNum === null) { statusEl.textContent = 'Önce yandan bir renk seçelim.'; return; }
          if (selectedNum === +region.dataset.answer) {
            const paletteColor = PALETTE.find((p) => p.num === selectedNum).color;
            region.setAttribute('fill', paletteColor);
            region.classList.add('is-correct');
            correctCount += 1;
            window.SuSes?.efekt('firca'); updateStatus();
          } else { window.SuSes?.efekt('merak'); statusEl.textContent = `Bu bölgede ${region.dataset.answer} yazıyor. O rengi bulabilir misin?`; }
        });
      });

      updateStatus();
    }

    function updateStatus() {
      statusEl.textContent = correctCount + ' / ' + REGIONS.length + ' bölge tamamlandı';
      if (correctCount === REGIONS.length) window.SuAnim?.kutla();
      if (correctCount === REGIONS.length && window.SuKasifleriProgress) {
        SuKasifleriProgress.unlockBadge('sayi-boyacisi');
      }
    }

    if (resetBtn) resetBtn.addEventListener('click', renderStage);
    renderLegend();
    renderStage();
  })();

});