<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/yardimci.php';

$basariMesaji = '';
$hataMesaji = '';

// ---------- Yeni gönderi yükleme ----------
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['gonder'])) {
    $kasifAdi = trim($_POST['kasif_adi'] ?? '');

    if ($kasifAdi === '' || mb_strlen($kasifAdi) > 50) {
        $hataMesaji = 'Lütfen kâşif adını yaz (en fazla 50 karakter).';
    } elseif (empty($_FILES['resim']) || $_FILES['resim']['error'] !== UPLOAD_ERR_OK) {
        $hataMesaji = 'Lütfen bir resim dosyası seç.';
    } else {
        $dosya = $_FILES['resim'];
        $izinliTurler = ['image/png' => 'png', 'image/jpeg' => 'jpg'];
        $mime = mime_content_type($dosya['tmp_name']);

        if (!isset($izinliTurler[$mime])) {
            $hataMesaji = 'Sadece PNG veya JPG resim dosyası yükleyebilirsin.';
        } elseif ($dosya['size'] > 4 * 1024 * 1024) {
            $hataMesaji = 'Resim dosyası çok büyük (en fazla 4 MB olmalı).';
        } elseif (!hizIzni('galeri', 60, 3600)) { // sınıflar aynı IP'yi paylaşabilir
            $hataMesaji = 'Buradan çok fazla resim gönderildi. Lütfen biraz sonra tekrar dene.';
        } else {
            if (!is_dir(GALERI_OZEL)) { mkdir(GALERI_OZEL, 0755, true); }

            $yeniAd = 'gonder-' . bin2hex(random_bytes(8)) . '.' . $izinliTurler[$mime];
            if (move_uploaded_file($dosya['tmp_name'], GALERI_OZEL . $yeniAd)) {
                $stmt = $pdo->prepare("INSERT INTO galeri_gonderiler (kasif_adi, resim_dosyasi, durum) VALUES (?, ?, 'bekliyor')");
                $stmt->execute([$kasifAdi, $yeniAd]);
                $basariMesaji = 'Resmin gönderildi! Bir yetişkin onayladıktan sonra galeride görünecek.';
            } else {
                $hataMesaji = 'Resim yüklenirken bir sorun oluştu, tekrar dener misin?';
            }
        }
    }
}

$onayliResimler = $pdo->query("SELECT * FROM galeri_gonderiler WHERE durum = 'onaylandi' ORDER BY gonderim_tarihi DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resim galerisi | Su Kâşifleri</title>
<meta name="description" content="Kâşiflerin boyadığı resimleri gör, sen de kendi resmini gönder.">
<meta name="theme-color" content="#FFF9EE">
<script>(function(k){try{var h=localStorage.getItem('su-kasifleri-hareket'),g=sessionStorage.getItem('su-gecis');sessionStorage.removeItem('su-gecis');if(h==='az'||(h!=='tam'&&matchMedia('(prefers-reduced-motion: reduce)').matches))k.classList.add('az-hareket');else if(g)k.classList.add('giris-'+g)}catch(e){}})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icons/icon-192.png">
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/karakter.css">
<link rel="stylesheet" href="css/galeri.css">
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
<section class="kapak"><img class="kapak__resim" src="assets/mekan/atolye.webp" alt="" style="--odak:100% 30%" width="1672" height="941"><div class="kapak__ic"><div class="kapak__yazi"><h1>Resim galerisi</h1><p>Kâşiflerin boyadığı resimler burada sergileniyor.</p></div><span class="kar" data-kar="pofi" data-duygu="heyecan" data-tikla="Bu ne güzel renk!|Her resim bir hikâye anlatır."></span></div><svg class="dalga-kenar" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 46V24C90 6 190 4 300 18S520 42 660 26 900 2 1040 14 1290 40 1440 18V46Z"/></svg></section><div class="gallery-wrap">

  <div class="gallery-upload-card" id="gonder">
    <h2 class="gallery-upload-card__title">Resmini Gönder</h2>
    <p class="gallery-upload-card__desc">Şövalede yaptığın resmi PNG olarak indir ya da kâğıda boyayıp fotoğrafını çek, sonra buradan gönder.</p>

    <?php if ($basariMesaji): ?><div class="gallery-msg-ok"><?= htmlspecialchars($basariMesaji) ?></div><?php endif; ?>
    <?php if ($hataMesaji): ?><div class="gallery-msg-err"><?= htmlspecialchars($hataMesaji) ?></div><?php endif; ?>

    <form class="gallery-form" method="post" action="galeri.php#gonder" enctype="multipart/form-data">
      <label for="kasif_adi">Kâşif Adın</label>
      <input type="text" id="kasif_adi" name="kasif_adi" maxlength="50" required placeholder="Adını yaz">

      <label for="resim">Resmin (PNG veya JPG, en fazla 4 MB)</label>
      <input type="file" id="resim" name="resim" accept="image/png,image/jpeg" required>

      <button class="game-btn game-btn--start" type="submit" name="gonder" value="1">Gönder</button>
    </form>

    <p class="gallery-note">Göndermeden önce bir büyüğünden izin al ve gerçek adın yerine takma ad kullan. Gönderdiğin resim önce bir yetişkin tarafından kontrol edilir, onaylandıktan sonra galeride herkese görünür olur. Hemen görünmeyebilir, sabırlı ol!</p>
  </div>

  <?php if (empty($onayliResimler)): ?>
    <p class="gallery-empty">Henüz onaylanmış resim yok, ilk gönderen sen ol!</p>
  <?php else: ?>
  <div class="gallery-grid">
    <?php foreach ($onayliResimler as $r): ?>
    <div class="gallery-card">
      <img src="uploads/galeri/<?= htmlspecialchars($r['resim_dosyasi']) ?>" alt="<?= htmlspecialchars($r['kasif_adi']) ?> adlı kâşifin resmi" loading="lazy">
      <div class="gallery-card__name"><?= htmlspecialchars($r['kasif_adi']) ?></div>
    </div>
    <?php endforeach; ?>
  </div>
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
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('galeri')});</script>
</body>
</html>
