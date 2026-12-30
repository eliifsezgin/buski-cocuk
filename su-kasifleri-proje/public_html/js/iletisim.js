// Şişedeki mesaj: oyun formudur, yazılan hiçbir yere gönderilmez ve kaydedilmez
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('message-form'), oldu = document.getElementById('message-success'); if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const ad = document.getElementById('mf-name').value.trim(), yazi = document.getElementById('mf-text').value.trim(); if (!ad || !yazi) return;
    form.reset(); form.hidden = true; oldu.hidden = false; oldu.querySelector('.message-success__text').textContent = `Ne güzel yazdın, ${ad}! Bu bir oyun olduğu için mesajın kaydedilmedi ve kimseye gönderilmedi.`;
    oldu.focus({ preventScroll: true }); oldu.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => SuSes.efekt('sicrama'), 1100); SuKar.durum('#damla', 'kutla'); SuKar.soyle('#damla', 'Şişeni gördüm, hemen peşindeyim!'); SuKasifleriProgress.unlockBadge('mesaj-kahramani');
  });
  document.getElementById('yeni-mesaj').addEventListener('click', () => { oldu.hidden = true; form.hidden = false; document.getElementById('mf-name').focus(); });
});
