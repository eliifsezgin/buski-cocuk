// ============================================
// ETKİNLİKLER SAYFASI — Filtre
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  if (window.SuKasifleriProgress) SuKasifleriProgress.unlockBadge('meydan-ziyaretcisi');

  const filterBtns = document.querySelectorAll('.event-filter-btn');
  const cards = document.querySelectorAll('.event-card');
  const emptyState = document.querySelector('.event-empty');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const status = btn.dataset.filter;
      let visibleCount = 0;

      cards.forEach((card) => {
        const match = status === 'all' || card.dataset.status === status;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    });
  });

});