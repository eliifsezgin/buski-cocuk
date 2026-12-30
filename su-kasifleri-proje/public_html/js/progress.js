// ============================================
// SU KÂŞİFLERİ — İlerleme Motoru (Puan, Seviye, Rozet)
// ============================================

const SuKasifleriProgress = (function () {
  const STORAGE_KEY = 'su-kasifleri-ilerleme';

  const BADGES = {
    'ilk-adim': { title: 'İlk Adım', desc: 'Sitede ilk kez bir oyun oynadın!', icon: '👣', points: 10 },
    'damla-avcisi': { title: 'Damla Avcısı', desc: 'Damlayı Yakala oyununda 15 puan topladın.', icon: '💧', points: 15 },
    'musluk-kahramani': { title: 'Musluk Kahramanı', desc: 'Musluğu Kapat oyununda 10 puan topladın.', icon: '🚰', points: 15 },
    'dongu-bilgini': { title: 'Döngü Bilgini', desc: 'Su Döngüsü bulmacasını doğru sıraladın.', icon: '🌧️', points: 15 },
    'renk-ustasi': { title: 'Renk Ustası', desc: 'Bir boyama resmini tamamlayıp indirdin.', icon: '🎨', points: 15 },
    'sinema-sever': { title: 'Sinema Sever', desc: '3 farklı video izledin.', icon: '🎬', points: 15 },
    'orman-kasifi': { title: 'Orman Kâşifi', desc: "Araştırma defterindeki bütün sayfaları açtın.", icon: '🌳', points: 15 },
    'meydan-ziyaretcisi': { title: 'Meydan Ziyaretçisi', desc: "Sahil panosuna uğradın.", icon: '🎉', points: 10 },
    'baloncuk-patlatici': { title: 'Baloncuk Patlatıcı', desc: 'Baloncuk Patlat oyununda 12 puan topladın.', icon: '🫧', points: 15 },
    'geri-donusum-kahramani': { title: 'Geri Dönüşüm Kahramanı', desc: "Doğru Kutuya Ayır oyununda 6 doğru bildin.", icon: '♻️', points: 15 },
    'hafiza-sampiyonu': { title: 'Hafıza Şampiyonu', desc: 'Hafıza Kartı Eşleştirme oyununu tamamladın.', icon: '🧠', points: 15 },
        'tam-kasif': { title: 'Tam Kâşif', desc: 'Sitenin tüm bölümlerini gezdin!', icon: '🧭', points: 30 },
        'mesaj-kahramani': { title: 'Mesaj Kahramanı', desc: "Damla'ya bir mesaj yazdın.", icon: '✉️', points: 15 },
    'kelime-avcisi': { title: 'Kelime Avcısı', desc: 'Kelime bulmacasındaki tüm kelimeleri buldun.', icon: '🔍', points: 15 },
    'labirent-gezgini': { title: 'Labirent Gezgini', desc: 'Damla’yı labirentten geçirdin ya da labirenti yazdırdın.', icon: '🌀', points: 10 },
        'sayi-boyacisi': { title: 'Sayı Boyacısı', desc: 'Boyalı-sayı etkinliğini tamamladın.', icon: '🎨', points: 15 },
    'kasif-kimligi': { title: 'Kâşif Kimliği', desc: 'Profilini oluşturup avatarını seçtin.', icon: '🪪', points: 10 },
        'su-hesapcisi': { title: 'Su Hesapçısı', desc: 'Su tasarrufu testini tamamladın.', icon: '📊', points: 15 },
        'hikaye-sever': { title: 'Hikâye Sever', desc: "Masal kütüphanesinde bir kitabın sayfalarını çevirdin.", icon: '📖', points: 15 },
    // Yeni mekânların rozetleri
    'minik-kasif': { title: 'Minik Kâşif', desc: 'Üç farklı yeri gezdin.', icon: '🧭', resim: 'assets/karakter/damla-isaret.webp', points: 10 },
    'su-dedektifi': { title: 'Su Dedektifi', desc: 'Keşif Koyu’ndaki bütün doğa nesnelerini inceledin.', icon: '🔎', resim: 'assets/kasif/buyutec.webp', points: 15 },
    'deniz-dostu': { title: 'Deniz Dostu', desc: 'Mikroskoptaki bütün minik canlıları buldun.', icon: '🐟', resim: 'assets/nesne/balik-a1.webp', points: 15 },
    'tasarruf-kahramani': { title: 'Tasarruf Kahramanı', desc: 'Günlük su testini tamamladın.', icon: '🚿', resim: 'assets/karakter/parca/filiz-damla.webp', points: 15 },
    'hikaye-ustasi': { title: 'Hikâye Ustası', desc: 'Üç hikâyeyi bitirip mini soruları yanıtladın.', icon: '📚', resim: 'assets/karakter/mavi-oku.webp', points: 20 },
    'doga-koruyucusu': { title: 'Doğa Koruyucusu', desc: 'Bir günün üç görevini de tamamladın.', icon: '🌿', resim: 'assets/karakter/toska-mutlu.webp', points: 20 },
  };

  const LEVELS = [
    { min: 0, title: 'Çırak Kâşif', icon: '🌱' },
    { min: 30, title: 'Kâşif', icon: '🧭' },
    { min: 80, title: 'Usta Kâşif', icon: '⭐' },
    { min: 150, title: 'Efsane Kâşif', icon: '👑' },
  ];

      const ALL_PAGES = ['index', 'oyunlar', 'boyama', 'video', 'bilgi', 'hikaye-kosesi', 'bulmaca', 'etkinlikler', 'iletisim', 'hesaplayici', 'kesif-koyu'];
    function defaultState() {
    return { points: 0, badges: [], visitedPages: [], gameScores: { catch: 0, tap: 0 }, videosWatched: [], profile: { name: '', color: '#2FA8D9', hat: 'yok' } };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* sessiz geç */ }
  }

  function getLevel(points) {
    let current = LEVELS[0];
    for (const lvl of LEVELS) { if (points >= lvl.min) current = lvl; }
    return current;
  }

  function getNextLevel(points) {
    return LEVELS.find((lvl) => lvl.min > points) || null;
  }

  function addPoints(amount) {
    const state = load();
    state.points += amount;
    save(state);
    refreshWidget();
    return state;
  }

  function unlockBadge(id, opts) {
    opts = opts || {};
    const state = load();
    if (state.badges.includes(id) || !BADGES[id]) return state;
    state.badges.push(id);
    state.points += BADGES[id].points;
    save(state);
    refreshWidget();
    if (!opts.silent) showToast(BADGES[id]);
    return state;
  }

  function trackPageVisit(pageId) {
    const state = load();
    if (!state.visitedPages.includes(pageId)) {
      state.visitedPages.push(pageId);
      save(state);
    }
    if (ALL_PAGES.every((p) => state.visitedPages.includes(p))) unlockBadge('tam-kasif');
    if (state.visitedPages.length >= 3) unlockBadge('minik-kasif');
    refreshWidget();
  }

  // Yeni mekânlardaki küçük kayıtlar: nesneler, canlılar, hikâyeler… Eski kayda dokunmaz.
  function isle(alan, deger) {
    const state = load(); state.kesif = state.kesif || {}; const l = state.kesif[alan] = state.kesif[alan] || [];
    if (l.includes(deger)) return { yeni: false, liste: l };
    l.push(deger); save(state); return { yeni: true, liste: l };
  }
  // Hikâye ayracı: sayfa verilirse yazar (0 siler), verilmezse okur
  function ayrac(id, sayfa) {
    const state = load(); state.ayrac = state.ayrac || {};
    if (sayfa === undefined) return state.ayrac[id] || 0;
    if (sayfa) state.ayrac[id] = sayfa; else delete state.ayrac[id];
    save(state); return sayfa;
  }
  const liste = (alan) => (load().kesif || {})[alan] || [];

  // opts.lowerIsBetter: hafıza oyunu gibi az hamlenin iyi olduğu oyunlar için
  function recordGameScore(game, score, opts) {
    const state = load();
    const best = state.gameScores[game] || 0;
    const isBetter = (opts && opts.lowerIsBetter) ? (!best || score < best) : score > best;
    if (isBetter) { state.gameScores[game] = score; save(state); }
    unlockBadge('ilk-adim');
    if (game === 'catch' && score >= 15) unlockBadge('damla-avcisi');
    if (game === 'tap' && score >= 10) unlockBadge('musluk-kahramani');
  }

    function recordVideoWatch(videoId) {
    const state = load();
    if (!state.videosWatched.includes(videoId)) { state.videosWatched.push(videoId); save(state); }
    if (state.videosWatched.length >= 3) unlockBadge('sinema-sever');
    refreshWidget();
  }

  function getProfile() {
    return Object.assign({ name: '', color: '#2FA8D9', hat: 'yok' }, load().profile);
  }

  function setProfile(data) {
    const state = load();
    state.profile = Object.assign({ name: '', color: '#2FA8D9', hat: 'yok' }, state.profile, data);
    save(state);
    unlockBadge('kasif-kimligi');
    refreshWidget();
    return state.profile;
  }

  const DAMLA = '<svg viewBox="0 0 22 28" aria-hidden="true"><path d="M11 2C15 9 20 13 20 18.5A9 8.5 0 0 1 2 18.5C2 13 7 9 11 2Z" fill="#1FB4DC" stroke="#0B1D4D" stroke-width="2.6" stroke-linejoin="round"/><path d="M6.6 18.5q.3 3.4 3.6 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  const madalya = (b, m) => '<span class="madalya" style="--m:' + (m || 74) + 'px">' + (b.resim ? '<img src="' + b.resim + '" alt="">' : b.icon) + '</span>';

  function showToast(badge) {
    const toast = document.createElement('div');
    toast.className = 'progress-toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML = madalya(badge, 58) + '<div><div class="progress-toast__label">Yeni rozet!</div><div class="progress-toast__title">' + badge.title + '</div></div>';
    ([...document.querySelectorAll('dialog[open]')].pop() || document.body).appendChild(toast);
    window.SuSes?.efekt('rozet');
    document.querySelector('.kar') && window.SuKar?.durum(document.querySelector('.kar'), 'kutla');
    window.SuAnim?.kutla();
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }

  function refreshWidget() {
    const widget = document.getElementById('progress-widget');
    if (!widget) return;
    const state = load();
    const level = getLevel(state.points);
    widget.innerHTML = DAMLA + '<span class="progress-widget__points">' + state.points + '</span>';
    widget.title = level.title + ' — ' + state.points + ' su damlası';
  }

  document.addEventListener('DOMContentLoaded', refreshWidget);

  return { BADGES, LEVELS, load, getLevel, getNextLevel, addPoints, unlockBadge, trackPageVisit, recordGameScore, recordVideoWatch, getProfile, setProfile, isle, liste, ayrac, madalya, DAMLA };
})();

// `const` window'a eklenmez; diğer dosyalar window.SuKasifleriProgress ile kontrol ediyor.
window.SuKasifleriProgress = SuKasifleriProgress;
