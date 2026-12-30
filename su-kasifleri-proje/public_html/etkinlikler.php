<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/yardimci.php';

$ayKisaltmalari = [1=>'Oca',2=>'Şub',3=>'Mar',4=>'Nis',5=>'May',6=>'Haz',7=>'Tem',8=>'Ağu',9=>'Eyl',10=>'Eki',11=>'Kas',12=>'Ara'];

$etkinlikler = $pdo->query('SELECT * FROM etkinlikler WHERE aktif = 1 ORDER BY tarih DESC')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sahil panosu | Su Kâşifleri</title>
<meta name="description" content="Yarışmalar, okul ziyaretleri ve buluşmalar.">
<meta name="theme-color" content="#FFF9EE">
<script>(function(k){try{var h=localStorage.getItem('su-kasifleri-hareket'),g=sessionStorage.getItem('su-gecis');sessionStorage.removeItem('su-gecis');if(h==='az'||(h!=='tam'&&matchMedia('(prefers-reduced-motion: reduce)').matches))k.classList.add('az-hareket');else if(g)k.classList.add('giris-'+g)}catch(e){}})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icons/icon-192.png">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/karakter.css">
<link rel="stylesheet" href="css/etkinlikler.css">
</head>
<body class="yer-sahil" data-ses="deniz">
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust no-print">
  <div class="ust__ic">
    <a class="marka" href="index.html" aria-label="Su Kâşifleri ana sayfa"><img src="assets/karakter/damla-mutlu.webp" alt="" width="46" height="54"><span>Su Kâşifleri</span></a>
    <nav aria-label="Ana menü"><ul class="yollar"><li><a href="kesif-koyu.html">Keşif Koyu</a></li><li><a href="oyunlar.html">Oyunlar</a></li><li><a href="boyama.php">Boyama</a></li><li><a href="hikaye-kosesi.php">Hikâyeler</a></li><li><a href="bilgi.php">Laboratuvar</a></li><li><a href="video.php">Sinema</a></li></ul></nav>
    <button class="ust__dugme" type="button" data-ses-dugmesi data-sessiz aria-pressed="true" aria-label="Ses"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v6h5l6 5V6l-6 5Z" fill="#FFC61A"/><path class="acikken" d="M19 10.5q2.6 3.5 0 7M22 7.5q5 6.5 0 13"/><path class="kapaliyken" d="M19.5 11l5.5 6M25 11l-5.5 6"/></svg></button>
    <button class="ust__dugme" type="button" data-hareket-dugmesi aria-pressed="true" aria-label="Hareketli çizimler"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="acikken" d="M3 10q4-5 8 0t8 0 6-1M3 18q4-5 8 0t8 0 6-1" stroke="#1FA0CC"/><path class="kapaliyken" d="M4 10h20M4 18h20"/></svg></button>
    <a class="progress-widget" id="progress-widget" href="profil.html"></a>
    <button class="yerler-ac" type="button" data-pano="tum-yerler" aria-label="Tüm yerler"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1D4D" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 21C6 15 5 12.500 5 9.500a7 7 0 0 1 14 0C19 12.500 18 15 12 21Z" fill="#FFF9EE"/><circle cx="12" cy="9.500" r="2.300" fill="#FF6A5E"/></svg><span>Tüm yerler</span></button>
  </div>
</header>
<main id="icerik">
<section class="kapak"><img class="kapak__resim" src="assets/mekan/ana-sayfa.webp" alt="" style="--odak:90% 6%" width="1672" height="941"><div class="kapak__ic"><div class="kapak__yazi"><h1>Sahil panosu</h1><p>Yarışmalar, okul ziyaretleri ve buluşmalar. Çıtır hepsini haber veriyor.</p></div><span class="kar" id="citir" data-kar="citir" data-duygu="mutlu" data-tikla="Son dakika! Deniz bugün de mavi!|Kanatlar hazır, kamera çalışıyor!"></span></div><svg class="dalga-kenar" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 46V24C90 6 190 4 300 18S520 42 660 26 900 2 1040 14 1290 40 1440 18V46Z"/></svg></section>
<div class="events-wrap"><div class="event-filter-bar" role="group" aria-label="Etkinlik zamanı"><button class="event-filter-btn is-active" data-filter="all" type="button" aria-pressed="true">Hepsi</button><button class="event-filter-btn" data-filter="upcoming" type="button" aria-pressed="false">Yaklaşan</button><button class="event-filter-btn" data-filter="past" type="button" aria-pressed="false">Geçmiş</button></div>
<!-- ZAMAN ÇİZELGESİ (veritabanından) -->
  <div class="event-timeline">
    <?php foreach ($etkinlikler as $e):
        $ts  = strtotime($e['tarih']);
        $gun = date('d', $ts);
        $ay  = $ayKisaltmalari[(int) date('n', $ts)];
    ?>
    <div class="event-card" data-status="<?= etkinlikDurumu($e) ?>">
      <div class="event-card__date">
        <span class="event-card__day"><?= $gun ?></span>
        <span class="event-card__month"><?= $ay ?></span>
      </div>
      <div class="event-card__body">
        <?php if (!empty($e['etiket'])): ?>
        <span class="event-card__tag" style="background:<?= htmlspecialchars($e['etiket_renk']) ?>; color:<?= htmlspecialchars($e['etiket_yazi_renk']) ?>;">
          <?= htmlspecialchars($e['etiket']) ?>
        </span>
        <?php endif; ?>
        <h3 class="event-card__title"><?= htmlspecialchars($e['baslik']) ?></h3>
        <p class="event-card__desc"><?= nl2br(htmlspecialchars($e['aciklama'])) ?></p>
      </div>
    </div>
    <?php endforeach; ?>
  </div>

  <p class="event-empty" hidden>Bu bölümde şimdilik etkinlik yok. Yakında burada olacak!</p>
  <?php if (empty($etkinlikler)): ?>
    <p class="event-empty">Henüz etkinlik eklenmedi. Yakında burada olacak!</p>
  <?php endif; ?>
