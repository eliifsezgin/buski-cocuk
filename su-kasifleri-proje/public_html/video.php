<?php
require_once  __DIR__ . '/../config/db.php' ;

$kategoriEtiketleri = [
    'dongu'    => 'Su Döngüsü',
    'tasarruf' => 'Su Tasarrufu',
    'deniz'    => 'Deniz Canlıları',
    'macera'   => "Damla'nın Maceraları",
    'doga'     => 'Doğa ve Çevre',
];

$videolar = $pdo->query('SELECT * FROM videolar WHERE aktif = 1 ORDER BY sira, id')->fetchAll();

/* Dosyası henüz yüklenmemiş videolar "Yakında" olarak görünür */
foreach ($videolar as &$v) {
    $v['hazir'] = (bool) preg_match('~^https?://~', $v['video_src']) || is_file(__DIR__ . '/' . $v['video_src']);
}
unset($v);
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Çıtır’ın açık hava sineması | Su Kâşifleri</title>
<meta name="description" content="Gün batımında, deniz kıyısında çizgi filmler: su döngüsü, su tasarrufu, deniz canlıları ve Damla’nın maceraları.">
<meta name="theme-color" content="#FFF9EE">
<script>(function(k){try{var h=localStorage.getItem('su-kasifleri-hareket'),g=sessionStorage.getItem('su-gecis');sessionStorage.removeItem('su-gecis');if(h==='az'||(h!=='tam'&&matchMedia('(prefers-reduced-motion: reduce)').matches))k.classList.add('az-hareket');else if(g)k.classList.add('giris-'+g)}catch(e){}})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icons/icon-192.png">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/karakter.css">
<link rel="stylesheet" href="css/sahne.css">
<link rel="stylesheet" href="css/video.css">
</head>
<body class="yer-sinema" data-ses="aksam">
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust no-print">
  <div class="ust__ic">
    <a class="marka" href="index.html" aria-label="Su Kâşifleri ana sayfa"><img src="assets/karakter/damla-mutlu.webp" alt="" width="46" height="54"><span>Su Kâşifleri</span></a>
    <nav aria-label="Ana menü"><ul class="yollar"><li><a href="kesif-koyu.html">Keşif Koyu</a></li><li><a href="oyunlar.html">Oyunlar</a></li><li><a href="boyama.php">Boyama</a></li><li><a href="hikaye-kosesi.php">Hikâyeler</a></li><li><a href="bilgi.php">Laboratuvar</a></li><li><a href="video.php" aria-current="page">Sinema</a></li></ul></nav>
    <button class="ust__dugme" type="button" data-ses-dugmesi data-sessiz aria-pressed="true" aria-label="Ses"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v6h5l6 5V6l-6 5Z" fill="#FFC61A"/><path class="acikken" d="M19 10.5q2.6 3.5 0 7M22 7.5q5 6.5 0 13"/><path class="kapaliyken" d="M19.5 11l5.5 6M25 11l-5.5 6"/></svg></button>
    <button class="ust__dugme" type="button" data-hareket-dugmesi aria-pressed="true" aria-label="Hareketli çizimler"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="acikken" d="M3 10q4-5 8 0t8 0 6-1M3 18q4-5 8 0t8 0 6-1" stroke="#1FA0CC"/><path class="kapaliyken" d="M4 10h20M4 18h20"/></svg></button>
    <a class="progress-widget" id="progress-widget" href="profil.html"></a>
    <button class="yerler-ac" type="button" data-pano="tum-yerler" aria-label="Tüm yerler"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1D4D" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 21C6 15 5 12.500 5 9.500a7 7 0 0 1 14 0C19 12.500 18 15 12 21Z" fill="#FFF9EE"/><circle cx="12" cy="9.500" r="2.300" fill="#FF6A5E"/></svg><span>Tüm yerler</span></button>
  </div>
</header>
<main id="icerik">
<section class="sahne" data-sahne="sinema" data-odak="50.5">
  <div class="sahne__kaydir"><div class="sahne__dunya">
    <img class="sahne__zemin" src="assets/mekan/sinema.webp" alt="Gün batımında deniz kıyısında ip ışıklarıyla süslü, kumaş perdeli açık hava sineması" width="1672" height="941" fetchpriority="high">
    <span class="k projektor-isik" style="--x:330;--y:130;--w:955;--h:560" aria-hidden="true"></span>
    <div class="sinema-karart" aria-hidden="true"></div>
    <div class="perde" id="perde" data-durum="bekle">
      <div class="perde__bekle"><h1>Açık hava sineması</h1><p>Bir film seç, ışıkları kısalım.</p><button class="btn" type="button" id="ilk-film">İlk filmi başlat</button></div>
      <div class="film" id="film" hidden aria-live="off"></div>
      <video id="video" playsinline hidden></video>
      <p class="perde__altyazi" id="altyazi" hidden></p>
      <div class="perde__son" id="perde-son" hidden><strong>Son</strong><div><button class="btn" type="button" id="tekrar">Yeniden izle</button><button class="btn btn--acik" type="button" id="siradaki">Sıradaki film</button></div></div>
    </div>
