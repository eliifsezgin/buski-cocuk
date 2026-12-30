<?php
require_once __DIR__ . '/../config/db.php';

$hikayeler = $pdo->query('SELECT * FROM hikayeler WHERE aktif = 1 ORDER BY sira, id')->fetchAll();

$hikayeIds = array_column($hikayeler, 'id');
$sayfalarByHikaye = [];
if ($hikayeIds) {
    $placeholders = implode(',', array_fill(0, count($hikayeIds), '?'));
    $stmt = $pdo->prepare("SELECT * FROM hikaye_sayfalari WHERE hikaye_id IN ($placeholders) ORDER BY hikaye_id, sayfa_no, id");
    $stmt->execute($hikayeIds);
    foreach ($stmt->fetchAll() as $sayfa) {
        $sayfalarByHikaye[$sayfa['hikaye_id']][] = [
            'sahne' => $sayfa['sahne_svg'],
            'metin' => $sayfa['metin'],
        ];
    }
}

$kitaplar = [];
foreach ($hikayeler as $h) {
    $kitaplar[] = [
        'id'      => $h['id'],
        'baslik'  => $h['baslik'],
        'altBaslik' => $h['alt_baslik'],
        'renk'    => $h['kapak_renk'],
        'ikon'    => $h['kapak_ikon'],
        'sayfalar' => $sayfalarByHikaye[$h['id']] ?? [],
    ];
}

/* Kapaklar: [arka resim, karakter, sırt rengi]. Listede olmayan kitapta paneldeki renk ve ikon görünür. */
$kapaklar = [
    "Damla'nın Gökten Yolculuğu" => ['hikaye/k1', 'damla-zipla', '#0F6E93'],
    "Damla'nın Gökten İnen Yolculuğu" => ['hikaye/k1', 'damla-zipla', '#0F6E93'],
    'Bozuk Musluğun Sırrı' => ['hikaye/2-1', 'damla-sasir', '#3A2A72'],
    'Denizin Sesi' => ['hikaye/k3', 'mavi-mutlu', '#0B2C63'],
];

/* Kitap bitince sorulan mini sorular: s soru, c seçenekler, d doğru sıra, a açıklama, i ipucu */
$sorular = [
    1 => [
        ['s' => 'Damla sabah nerede uyandı?', 'c' => ['Bir bulutun içinde', 'Bir bardakta', 'Bir yaprakta'], 'd' => 0, 'a' => 'Bulutlar milyonlarca minik damladan oluşur.', 'i' => 'Pamuk gibi, yumuşacık bir yerdi…'],
        ['s' => 'Bulut neden karardı?', 'c' => ['Gece oldu', 'Damlalar çoğaldı, ağırlaştı', 'Rüzgâr boyadı'], 'd' => 1, 'a' => 'Damlalar birleşip ağırlaşınca yağmur olur.', 'i' => 'Bulutun içi iyice kalabalıklaşmıştı.'],
        ['s' => 'Ada bardağı dolunca ne yaptı?', 'c' => ['Suyu açık bıraktı', 'Suyu yere döktü', 'Musluğu hemen kapattı'], 'd' => 2, 'a' => 'Diş fırçalarken kapalı musluk her gün litrelerce su korur.', 'i' => '“Bu kadarı yeter,” demişti.'],
    ],
    2 => [
        ['s' => '“Tık tık” sesi nereden geliyordu?', 'c' => ['Saatten', 'Musluktan', 'Kedi Pamuk’tan'], 'd' => 1, 'a' => 'Damlayan musluk sessizce çok su harcar.', 'i' => 'Altında bir kova vardı.'],
        ['s' => 'Musluğun içinde ne eskimişti?', 'c' => ['Conta', 'Rozet', 'Büyüteç'], 'd' => 0, 'a' => 'Conta, suyu tutan küçük bir halkadır.', 'i' => 'Küçücük bir halkaydı, adı C ile başlıyor.'],
        ['s' => 'Kovadaki suyla ne yaptılar?', 'c' => ['Boşa döktüler', 'Çiçekleri suladılar', 'Dondurdular'], 'd' => 1, 'a' => 'Biriken temiz su bitkilere can verir.', 'i' => 'Bahçede susayanlar vardı.'],
    ],
    'Denizin Sesi' => [
        ['s' => 'Kabuk neden susmuştu?', 'c' => ['Uyuyordu', 'Çöpler akıntıyı durdurmuştu', 'Kabuk kırılmıştı'], 'd' => 1, 'a' => 'Denize atılan çöpler canlıların yolunu kapatır.', 'i' => 'Mercanların arasına bir şeyler sıkışmıştı.'],
        ['s' => 'Çöpleri kim topladı?', 'c' => ['Hep birlikte topladılar', 'Dalga tek başına topladı', 'Kimse toplamadı'], 'd' => 0, 'a' => 'Birlikte olunca büyük işler kolaylaşır.', 'i' => 'Damla itti, Mavi çekti, Pofi…'],
        ['s' => 'Deniz kıyısından ayrılırken ne yaparız?', 'c' => ['Çöpümüzü kuma gömeriz', 'Çöpümüzü yanımızda götürürüz', 'Çöpümüzü denize atarız'], 'd' => 1, 'a' => 'Kıyı temiz kalırsa deniz şarkısını söyler.', 'i' => 'Deniz hangisine sevinirdi?'],
    ],
];
foreach ($kitaplar as &$k) {
    $k['id'] = (int) $k['id'];
    $k['kapak'] = $kapaklar[$k['baslik']] ?? null;
    $k['sorular'] = $sorular[$k['baslik']] ?? $sorular[$k['id']] ?? [];
}
unset($k);

