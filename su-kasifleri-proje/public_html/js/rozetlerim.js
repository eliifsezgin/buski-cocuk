// ============================================
// HAZİNE SANDIĞIM — seviye ve rozetler
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const ilerleme = SuKasifleriProgress, $ = (i) => document.getElementById(i);
  const s = ilerleme.load(), sv = ilerleme.getLevel(s.points), son = ilerleme.getNextLevel(s.points), ad = ilerleme.getProfile().name;
  SuKasif.ciz($('kasifim'));
  $('level-title').textContent = sv.title; $('level-greeting').textContent = ad ? `Merhaba ${ad}, şu anki seviyen` : 'Şu anki seviyen';
  $('level-bar-fill').style.width = (son ? Math.min(100, (s.points - sv.min) / (son.min - sv.min) * 100) : 100) + '%';
  $('level-hint').textContent = son ? `${s.points} su damlan var. ${son.title} olmana ${son.min - s.points} damla kaldı.` : `${s.points} su damlan var. En yüksek seviyedesin!`;
  $('badge-grid').innerHTML = Object.entries(ilerleme.BADGES).sort(([a], [b]) => s.badges.includes(b) - s.badges.includes(a)).map(([id, b]) => { const v = s.badges.includes(id); return `<div class="badge-card ${v ? 'is-unlocked' : 'is-locked'}">${ilerleme.madalya(b, 78)}<div><h3>${b.title}</h3><p>${v ? b.desc : 'Henüz seni bekliyor'}</p></div></div>`; }).join('');
  $('progress-reset').addEventListener('click', () => { if (confirm('Bütün su damlaların, rozetlerin ve kâşif seçimlerin silinecek. Emin misin?')) { localStorage.removeItem('su-kasifleri-ilerleme'); location.reload(); } });
});