<span class="kar " data-kar="citir" data-tikla="Kanatlar hazır, kamera çalışıyor!|Patlamış mısırı ben yemedim. Rüzgâr yedi!|Filmden sonra hangisini sevdin, bana anlat." id="citir" style="--x:1130;--y:905;--w:300"></span>
  </div></div>
  <div class="kumanda" id="kumanda" hidden>
    <button type="button" id="oynat" aria-label="Duraklat" data-sessiz><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path class="dur" d="M6 4h6v20H6ZM16 4h6v20h-6Z"/><path class="git" d="M7 3L24 14 7 25Z"/></svg></button>
    <div class="kumanda__orta"><b id="film-adi"></b><input type="range" id="konum" min="0" max="1000" value="0" aria-label="Filmin neresi"></div>
    <button type="button" id="anlat" aria-pressed="true" aria-label="Çıtır anlatsın" data-sessiz><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M3 10v8h6l7 6V4L9 10Z"/><path d="M20 9q4 5 0 10" fill="none" stroke="#0B1D4D" stroke-width="3" stroke-linecap="round"/></svg></button>
    <button type="button" id="buyut" aria-label="Perdeyi büyüt"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M4 11V4h7M17 4h7v7M24 17v7h-7M11 24H4v-7" fill="none" stroke="#0B1D4D" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button type="button" id="film-kapat" aria-label="Filmi kapat"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M6 6l16 16M22 6L6 22" stroke="#0B1D4D" stroke-width="4" stroke-linecap="round"/></svg></button>
  </div>
  
</section>
<div class="afisler"><div class="bolum">
  <h2 class="bolum__baslik">Bu akşam ne izleyelim?</h2>
  <div class="filter-bar" role="group" aria-label="Film türleri">
    <button class="filter-btn is-active" data-filter="all" type="button" aria-pressed="true">Hepsi</button>
    <?php foreach ($kategoriEtiketleri as $kk => $kv): ?><button class="filter-btn" data-filter="<?= $kk ?>" type="button" aria-pressed="false"><?= htmlspecialchars($kv) ?></button>
    <?php endforeach; ?>
  </div>
  <div class="video-grid">
    <button type="button" class="video-card" data-category="dongu" data-title="Suyun bitmeyen yolculuğu" data-film="film-dongu"><span class="video-card__thumb"><img src="assets/hikaye/1-3.webp" alt="" loading="lazy"><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span></span><span class="video-card__title">Suyun bitmeyen yolculuğu</span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri['dongu']) ?>, <span data-sure="film-dongu"></span></span></button>
    <button type="button" class="video-card" data-category="tasarruf" data-title="Musluğun küçük sırrı" data-film="film-tasarruf"><span class="video-card__thumb"><img src="assets/hikaye/2-5.webp" alt="" loading="lazy"><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span></span><span class="video-card__title">Musluğun küçük sırrı</span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri['tasarruf']) ?>, <span data-sure="film-tasarruf"></span></span></button>
    <button type="button" class="video-card" data-category="deniz" data-title="Denizin komşuları" data-film="film-deniz"><span class="video-card__thumb"><img src="assets/mekan/derinlik-kucuk.webp" alt="" loading="lazy"><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span></span><span class="video-card__title">Denizin komşuları</span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri['deniz']) ?>, <span data-sure="film-deniz"></span></span></button>
    <button type="button" class="video-card" data-category="macera" data-title="Damla’nın bir günü" data-film="film-macera"><span class="video-card__thumb"><img src="assets/mekan/kesif-koyu-kucuk.webp" alt="" loading="lazy"><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span></span><span class="video-card__title">Damla’nın bir günü</span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri['macera']) ?>, <span data-sure="film-macera"></span></span></button>
    <button type="button" class="video-card" data-category="doga" data-title="Kıyıyı kim temizler?" data-film="film-doga"><span class="video-card__thumb"><img src="assets/hikaye/3-5.webp" alt="" loading="lazy"><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span></span><span class="video-card__title">Kıyıyı kim temizler?</span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri['doga']) ?>, <span data-sure="film-doga"></span></span></button>
    <?php foreach ($videolar as $v): $kucuk = ['dongu' => 'hikaye/1-2', 'tasarruf' => 'hikaye/1-7', 'macera' => 'mekan/ana-sayfa-kucuk', 'deniz' => 'mekan/derinlik-kucuk', 'doga' => 'mekan/laboratuvar-kucuk'][$v['kategori']] ?? 'mekan/sinema-kucuk'; ?>
    <button type="button" class="video-card<?= $v['hazir'] ? '' : ' video-card--yakinda' ?>" data-category="<?= htmlspecialchars($v['kategori']) ?>" data-title="<?= htmlspecialchars($v['baslik']) ?>" data-src="<?= htmlspecialchars($v['video_src']) ?>"<?= $v['hazir'] ? '' : ' data-yakinda' ?>><span class="video-card__thumb"><?php if (!empty($v['ikon_svg'])): ?><?= $v['ikon_svg'] /* admin panelden girilen SVG, kasıtlı olarak escape edilmiyor */ ?><?php else: ?><img src="assets/<?= $kucuk ?>.webp" alt="" loading="lazy"><?php endif; ?><?php if ($v['hazir']): ?><span class="video-card__play"><svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" fill="#0B1D4D"><path d="M7 3L24 14 7 25Z"/></svg></span><?php else: ?><span class="yakinda">Yakında</span><?php endif; ?></span><span class="video-card__title"><?= htmlspecialchars($v['baslik']) ?></span><span class="video-card__meta"><?= htmlspecialchars($kategoriEtiketleri[$v['kategori']] ?? $v['kategori']) ?><?= $v['hazir'] ? ', ' . htmlspecialchars((string) $v['sure']) : '' ?></span></button>
    <?php endforeach; ?>
  </div>
  <p class="video-empty" hidden>Bu türde henüz film yok. Başka bir tür seçelim mi?</p>
</div></div>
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
<script src="js/sahne.js"></script>
<script src="js/filmler.js"></script>
<script src="js/video.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('video')});</script>
</body>
</html>