function kitapKapagi(array $k): string {
    $e = fn($s) => htmlspecialchars((string) $s);
    $ic = $k['kapak']
        ? '<img class="kitap-kapak__zemin" src="assets/' . $k['kapak'][0] . '.webp" alt=""><img class="kitap-kapak__kisi" src="assets/karakter/' . $k['kapak'][1] . '.webp" alt="">'
        : '<span class="kitap-kapak__ikon" aria-hidden="true">' . $e($k['ikon']) . '</span>';
    return '<span class="kitap-kapak">' . $ic . '<span class="kitap-kapak__ad">' . $e($k['baslik']) . '</span></span>';
}
function kitapRengi(array $k): string {
    return '--kapak:' . htmlspecialchars($k['renk'] ?: '#2D4E9E') . ';--sirt:' . ($k['kapak'][2] ?? '#0B1D4D');
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mavi’nin masal kütüphanesi | Su Kâşifleri</title>
<meta name="description" content="Mavi’nin su altı kütüphanesinde resimli hikâyeler: sayfaları çevir, dinle, kaldığın yerden devam et.">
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
<link rel="stylesheet" href="css/sorular.css">
<link rel="stylesheet" href="css/hikaye-kosesi.css">
</head>
<body class="yer-kutuphane" data-ses="kutuphane">
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust no-print">
  <div class="ust__ic">
    <a class="marka" href="index.html" aria-label="Su Kâşifleri ana sayfa"><img src="assets/karakter/damla-mutlu.webp" alt="" width="46" height="54"><span>Su Kâşifleri</span></a>
    <nav aria-label="Ana menü"><ul class="yollar"><li><a href="kesif-koyu.html">Keşif Koyu</a></li><li><a href="oyunlar.html">Oyunlar</a></li><li><a href="boyama.php">Boyama</a></li><li><a href="hikaye-kosesi.php" aria-current="page">Hikâyeler</a></li><li><a href="bilgi.php">Laboratuvar</a></li><li><a href="video.php">Sinema</a></li></ul></nav>
    <button class="ust__dugme" type="button" data-ses-dugmesi data-sessiz aria-pressed="true" aria-label="Ses"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v6h5l6 5V6l-6 5Z" fill="#FFC61A"/><path class="acikken" d="M19 10.5q2.6 3.5 0 7M22 7.5q5 6.5 0 13"/><path class="kapaliyken" d="M19.5 11l5.5 6M25 11l-5.5 6"/></svg></button>
    <button class="ust__dugme" type="button" data-hareket-dugmesi aria-pressed="true" aria-label="Hareketli çizimler"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="acikken" d="M3 10q4-5 8 0t8 0 6-1M3 18q4-5 8 0t8 0 6-1" stroke="#1FA0CC"/><path class="kapaliyken" d="M4 10h20M4 18h20"/></svg></button>
    <a class="progress-widget" id="progress-widget" href="profil.html"></a>
    <button class="yerler-ac" type="button" data-pano="tum-yerler" aria-label="Tüm yerler"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1D4D" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 21C6 15 5 12.500 5 9.500a7 7 0 0 1 14 0C19 12.500 18 15 12 21Z" fill="#FFF9EE"/><circle cx="12" cy="9.500" r="2.300" fill="#FF6A5E"/></svg><span>Tüm yerler</span></button>
  </div>
</header>
<main id="icerik">
<section class="sahne" data-sahne="kutuphane" data-odak="58">
  <div class="sahne__baslik sahne__baslik--etiket masal-baslik"><h1>Mavi’nin masal kütüphanesi</h1><p>Kitaplardan birini seç, sayfaları birlikte çevirelim.</p></div>
  <div class="sahne__kaydir"><div class="sahne__dunya">
    <img class="sahne__zemin" src="assets/mekan/kutuphane.webp" alt="Su altında yıldız lambalı bir kütüphane: raflarda kitaplar, deniz kabuğu koltuk ve yuvarlak pencere" width="1672" height="941" fetchpriority="high">
    <div class="yildiz-karart" aria-hidden="true"></div>
<button type="button" class="nokta " id="lambalar" aria-pressed="true" data-sessiz style="--x:400;--y:40;--w:460;--h:240;--ad:88%"><span class="nokta__ad">Yıldız lambalar</span></button>
<button type="button" class="nokta " id="koltuk" style="--x:360;--y:285;--w:330;--h:330;--ad:36%"><span class="nokta__ad">Kaldığın yer</span></button>
<button type="button" class="nokta " id="pencere" data-sessiz style="--x:1050;--y:75;--w:410;--h:410;--ad:86%"><span class="nokta__ad">Denize bak</span></button>
    <?php foreach (array_slice($kitaplar, 0, 3) as $i => $k): ?>
    <button type="button" class="sahne-kitap" data-book="<?= $i ?>" style="--x:<?= 300 + $i * 232 ?>;<?= kitapRengi($k) ?>;--eg:<?= [-4, 2, 5][$i] ?>deg" aria-label="<?= htmlspecialchars($k['baslik']) ?> kitabını aç"><span class="kitap-3d"><span class="kitap-3d__blok"></span><?= kitapKapagi($k) ?></span></button>
    <?php endforeach; ?>
<span class="kar " data-kar="mavi" data-duygu="mutlu" data-tikla="Bir sayfa daha çevirelim mi?|Kitaplar en çok suyun altında sessizdir.|Kulağını yasla, deniz fısıldıyor." id="mavi" style="--x:1245;--y:905;--w:440"></span>
  </div></div>
  <div class="sahne__liste" aria-label="Bu yerdeki nesneler"></div>
</section>
<section class="raf-bolum" id="raf"><div class="bolum">
  <h2 class="bolum__baslik">Masal rafı</h2>
  <?php if (!$kitaplar): ?><p class="story-bos">Henüz hikâye eklenmedi. Yakında burada olacak!</p><?php endif; ?>
  <div class="bookshelf" id="bookshelf">
    <?php foreach ($kitaplar as $i => $k): ?>
    <button class="book-cover" data-book="<?= $i ?>" data-id="<?= $k['id'] ?>" type="button" style="<?= kitapRengi($k) ?>">
      <span class="kitap-3d"><span class="kitap-3d__blok"></span><?= kitapKapagi($k) ?><span class="serit" hidden></span></span>
      <span class="raf"></span>
      <?php if ($k['altBaslik']): ?><span class="book-cover__alt"><?= htmlspecialchars($k['altBaslik']) ?></span><?php endif; ?>
      <span class="book-cover__oku">Kitabı aç</span>
    </button>
    <?php endforeach; ?>
  </div>
  <p class="usta-yol" id="usta-yol"></p>
</div></section>
</main>
<dialog class="pano yerler" id="tum-yerler" aria-labelledby="yerler-baslik"><div class="pano__kagit">
  <h2 class="pano__baslik" id="yerler-baslik">Nereye gidelim?</h2>
  <ul class="yerler__izgara"><li><a class="yer-karti" href="index.html"><img src="assets/mekan/ana-sayfa-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Yüzeyi<small>Ana sayfa</small></a></li><li><a class="yer-karti" href="kesif-koyu.html"><img src="assets/mekan/kesif-koyu-kucuk.webp" alt="" width="560" height="315" loading="lazy">Şelaleli Keşif Koyu<small>Damla ile su döngüsü</small></a></li><li><a class="yer-karti" href="oyunlar.html"><img src="assets/mekan/atolye-kucuk.webp" alt="" width="560" height="315" loading="lazy">Oyun ve Sanat Atölyesi<small>Pofi ile oyunlar</small></a></li><li><a class="yer-karti" href="hikaye-kosesi.php"><img src="assets/mekan/kutuphane-kucuk.webp" alt="" width="560" height="315" loading="lazy">Su Altı Masal Kütüphanesi<small>Mavi ile hikâyeler</small></a></li><li><a class="yer-karti" href="bilgi.php"><img src="assets/mekan/laboratuvar-kucuk.webp" alt="" width="560" height="315" loading="lazy">Doğa Laboratuvarı<small>Toska ile deneyler</small></a></li><li><a class="yer-karti" href="video.php"><img src="assets/mekan/sinema-kucuk.webp" alt="" width="560" height="315" loading="lazy">Açık Hava Sineması<small>Çıtır ile filmler</small></a></li><li><a class="yer-karti" href="index.html#derinlik"><img src="assets/mekan/derinlik-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Derinlikleri<small>Bugün ne keşfedelim?</small></a></li><li><a class="yer-karti" href="profil.html"><img src="assets/mekan/profil-odasi-kucuk.webp" alt="" width="560" height="315" loading="lazy">Kâşif Profil Odası<small>Kâşifini giydir</small></a></li></ul>
  <ul class="yerler__diger"><li><a href="boyama.php">Boyama şövalesi</a></li><li><a href="bulmaca.php">Bulmacalar</a></li><li><a href="galeri.php">Resim galerisi</a></li><li><a href="hesaplayici.html">Su tasarrufu testi</a></li><li><a href="rozetlerim.html">Hazine sandığım</a></li><li><a href="etkinlikler.php">Etkinlikler</a></li><li><a href="ebeveyn.html">Ebeveyn ve öğretmen</a></li><li><a href="iletisim.html">İletişim</a></li></ul>
</div></dialog>
<dialog class="okuyucu" id="book-viewer" aria-labelledby="book-viewer-title">
  <div class="okuyucu__ust">
    <h2 id="book-viewer-title" tabindex="-1"></h2>
    <button class="okuyucu__dugme" id="dinle" type="button" aria-pressed="false" data-sessiz><svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 11v6h5l6 5V6l-6 5Z" fill="#FFC61A"/><path d="M19 10.500q2.600 3.500 0 7M22 7.500q5 6.500 0 13"/></svg><span>Mavi okusun</span></button>
    <button class="okuyucu__dugme" id="tam-ekran" type="button" aria-pressed="false"><svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 10V4h6M18 4h6v6M24 18v6h-6M10 24H4v-6"/></svg><span>Tam ekran</span></button>
    <button class="okuyucu__dugme" id="book-close" type="button"><svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 7l14 14M21 7L7 21"/></svg><span>Kitaplığa dön</span></button>
  </div>
  <div class="book-stage">
    <button class="book-nav" id="book-prev" type="button" aria-label="Önceki sayfa" data-sessiz><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="book" id="book" aria-live="polite"></div>
    <button class="book-nav" id="book-next" type="button" aria-label="Sonraki sayfa" data-sessiz><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L17 12L9 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </div>
  <div class="book-progress" id="book-progress" role="status"></div>
  <span class="kar okuyucu__mavi" id="okuyan-mavi" data-kar="mavi" data-duygu="mutlu" data-tikla="Bir sayfa daha çevirelim mi?|Acele yok, resimlere de bakalım."></span>
</dialog>
<script>window.HIKAYE_KITAPLAR = <?= json_encode($kitaplar, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>;</script>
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
<script src="js/sorular.js"></script>
<script src="js/hikaye-kosesi.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('hikaye-kosesi')});</script>
</body>
</html>
