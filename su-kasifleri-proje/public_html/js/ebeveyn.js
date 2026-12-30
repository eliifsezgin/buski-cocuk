// ============================================
// EBEVEYN & ÖĞRETMEN KÖŞESİ — Yazdırma
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  const printTarget = document.getElementById('print-target');
  const TITLES = {};

  // Şablon çizimleri sayfadaki önizleme kartlarından alınır
  const templates = {};
  document.querySelectorAll('.printable-card').forEach((card) => {
    const btn = card.querySelector('.printable-card__btn');
    const svg = card.querySelector('.printable-card__preview svg, .printable-card__preview img');
    if (!btn || !svg) return;
    templates[btn.dataset.tpl] = svg.outerHTML; TITLES[btn.dataset.tpl] = card.querySelector('.printable-card__title').textContent;
    btn.addEventListener('click', () => printPages([coloringPage(btn.dataset.tpl)]));
  });

  function coloringPage(key) {
    return `
      <div class="print-page">
        <div class="print-page__title">Boyama: ${TITLES[key] || key}</div>
        <div class="print-page__subtitle">Kalemlerinle renklendir!</div>
        ${templates[key]}
      </div>
    `;
  }

  function printPages(pages) {
    if (!printTarget) return;
    printTarget.innerHTML = pages.join('');
    document.body.classList.add('is-printing-pack');
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('is-printing-pack');
      printTarget.innerHTML = '';
    }, { once: true });
    // Büyük resimler hazır olmadan yazdırma penceresi açılmasın
    Promise.all([...printTarget.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))).then(() => window.print());
  }

  // ============================================
  // TOPLU ETKİNLİK PAKETİ
  // ============================================
  const packBtn = document.getElementById('pack-download-btn');
  if (packBtn && printTarget) {
    packBtn.addEventListener('click', buildAndPrintPack);
  }

  function buildAndPrintPack() {
    const pages = [];

    // 1) Kapak sayfası
    pages.push(`
      <div class="print-page print-cover">
        <img src="assets/karakter/damla-mutlu.webp" alt="" style="max-width:240px">
        <div class="print-page__title">Su Kâşifleri Etkinlik Paketi</div>
        <div class="print-page__subtitle">Boyama, labirent ve kelime bulmacası. Birlikte eğlenin!</div>
        <div class="print-cover__note">Bu paket Su Kâşifleri ebeveyn ve öğretmen köşesinden oluşturulmuştur.</div>
      </div>
    `);

    // 2) Boyama şablonları (mevcut 'templates' nesnesinden)
    Object.keys(templates).forEach((key) => pages.push(coloringPage(key)));

    // 3) Labirent
    pages.push(`
      <div class="print-page">
        <div class="print-page__title">Damla'nın Yolunu Bul</div>
        <div class="print-page__subtitle">Damlayı dalgalı denize götüren yolu çiz.</div>
        ${buildMazeSvg()}
      </div>
    `);

    // 4) Kelime bulmaca
    pages.push(buildWordSearchPage());

    printPages(pages);
  }

  function buildMazeSvg() {
    const COLS = 12, ROWS = 8, CELL = 40;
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

    return `<svg viewBox="0 0 ${w} ${h}" aria-label="Labirent">
      <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff"/>
      <g stroke="#0B1D4D" stroke-width="3" stroke-linecap="round">${lines}</g>
      <path d="M20 6C24 14 31 20 31 27A11 9.500 0 0 1 9 27C9 20 16 14 20 6Z" fill="#1FB4DC" stroke="#0B1D4D" stroke-width="2.500"/>
      <path d="M${w - 35} ${h - 9}q7-7 15 0t15 0M${w - 35} ${h - 19}q7-7 15 0t15 0M${w - 35} ${h - 29}q7-7 15 0t15 0" fill="none" stroke="#1FB4DC" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  }

  function buildWordSearchPage() {
    const SIZE = 10;
    const WORDS = ['SU', 'DAMLA', 'YAĞMUR', 'NEHİR', 'GÖL', 'BULUT', 'MUSLUK', 'BALIK', 'DENİZ'];
    const LETTERS = 'ABCÇDEGĞHIİKLMNOÖRSŞTUÜYZ';
    const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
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

    // Bütün kelimeler sığana kadar tabloyu yeniden kur
    let grid = null;
    while (!grid) grid = tryBuild();

    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (!grid[r][c]) grid[r][c] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      }
    }

    let cellsHtml = '';
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        cellsHtml += `<div class="print-ws-cell">${grid[r][c]}</div>`;
      }
    }
    const wordsHtml = WORDS.map((w) => `<span>${w}</span>`).join('');

    return `
      <div class="print-page">
        <div class="print-page__title">Su Kelimeleri Bulmacası</div>
        <div class="print-page__subtitle">Aşağıdaki kelimeleri tabloda bul ve kalemle işaretle!</div>
        <div class="print-ws-grid">${cellsHtml}</div>
        <div class="print-ws-words">${wordsHtml}</div>
      </div>
    `;
  }

});
