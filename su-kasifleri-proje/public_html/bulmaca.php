<?php
require_once  __DIR__ . '/../config/db.php' ;

$kelimeler = $pdo->query('SELECT kelime FROM bulmaca_kelimeler WHERE aktif = 1 ORDER BY sira, id')
                  ->fetchAll(PDO::FETCH_COLUMN);
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bulmaca masası | Su Kâşifleri</title>
<meta name="description" content="Su temalı kelime bulmaca, labirent ve sayıya göre boyama.">
<meta name="theme-color" content="#FFF9EE">
<script>(function(k){try{var h=localStorage.getItem('su-kasifleri-hareket'),g=sessionStorage.getItem('su-gecis');sessionStorage.removeItem('su-gecis');if(h==='az'||(h!=='tam'&&matchMedia('(prefers-reduced-motion: reduce)').matches))k.classList.add('az-hareket');else if(g)k.classList.add('giris-'+g)}catch(e){}})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icons/icon-192.png">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/karakter.css">
<link rel="stylesheet" href="css/bulmaca.css">
</head>
<body class="yer-atolye" data-ses="atolye">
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
<section class="kapak no-print"><img class="kapak__resim" src="assets/mekan/atolye.webp" alt="" style="--odak:92% 78%" width="1672" height="941"><div class="kapak__ic"><div class="kapak__yazi"><h1>Bulmaca masası</h1><p>Kelime avı, labirent ve sayıyla boyama. Hangisiyle başlayalım?</p></div><span class="kar" id="pofi" data-kar="pofi" data-duygu="merak" data-tikla="Bir harfi buldun mu gerisi gelir.|Labirentte kaybolursan geri dönmek serbest!"></span></div><svg class="dalga-kenar" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 46V24C90 6 190 4 300 18S520 42 660 26 900 2 1040 14 1290 40 1440 18V46Z"/></svg></section><div class="puzzle-wrap">

  <div class="puzzle-tabs no-print">
    <button class="puzzle-tab is-active" data-target="panel-kelime" type="button">Kelime Bulmaca</button>
    <button class="puzzle-tab" data-target="panel-labirent" type="button">Labirent</button>
    <button class="puzzle-tab" data-target="panel-sayi" type="button">Sayıyla boya</button>
  </div>

  <div class="puzzle-panel" id="panel-kelime">
    <div class="puzzle-panel__card">
      <div class="puzzle-panel__header">
        <div>
          <h2 class="puzzle-panel__title">Su Kelimeleri Bulmacası</h2>
          <p class="puzzle-panel__desc">Aşağıdaki kelimeleri harf tablosunda bul! Bir harften başlayıp sürükleyerek kelimeyi işaretle.</p>
        </div>
        <div class="puzzle-panel__actions">
          <button class="game-btn game-btn--reset" id="wordsearch-new" type="button">Yeni Tablo</button>
        </div>
      </div>
      <div class="wordsearch-layout">
        <div class="wordsearch-grid" id="wordsearch-grid" aria-label="Kelime bulmaca tablosu"></div>
        <div class="wordsearch-words">
          <div class="wordsearch-words__title">Bulunacak Kelimeler</div>
          <ul class="wordsearch-words__list" id="wordsearch-words"></ul>
          <div class="wordsearch-progress" id="wordsearch-progress"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="puzzle-panel" id="panel-labirent" hidden>
    <div class="puzzle-panel__card">
      <div class="puzzle-panel__header">
        <div>
          <h2 class="puzzle-panel__title">Damla'nın Yolunu Bul!</h2>
          <p class="puzzle-panel__desc">Damla’yı denize götür: ok tuşlarını, yön düğmelerini ya da parmağını kullan. İstersen yazdırıp kâğıtta çöz.</p>
        </div>
        <div class="puzzle-panel__actions">
          <button class="game-btn game-btn--reset" id="maze-new" type="button">Yeni Labirent</button>
          <button class="game-btn game-btn--start" id="maze-print" type="button">Yazdır</button>
        </div>
      </div>
      <div class="maze-stage" id="maze-stage"></div><div class="yon no-print" role="group" aria-label="Yön düğmeleri"><button type="button" data-yon="0,-1" aria-label="Yukarı">▲</button><button type="button" data-yon="-1,0" aria-label="Sola">◀</button><button type="button" data-yon="1,0" aria-label="Sağa">▶</button><button type="button" data-yon="0,1" aria-label="Aşağı">▼</button></div><p class="labirent-durum no-print" id="labirent-durum" role="status"></p>
    </div>
  </div>

  <div class="puzzle-panel" id="panel-sayi" hidden>
    <div class="puzzle-panel__card">
      <div class="puzzle-panel__header">
        <div>
          <h2 class="puzzle-panel__title">Sayıya Göre Boya</h2>
          <p class="puzzle-panel__desc">Alttaki renk numaralarından birini seç, sonra resimde aynı numarayı taşıyan bölgeye tıkla!</p>
        </div>
        <div class="puzzle-panel__actions">
          <button class="game-btn game-btn--reset" id="numcolor-reset" type="button">Temizle</button>
        </div>
      </div>
      <div class="numcolor-layout">
        <div class="numcolor-stage" id="numcolor-stage"></div>
        <div class="numcolor-legend" id="numcolor-legend"></div>
      </div>
      <div class="numcolor-status" id="numcolor-status"></div>
    </div>
  </div>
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
<script>window.BULMACA_KELIMELER = <?= json_encode(array_values($kelimeler), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;</script>
<script src="js/progress.js"></script>
<script src="js/main.js"></script>
<script src="js/animasyon.js"></script>
<script src="js/audio.js"></script>
<script src="js/karakter.js"></script>
<script src="js/bulmaca.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('bulmaca')});</script>
</body>
</html>
