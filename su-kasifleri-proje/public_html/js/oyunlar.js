// ============================================
// OYUNLAR SAYFASI — Mini oyun mantığı
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const L = 'stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  // Pofi açık oyunun yanında durur, tepki verir ve ipucu fısıldar
  const pofi = (is, soz) => { const k = document.querySelector('.oyun-pano[open] .oyun__pofi'); if (!k || !window.SuKar) return; if (is) SuKar.durum(k, is); if (soz) SuKar.soyle(k, soz); };
  const kapaninca = (id, fn) => document.getElementById('oyun-' + id)?.addEventListener('close', fn);
  document.querySelectorAll('.oyun-pano').forEach((p) => {
    p.addEventListener('pano-acildi', () => { document.querySelectorAll('.pano[open]').forEach((x) => { if (x !== p) x.close(); }); setTimeout(() => pofi('salla', p.querySelector('.oyun__pofi').dataset.ipucu), 500); });
    p.addEventListener('close', rekorlar);
  });
  function rekorlar() { const g = SuKasifleriProgress.load().gameScores; document.querySelectorAll('[data-rekor]').forEach((r) => { const v = g[r.dataset.rekor]; r.textContent = r.dataset.rekor === 'puzzle' ? '' : v ? (r.dataset.rekor === 'memory' ? `En az hamle: ${v}` : `Rekorun: ${v}`) : 'Henüz oynamadın'; }); }
  rekorlar();
  // Atölye: renk kavanozları ve papyon
  const buyuk = document.getElementById('pofi'), soz = document.getElementById('renk-soz'), git = document.getElementById('renk-git');
  document.querySelectorAll('.kavanoz').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.kavanoz').forEach((x) => x.classList.toggle('secili', x === b)); SuSes.efekt('firca'); const ad = b.textContent.trim(); soz.textContent = `${ad} rengi! Çok yakışır.`; git.href = 'boyama.php?renk=' + b.dataset.renk.slice(1);
    buyuk.dataset.renk = b.dataset.renk;
  }));
  document.getElementById('pano-renk')?.addEventListener('close', () => { if (buyuk.dataset.renk) { SuKar.ozel(buyuk, { renk: buyuk.dataset.renk }); SuKar.soyle(buyuk, 'Aa, bu rengin adı ne olsun?'); } });
  document.getElementById('papyon')?.addEventListener('click', () => { SuKar.durum(buyuk, 'sevin'); SuKar.soyle(buyuk, 'Yedek papyonum! Güneşli olanı bugün taktım.'); SuSes.efekt('sihir'); });
  setTimeout(() => { if (scrollY < 100 && !document.querySelector('dialog[open]')) SuKar.soyle(buyuk, 'Sekiz kolum var, bir fırçam eksik!'); }, 1400);

  /* ---------- OYUN 1: Damlayı Yakala ---------- */
  (function initCatchGame() {
    const stage = document.getElementById('catch-stage');
    const scoreEl = document.getElementById('catch-score');
    const startBtn = document.getElementById('catch-start');
    if (!stage) return;

    let score = 0;
    let timer = null;
    let spawnInterval = null;
    let running = false;

    function spawnDrop() {
      const drop = document.createElement('button');
      drop.type = 'button'; drop.className = 'catch-drop'; drop.tabIndex = -1; drop.setAttribute('aria-label', 'Damla');
      drop.style.left = Math.random() * (stage.clientWidth - 66) + 'px';
      drop.style.animationDuration = (1.9 + Math.random() * 1.3) + 's';
      drop.innerHTML = '<svg viewBox="0 0 54 62"><path d="M27 3C35 17 50 28 50 40A23 20 0 0 1 4 40C4 28 19 17 27 3Z" fill="#1FB4DC" ' + L + '/><path d="M12 40q1 9 9 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="37" r="3" fill="#0B1D4D"/><circle cx="35" cy="37" r="3" fill="#0B1D4D"/><path d="M23 44q5 5 10 0" fill="none" stroke="#0B1D4D" stroke-width="3" stroke-linecap="round"/></svg>';

      drop.addEventListener('pointerdown', (e) => {
        if (!running) return;
        score += 1;
        scoreEl.textContent = 'Puan: ' + score; SuSes.efekt('damla'); if (score % 5 === 0) pofi('sevin', score + ' oldu!');
        drop.remove();
      });

      drop.addEventListener('animationend', () => drop.remove());
      stage.appendChild(drop);
    }

    function start() {
      if (running) return;
      stage.innerHTML = '';
      score = 0;
      running = true;
      scoreEl.textContent = 'Puan: 0';
      spawnInterval = setInterval(spawnDrop, 650);
      timer = setTimeout(() => {
        running = false;
        clearInterval(spawnInterval);
        SuKasifleriProgress.recordGameScore('catch', score);
        if (score > 0) { window.SuAnim?.kutla(); SuSes.efekt('basari'); pofi('kutla', 'Yaşasın!'); }
        stage.innerHTML = '<div class="catch-stage__msg">Süre bitti! ' + score + ' damla yakaladın.<br>Tekrar oynamak için Başlat’a bas.</div>';
      }, 20000);
    }

    if (startBtn) startBtn.addEventListener('click', start);
    kapaninca('catch', () => { if (!running) return; running = false; clearInterval(spawnInterval); clearTimeout(timer); stage.innerHTML = '<div class="catch-stage__msg">Başlat’a basınca damlalar düşmeye başlar.</div>'; });
  })();

  /* ---------- OYUN 2: Musluğu Kapat ---------- */
  (function initTapGame() {
    const faucet = document.getElementById('tap-faucet');
    const scoreEl = document.getElementById('tap-score');
    const hint = document.getElementById('tap-hint');
    if (!faucet) return;

    let isOpen = true;
    let score = 0;
    let roundTimer = null;

    function setState(open) {
      isOpen = open;
      const drops = faucet.querySelector('.tap-faucet__drops');
      if (drops) drops.style.display = open ? 'block' : 'none';
      faucet.classList.toggle('is-kapali', !open);
    }

    function nextRound() {
      const delay = 1200 + Math.random() * 1800;
      hint.textContent = 'Musluk açık, hemen dokun!';
      setState(true);
      roundTimer = setTimeout(() => {
        setState(false);
        roundTimer = setTimeout(nextRound, 900);
      }, delay);
    }

    faucet.addEventListener('click', () => {
      if (isOpen) {
        // Musluğu gerçekten kapat; kısa süre sonra yeniden açılsın
        clearTimeout(roundTimer);
        setState(false);
        roundTimer = setTimeout(nextRound, 900);
        score += 1;
        scoreEl.textContent = 'Puan: ' + score;
        hint.textContent = 'Aferin! Boşa akan musluğu kapattın.'; SuSes.efekt('musluk'); if (score % 5 === 0) pofi('sevin', 'Bir kova su kurtardın!');
        SuKasifleriProgress.recordGameScore('tap', score);
      } else {
        score = Math.max(0, score - 1);
        scoreEl.textContent = 'Puan: ' + score;
        window.SuAnim?.salla(faucet);
        hint.textContent = 'Musluk zaten kapalıydı, bekle!'; SuSes.efekt('merak'); pofi('dusun');
      }
    });

    nextRound();
  })();

  /* ---------- OYUN 3: Su Döngüsü Bulmacası ---------- */
  (function initPuzzleGame() {
    const stage = document.getElementById('puzzle-stage');
    if (!stage) return;

    const correctOrder = ['buharlasma', 'yogunlasma', 'yagis', 'birikme'];
    const slots = Array.from(stage.querySelectorAll('.puzzle-slot'));
    const tiles = Array.from(stage.querySelectorAll('.puzzle-tile'));
    const resultEl = stage.querySelector('.puzzle-stage__result');

    let filled = {};

    tiles.forEach((tile) => {
      tile.setAttribute('draggable', 'true');
      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', tile.dataset.key);
      });
      // Dokunmatik / basit tıklama desteği: sıradaki boş slota yerleştir
      tile.addEventListener('click', () => {
        if (tile.classList.contains('is-used')) return;
        const emptySlot = slots.find((s) => !s.classList.contains('is-filled'));
        if (emptySlot) placeTile(tile.dataset.key, emptySlot, tile);
      });
    });

    slots.forEach((slot) => {
      // Yanlış yere konan parçaya dokununca geri alınır
      slot.addEventListener('click', () => { if (!slot.dataset.key) return; tiles.find((t) => t.dataset.key === slot.dataset.key).classList.remove('is-used'); delete filled[slot.dataset.index]; delete slot.dataset.key; slot.classList.remove('is-filled'); slot.textContent = slot.dataset.label; resultEl.textContent = ''; });
      slot.addEventListener('dragover', (e) => e.preventDefault());
      slot.addEventListener('drop', (e) => {
        e.preventDefault();
        const key = e.dataTransfer.getData('text/plain');
        const tile = tiles.find((t) => t.dataset.key === key);
        if (tile && !tile.classList.contains('is-used') && !slot.dataset.key) {
          placeTile(key, slot, tile);
        }
      });
    });

    function placeTile(key, slot, tile) {
      slot.innerHTML = tile.innerHTML; SuSes.efekt('pop');
      slot.classList.add('is-filled');
      slot.dataset.key = key;
      tile.classList.add('is-used');
      filled[slot.dataset.index] = key;
      checkComplete();
    }

    function checkComplete() {
      if (Object.keys(filled).length < 4) return;
      const attempt = slots.map((s) => s.dataset.key);
      const isCorrect = JSON.stringify(attempt) === JSON.stringify(correctOrder);
      resultEl.textContent = isCorrect
        ? 'Harika! Su döngüsünü doğru sıraladın.'
        : 'Hımm, sıra biraz karışık. Bir parçaya dokun, geri al.';
      if (isCorrect) {
        window.SuAnim?.kutla();
        SuSes.efekt('basari'); pofi('kutla', 'Bütün kollarımla alkış!');
        SuKasifleriProgress.unlockBadge('dongu-bilgini');
      } else {
        window.SuAnim?.salla(stage); SuSes.efekt('merak'); pofi('dusun', 'Bulut olmadan yağmur yağar mı?');
      }
      resultEl.style.color = isCorrect ? 'var(--leaf-green-dark)' : 'var(--coral-dark)';
    }

    const resetBtn = document.getElementById('puzzle-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        filled = {};
        slots.forEach((s) => {
          s.textContent = s.dataset.label;
          s.classList.remove('is-filled');
          delete s.dataset.key;
        });
        tiles.forEach((t) => t.classList.remove('is-used'));
        resultEl.textContent = '';
      });
    }
  })();

  /* ---------- OYUN 4: Su Baloncuğu Patlat ---------- */
  (function initBubbleGame() {
    const stage = document.getElementById('bubble-stage');
    const scoreEl = document.getElementById('bubble-score');
    const startBtn = document.getElementById('bubble-start');
    if (!stage) return;

    let score = 0;
    let timer = null;
    let spawnInterval = null;
    let running = false;

    function spawnBubble() {
      const bubble = document.createElement('button'); bubble.type = 'button'; bubble.tabIndex = -1; bubble.setAttribute('aria-label', 'Baloncuk');
      const size = 40 + Math.random() * 38;
      bubble.className = 'bubble';
      bubble.style.width = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left = Math.random() * (stage.clientWidth - size) + 'px';
      bubble.style.animationDuration = (3 + Math.random() * 1.8) + 's';

      bubble.addEventListener('pointerdown', () => {
        if (!running) return;
        score += 1;
        scoreEl.textContent = 'Puan: ' + score;
        SuSes.efekt('pop'); if (score % 6 === 0) pofi('sevin', 'Pat pat pat!');
        bubble.remove();
        if (score >= 12) SuKasifleriProgress.unlockBadge('baloncuk-patlatici');
      });

      bubble.addEventListener('animationend', () => bubble.remove());
      stage.appendChild(bubble);
    }

    function start() {
      if (running) return;
      stage.innerHTML = '';
      score = 0;
      running = true;
      scoreEl.textContent = 'Puan: 0';
      SuKasifleriProgress.unlockBadge('ilk-adim');
      spawnInterval = setInterval(spawnBubble, 550);
      timer = setTimeout(() => {
        running = false;
        clearInterval(spawnInterval);
        SuKasifleriProgress.recordGameScore('bubble', score);
        if (score > 0) { window.SuAnim?.kutla(); SuSes.efekt('basari'); pofi('kutla', 'Köpük köpük!'); }
        stage.innerHTML = '<div class="bubble-stage__msg">Süre bitti! ' + score + ' baloncuk patlattın.<br>Tekrar oynamak için Başlat’a bas.</div>';
      }, 20000);
    }

    if (startBtn) startBtn.addEventListener('click', start);
    kapaninca('bubble', () => { if (!running) return; running = false; clearInterval(spawnInterval); clearTimeout(timer); stage.innerHTML = '<div class="bubble-stage__msg">Başlat’a basınca baloncuklar yükselmeye başlar.</div>'; });
  })();

  /* ---------- OYUN 5: Doğru Kutuya Ayır ---------- */
  (function initSortGame() {
    const iconEl = document.getElementById('sort-icon');
    const textEl = document.getElementById('sort-text');
    const scoreEl = document.getElementById('sort-score');
    const startBtn = document.getElementById('sort-start');
    const goodBtn = document.getElementById('sort-good');
    const badBtn = document.getElementById('sort-bad');
    if (!iconEl) return;

    const items = [
      { icon: '<path d="M10 78L74 34l8 11L18 90Z" fill="#FF6A5E"/><path d="M74 34L98 18l9 12-25 15Z" fill="#fff"/><path d="M80 22l-6-10M88 17l-6-10M96 12l-6-9" stroke="#1FA0CC"/>', text: 'Diş fırçalarken musluğu kapatmak', good: true },
      { icon: '<path d="M30 100V26Q30 12 46 12T62 26" fill="none"/><path d="M44 28H82L90 44H36Z" fill="#B9D7E4"/><path d="M46 56l-3 14M63 56v14M80 56l3 14M42 82l-3 14M63 82v14M84 82l3 14" stroke="#1FA0CC"/>', text: 'Duş alırken musluğu boşuna açık bırakmak', good: false },
      { icon: '<path d="M18 10H102V104H18Z" fill="#B9D7E4"/><path d="M28 34H92V94H28Z" fill="#EAF6F8"/><circle cx="48" cy="66" r="15" fill="#FFC61A"/><circle cx="74" cy="66" r="15" fill="#FF8FB8"/><path d="M30 22h18M88 22h2"/>', text: 'Bulaşık makinesini dolu çalıştırmak', good: true },
      { icon: '<path d="M34 40a14 14 0 0 1 2-28 22 22 0 0 1 40 2 13 13 0 0 1 0 26Z" fill="#fff"/><path d="M44 48l-3 9M60 48l-3 9M76 48l-3 9" stroke="#1FA0CC"/><path d="M30 66H90L84 104H36Z" fill="#5DB35A"/><path d="M32 74q14 6 28 0t28 0" stroke="#1FA0CC"/>', text: 'Yağmur suyunu biriktirip bitkileri sulamak', good: true },
      { icon: '<path d="M8 30h14v40H8zM22 38h40q28 0 28 32H70q0-14-12-14H22Z" fill="#B9D7E4"/><path d="M30 20h34" stroke-width="9" stroke="#C93A32"/><path d="M47 22v16"/><path d="M80 78c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z" fill="#1FB4DC"/>', text: 'Bozuk musluğu haber vermeden bırakmak', good: false },
      { icon: '<path d="M44 104V22Q44 8 58 8T72 22" fill="none"/><path d="M56 24H92L98 38H50Z" fill="#B9D7E4"/><path d="M60 48l-2 12M74 48v12M88 48l2 12" stroke="#1FA0CC"/><circle cx="28" cy="62" r="20" fill="#FFC61A"/><path d="M28 50v13l8 6"/>', text: 'Küvet doldurmak yerine kısa duş almak', good: true },
      { icon: '<path d="M14 70q2-16 16-16l10-18h36l12 18q18 0 18 18v16H14Z" fill="#FF6A5E"/><path d="M44 44h26l6 10H38Z" fill="#CDEFFA"/><circle cx="36" cy="88" r="11" fill="#0B1D4D"/><circle cx="84" cy="88" r="11" fill="#0B1D4D"/><path d="M4 14q22-10 34 10M10 26q16-4 22 8" stroke="#1FA0CC" fill="none"/>', text: 'Arabayı hortumla uzun süre yıkamak', good: false },
      { icon: '<path d="M8 38h14v40H8zM22 46h40q28 0 28 32H70q0-14-12-14H22Z" fill="#B9D7E4"/><path d="M30 28h34" stroke-width="9" stroke="#5DB35A"/><path d="M47 30v16"/><path d="M66 94l10 10 22-24" fill="none" stroke="#4E9A4B" stroke-width="8"/>', text: 'Kullanılmayan musluğu sıkıca kapatmak', good: true }
    ];

    let score = 0;
    let currentIndex = 0;
    let running = false;
    let order = [];

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function showNext() {
      if (currentIndex >= order.length) {
        running = false;
        SuKasifleriProgress.recordGameScore('sort', score);
        if (score > 0) { window.SuAnim?.kutla(); SuSes.efekt('basari'); pofi('kutla'); }
        textEl.textContent = 'Bitti! ' + order.length + ' kartın ' + score + ' tanesini doğru ayırdın.';
        iconEl.innerHTML = '<img src="assets/karakter/pofi-mutlu.webp" alt="">';
        return;
      }
      const item = items[order[currentIndex]];
      iconEl.innerHTML = '<svg viewBox="0 0 114 110" aria-hidden="true"><g fill="none" ' + L + '>' + item.icon + '</g></svg>';
      textEl.textContent = item.text;
    }

    function answer(isGood) {
      if (!running) return;
      const item = items[order[currentIndex]];
      if (item.good === isGood) {
        score += 1;
        scoreEl.textContent = 'Puan: ' + score;
        if (score >= 6) SuKasifleriProgress.unlockBadge('geri-donusum-kahramani');
        window.SuAnim?.zipla(iconEl); SuSes.efekt('dogru'); pofi('sevin');
      } else {
        SuSes.efekt('merak'); pofi('dusun', item.good ? 'Bu aslında suyu koruyor!' : 'Burada su boşuna akıyor.');
        window.SuAnim?.salla(document.getElementById('sort-stage'));
      }
      currentIndex += 1;
      showNext();
    }

    function start() {
      score = 0;
      currentIndex = 0;
      running = true;
      order = shuffle(items.map((_, i) => i));
      scoreEl.textContent = 'Puan: 0';
      SuKasifleriProgress.unlockBadge('ilk-adim');
      showNext();
    }

    if (startBtn) startBtn.addEventListener('click', start);
    if (goodBtn) goodBtn.addEventListener('click', () => answer(true));
    if (badBtn) badBtn.addEventListener('click', () => answer(false));
  })();

  /* ---------- OYUN 6: Hafıza Kartı Eşleştirme ---------- */
  (function initMemoryGame() {
    const stage = document.getElementById('memory-stage');
    const scoreEl = document.getElementById('memory-score');
    const resetBtnMemory = document.getElementById('memory-reset');
    if (!stage) return;

    const symbols = [['Damla', 'karakter/damla-mutlu'], ['Pofi', 'karakter/pofi-mutlu'], ['Mavi', 'karakter/mavi-oku'], ['Toska', 'karakter/toska-mutlu'], ['Çıtır', 'karakter/citir-mutlu'], ['Balık', 'nesne/balik-a1']];

    let flipped = [];
    let matchedCount = 0;
    let moves = 0;
    let lock = false;

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function build() {
      stage.innerHTML = '';
      flipped = [];
      matchedCount = 0;
      moves = 0;
      lock = false;
      scoreEl.textContent = 'Hamle: 0';

      const deck = shuffle(symbols.concat(symbols));
      deck.forEach((symbol) => {
        const card = document.createElement('button'); card.type = 'button'; card.dataset.sessiz = '';
        card.className = 'memory-card';
        card.dataset.symbol = symbol[0]; card.setAttribute('aria-label', 'Kapalı kart');
        card.innerHTML = '<span class="memory-card__ic"><span class="memory-card__yuz memory-card__on"></span><span class="memory-card__yuz memory-card__arka"><img src="assets/' + symbol[1] + '.webp" alt=""></span></span>';
        card.addEventListener('click', () => flipCard(card));
        stage.appendChild(card);
      });
    }

    function flipCard(card) {
      if (lock) return;
      if (card.classList.contains('is-flipped') || card.classList.contains('is-matched')) return;
      if (flipped.length >= 2) return;

      card.classList.add('is-flipped');
      card.setAttribute('aria-label', card.dataset.symbol); SuSes.efekt('sayfa');
      flipped.push(card);

      if (flipped.length === 2) {
        moves += 1;
        scoreEl.textContent = 'Hamle: ' + moves;
        lock = true;
        const [a, b] = flipped;
        if (a.dataset.symbol === b.dataset.symbol) {
          a.classList.add('is-matched');
          b.classList.add('is-matched');
          flipped = [];
          lock = false;
          matchedCount += 1; SuSes.efekt('dogru'); pofi('sevin');
          if (matchedCount >= symbols.length) {
            window.SuAnim?.kutla(); SuSes.efekt('basari'); pofi('kutla', moves + ' hamlede buldun!');
            SuKasifleriProgress.recordGameScore('memory', moves, { lowerIsBetter: true });
            SuKasifleriProgress.unlockBadge('hafiza-sampiyonu');
          }
        } else {
          a.classList.add('is-wrong');
          b.classList.add('is-wrong');
          setTimeout(() => {
            a.classList.remove('is-flipped', 'is-wrong');
            b.classList.remove('is-flipped', 'is-wrong');
            a.setAttribute('aria-label', 'Kapalı kart');
            b.setAttribute('aria-label', 'Kapalı kart');
            flipped = [];
            lock = false;
          }, 950);
        }
      }
    }

    if (resetBtnMemory) resetBtnMemory.addEventListener('click', build);
    build();
  })();

});