</div>


</main>
<dialog class="pano yerler" id="tum-yerler" aria-labelledby="yerler-baslik"><div class="pano__kagit">
  <h2 class="pano__baslik" id="yerler-baslik">Nereye gidelim?</h2>
  <ul class="yerler__izgara"><li><a class="yer-karti" href="index.html"><img src="assets/mekan/ana-sayfa-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Yüzeyi<small>Ana sayfa</small></a></li><li><a class="yer-karti" href="kesif-koyu.html"><img src="assets/mekan/kesif-koyu-kucuk.webp" alt="" width="560" height="315" loading="lazy">Şelaleli Keşif Koyu<small>Damla ile su döngüsü</small></a></li><li><a class="yer-karti" href="oyunlar.html"><img src="assets/mekan/atolye-kucuk.webp" alt="" width="560" height="315" loading="lazy">Oyun ve Sanat Atölyesi<small>Pofi ile oyunlar</small></a></li><li><a class="yer-karti" href="hikaye-kosesi.php"><img src="assets/mekan/kutuphane-kucuk.webp" alt="" width="560" height="315" loading="lazy">Su Altı Masal Kütüphanesi<small>Mavi ile hikâyeler</small></a></li><li><a class="yer-karti" href="bilgi.php"><img src="assets/mekan/laboratuvar-kucuk.webp" alt="" width="560" height="315" loading="lazy">Doğa Laboratuvarı<small>Toska ile deneyler</small></a></li><li><a class="yer-karti" href="video.php"><img src="assets/mekan/sinema-kucuk.webp" alt="" width="560" height="315" loading="lazy">Açık Hava Sineması<small>Çıtır ile filmler</small></a></li><li><a class="yer-karti" href="index.html#derinlik"><img src="assets/mekan/derinlik-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Derinlikleri<small>Bugün ne keşfedelim?</small></a></li><li><a class="yer-karti" href="profil.html"><img src="assets/mekan/profil-odasi-kucuk.webp" alt="" width="560" height="315" loading="lazy">Kâşif Profil Odası<small>Kâşifini giydir</small></a></li></ul>
  <ul class="yerler__diger"><li><a href="boyama.php">Boyama şövalesi</a></li><li><a href="bulmaca.php">Bulmacalar</a></li><li><a href="galeri.php">Resim galerisi</a></li><li><a href="hesaplayici.html">Su tasarrufu testi</a></li><li><a href="rozetlerim.html">Hazine sandığım</a></li><li><a href="etkinlikler.php">Etkinlikler</a></li><li><a href="ebeveyn.html">Ebeveyn ve öğretmen</a></li><li><a href="iletisim.html">İletişim</a></li></ul>
</div></dialog>

<footer class="alt no-print">
  <svg class="dalga-kenar"  viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true" style="bottom:auto;top:1px;translate:0 -100%;color:var(--laci-koyu)"><path fill="currentColor" d="M0 46V24C90 6 190 4 300 18S520 42 660 26 900 2 1040 14 1290 40 1440 18V46Z"/></svg>
  <div class="alt__ic">
    <div class="alt__marka"><img src="assets/karakter/damla-comel.webp" alt="" width="86" height="90" loading="lazy"><p>Çocuklar için eğlenerek öğrenmeyi hedefleyen su ve doğa bilinci platformu.</p></div>
    <div><h2>Oyna ve boya</h2><ul><li><a href="oyunlar.html">Oyunlar</a></li><li><a href="boyama.php">Boyama</a></li><li><a href="bulmaca.php">Bulmacalar</a></li><li><a href="galeri.php">Resim galerisi</a></li></ul></div>
    <div><h2>Oku, izle, öğren</h2><ul><li><a href="kesif-koyu.html">Keşif Koyu</a></li><li><a href="hikaye-kosesi.php">Hikâyeler</a></li><li><a href="video.php">Sinema</a></li><li><a href="bilgi.php">Laboratuvar</a></li><li><a href="hesaplayici.html">Su tasarrufu testi</a></li></ul></div>
    <div><h2>Büyükler ve kâşifler</h2><ul><li><a href="ebeveyn.html">Ebeveyn ve öğretmen</a></li><li><a href="etkinlikler.php">Etkinlikler</a></li><li><a href="iletisim.html">İletişim</a></li><li><a href="profil.html">Kâşif odam</a></li><li><a href="rozetlerim.html">Hazine sandığım</a></li></ul></div>
  </div>
  <p class="alt__son">© 2026 Su Kâşifleri. Tüm hakları saklıdır.</p>
</footer>
<script src="js/progress.js"></script>
<script src="js/main.js"></script>
<script src="js/animasyon.js"></script>
<script src="js/audio.js"></script>
<script src="js/karakter.js"></script>
<script src="js/etkinlikler.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('etkinlikler')});</script>
</body>
</html>
