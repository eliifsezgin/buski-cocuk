<?php
require_once  __DIR__ . '/../config/db.php' ;

$kartlar = $pdo->query('SELECT * FROM bilgi_kartlari WHERE aktif = 1 ORDER BY kategori_anahtar, sira, id')->fetchAll();

$kategoriler = [];
foreach ($kartlar as $k) {
    $anahtar = $k['kategori_anahtar'];
    if (!isset($kategoriler[$anahtar])) {
        $kategoriler[$anahtar] = [
            'baslik'  => $k['kategori_baslik'],
            'ikon'    => $k['kategori_ikon'],
            'renk'    => $k['kategori_renk'],
            'factlar' => [],
        ];
    }
    $kategoriler[$anahtar]['factlar'][] = ['ikon' => $k['fact_ikon'], 'metin' => $k['fact_metin']];
}

$spotlightFacts = array_column($kartlar, 'fact_metin');
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Toska’nın Doğa Laboratuvarı | Su Kâşifleri</title>
<meta name="description" content="Mikroskop, büyüteç, deney şişeleri ve araştırma defteriyle suyun sırlarını Toska ile keşfet.">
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
<link rel="stylesheet" href="css/dongu-diyagram.css">
<link rel="stylesheet" href="css/su-surecleri.css">
<link rel="stylesheet" href="css/sorular.css">
<link rel="stylesheet" href="css/bilgi.css">
</head>
<body class="yer-lab" data-ses="lab">
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust no-print">
  <div class="ust__ic">
    <a class="marka" href="index.html" aria-label="Su Kâşifleri ana sayfa"><img src="assets/karakter/damla-mutlu.webp" alt="" width="46" height="54"><span>Su Kâşifleri</span></a>
    <nav aria-label="Ana menü"><ul class="yollar"><li><a href="kesif-koyu.html">Keşif Koyu</a></li><li><a href="oyunlar.html">Oyunlar</a></li><li><a href="boyama.php">Boyama</a></li><li><a href="hikaye-kosesi.php">Hikâyeler</a></li><li><a href="bilgi.php" aria-current="page">Laboratuvar</a></li><li><a href="video.php">Sinema</a></li></ul></nav>
    <button class="ust__dugme" type="button" data-ses-dugmesi data-sessiz aria-pressed="true" aria-label="Ses"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v6h5l6 5V6l-6 5Z" fill="#FFC61A"/><path class="acikken" d="M19 10.5q2.6 3.5 0 7M22 7.5q5 6.5 0 13"/><path class="kapaliyken" d="M19.5 11l5.5 6M25 11l-5.5 6"/></svg></button>
    <button class="ust__dugme" type="button" data-hareket-dugmesi aria-pressed="true" aria-label="Hareketli çizimler"><svg viewBox="0 0 28 28" fill="none" stroke="#0B1D4D" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="acikken" d="M3 10q4-5 8 0t8 0 6-1M3 18q4-5 8 0t8 0 6-1" stroke="#1FA0CC"/><path class="kapaliyken" d="M4 10h20M4 18h20"/></svg></button>
    <a class="progress-widget" id="progress-widget" href="profil.html"></a>
    <button class="yerler-ac" type="button" data-pano="tum-yerler" aria-label="Tüm yerler"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0B1D4D" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 21C6 15 5 12.500 5 9.500a7 7 0 0 1 14 0C19 12.500 18 15 12 21Z" fill="#FFF9EE"/><circle cx="12" cy="9.500" r="2.300" fill="#FF6A5E"/></svg><span>Tüm yerler</span></button>
  </div>
</header>
<main id="icerik">
<svg class="boyalar" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs><radialGradient id="g-top" cx=".32" cy=".26" r=".85"><stop offset="0" stop-color="#fff" stop-opacity="0.8"/><stop offset="0.3" stop-color="#fff" stop-opacity="0.22"/><stop offset="0.55" stop-color="#0B2E4A" stop-opacity="0"/><stop offset="1" stop-color="#0B2E4A" stop-opacity="0.42"/></radialGradient><linearGradient id="g-yan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0B2E4A" stop-opacity="0.12"/><stop offset="0.2" stop-color="#fff" stop-opacity="0.5"/><stop offset="0.5" stop-color="#0B2E4A" stop-opacity="0"/><stop offset="1" stop-color="#0B2E4A" stop-opacity="0.36"/></linearGradient><linearGradient id="g-dik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.5"/><stop offset="0.4" stop-color="#fff" stop-opacity="0"/><stop offset="0.6" stop-color="#0B2E4A" stop-opacity="0"/><stop offset="1" stop-color="#0B2E4A" stop-opacity="0.32"/></linearGradient><linearGradient id="g-altin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset="0.35" stop-color="#FFD23F"/><stop offset="0.7" stop-color="#F0A30A"/><stop offset="1" stop-color="#B96F00"/></linearGradient><linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FAFD"/><stop offset="0.3" stop-color="#B9CEDA"/><stop offset="0.5" stop-color="#7F9DB0"/><stop offset="0.62" stop-color="#DDEAF1"/><stop offset="1" stop-color="#5C7A8E"/></linearGradient><linearGradient id="g-metalyan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7F9DB0"/><stop offset="0.25" stop-color="#F4FAFD"/><stop offset="0.55" stop-color="#A9C0CD"/><stop offset="1" stop-color="#5C7A8E"/></linearGradient><linearGradient id="g-su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE3F5"/><stop offset="0.45" stop-color="#23B0D8"/><stop offset="1" stop-color="#0A6F9C"/></linearGradient><linearGradient id="g-gok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDDF5"/><stop offset="1" stop-color="#E9FAFF"/></linearGradient><linearGradient id="g-gunbat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A76"/><stop offset="1" stop-color="#FFE29A"/></linearGradient><linearGradient id="g-ahsap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98B55"/><stop offset="1" stop-color="#7F4C28"/></linearGradient><linearGradient id="g-kagit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFDF6"/><stop offset="0.85" stop-color="#FFF3D9"/><stop offset="1" stop-color="#D9BF90"/></linearGradient><linearGradient id="g-kagit2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9BF90"/><stop offset="0.15" stop-color="#FFF3D9"/><stop offset="1" stop-color="#FFFDF6"/></linearGradient><linearGradient id="g-cam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="0.4" stop-color="#fff" stop-opacity="0.12"/><stop offset="1" stop-color="#9BE3F5" stop-opacity="0.45"/></linearGradient><linearGradient id="g-huzme" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.22" stop-color="#fff" stop-opacity="0.2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="g-hale"><stop offset="0" stop-color="#FFF6C9" stop-opacity="0.95"/><stop offset="0.55" stop-color="#FFE27A" stop-opacity="0.45"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient><radialGradient id="g-yanak"><stop offset="0" stop-color="#FF6F8E" stop-opacity="0.75"/><stop offset="1" stop-color="#FF6F8E" stop-opacity="0"/></radialGradient></defs></svg>
<section class="sahne" data-sahne="laboratuvar" data-odak="62">
  <div class="sahne__baslik sahne__baslik--etiket lab-baslik"><h1>Toska’nın Doğa Laboratuvarı</h1><p>Acelemiz yok. Masadaki aletlere dokun, birlikte bakalım.</p></div>
  <div class="sahne__kaydir"><div class="sahne__dunya">
    <img class="sahne__zemin" src="assets/mekan/laboratuvar.webp" alt="Cam tavanlı bir serada mikroskop, deney şişeleri ve bitkilerle dolu bir çalışma masası" width="1672" height="941" fetchpriority="high">
<button type="button" data-pano="pano-mikroskop" class="nokta nokta--sag"  style="--x:1500;--y:305;--w:160;--h:215;--ad:-16%"><span class="nokta__ad">Mikroskop</span></button>
    <button type="button" data-pano="pano-buyutec" class="nokta "  style="--x:1310;--y:503;--w:150;--h:72;--ad:108%"><span class="nokta__ad">Büyüteç</span></button>
    <button type="button" data-pano="pano-deney" class="nokta "  style="--x:1080;--y:360;--w:170;--h:155;--ad:102%"><span class="nokta__ad">Deney şişeleri</span></button>
    <button type="button" data-pano="pano-bitki" class="nokta "  style="--x:1252;--y:325;--w:100;--h:175;--ad:56%"><span class="nokta__ad">Saksı</span></button>
    <button type="button" data-pano="pano-defter" class="nokta nokta--sag"  style="--x:1490;--y:548;--w:182;--h:85;--ad:112%"><span class="nokta__ad">Araştırma defteri</span></button>
    <button type="button" data-pano="pano-test" class="nokta "  style="--x:1330;--y:50;--w:330;--h:240;--ad:8%"><span class="nokta__ad">Mini testler</span></button>
    <a href="hesaplayici.html" class="nokta "  style="--x:955;--y:170;--w:330;--h:190;--ad:8%"><span class="nokta__ad">Su tasarrufu testi</span></a>
    <span class="kar " data-kar="toska" data-tikla="Yaprağın ucunda ne parlıyor?|Merak etmek, bilimin ilk adımıdır.|Yavaş bakan çok şey görür." id="toska" style="--x:600;--y:885;--w:480"></span>
  </div></div>
  <div class="sahne__liste" aria-label="Bu yerdeki nesneler"></div>
</section>
<section class="bolum yeni-bilgi"><div class="container yeni-bilgi__ic">
  <div class="kagit biliyor"><h2>Biliyor muydun?</h2><p id="spotlight-text" aria-live="polite"></p><button class="btn" id="spotlight-next" type="button">Yeni bilgi</button></div>
  <span class="kar" id="toska2" data-kar="toska" data-tikla="Filizin ucundaki damlayı gördün mü?"></span>
</div></section>
<section class="bolum surec"><div class="container">
  <h2 class="bolum__baslik">Suyun üç yolculuğu</h2><p class="bolum__alt">Gökten göle, gölden musluğa, musluktan yeniden doğaya.</p>
  <div class="cycle-diagram">
    <h3 class="cycle-diagram__title">Su Döngüsü Nasıl İşler?</h3>
    <div class="cycle-diagram__stage">
      <svg class="cycle-diagram__svg" viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Su döngüsü animasyonu: buharlaşma, yoğunlaşma, yağış ve birikme">

        <!-- Gökyüzü zemini -->
        <rect x="0" y="0" width="480" height="240" fill="url(#g-gok)"/>

        <!-- Güneş -->
        <g class="cycle-sun" transform="translate(400,55)">
          <g stroke="#FFC93C" stroke-width="4" stroke-linecap="round">
            <line x1="0" y1="-34" x2="0" y2="-24"/>
            <line x1="0" y1="24" x2="0" y2="34"/>
            <line x1="-34" y1="0" x2="-24" y2="0"/>
            <line x1="24" y1="0" x2="34" y2="0"/>
            <line x1="-24" y1="-24" x2="-17" y2="-17"/>
            <line x1="17" y1="17" x2="24" y2="24"/>
            <line x1="-24" y1="24" x2="-17" y2="17"/>
            <line x1="17" y1="-17" x2="24" y2="-24"/>
          </g>
          <circle cx="0" cy="0" r="46" fill="url(#g-hale)"/><circle cx="0" cy="0" r="20" fill="#FFC931"/><circle cx="0" cy="0" r="20" fill="url(#g-top)"/><circle cx="-6" cy="-1" r="2.300" fill="#0B2E4A"/><circle cx="7" cy="-1" r="2.300" fill="#0B2E4A"/><path d="M-5 6Q0 11 6 6" stroke="#0B2E4A" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>

        <!-- Uzak tepeler -->
        <path d="M0,175 C60,155 110,170 170,160 C230,150 260,168 320,158 C380,150 420,165 480,155 L480,180 L0,180 Z" fill="#A8E3D3"/>
        <path d="M0,192 C50,166 96,172 140,190 C220,206 300,206 350,184 C400,160 440,168 480,178 L480,226 L0,226 Z" fill="#5CC486"/><path d="M0,192 C50,166 96,172 140,190 C220,206 300,206 350,184 C400,160 440,168 480,178 L480,226 L0,226 Z" fill="url(#g-dik)"/><rect x="42" y="168" width="4" height="21" fill="#6B4224"/><circle cx="44" cy="168" r="13" fill="#2F9458"/><circle cx="44" cy="168" r="13" fill="url(#g-top)"/><rect x="68" y="174" width="4" height="18" fill="#6B4224"/><circle cx="70" cy="174" r="10" fill="#2F9458"/><circle cx="70" cy="174" r="10" fill="url(#g-top)"/><rect x="402" y="158" width="4" height="22" fill="#6B4224"/><circle cx="404" cy="158" r="14" fill="#2F9458"/><circle cx="404" cy="158" r="14" fill="url(#g-top)"/><rect x="432" y="166" width="4" height="19" fill="#6B4224"/><circle cx="434" cy="166" r="11" fill="#2F9458"/><circle cx="434" cy="166" r="11" fill="url(#g-top)"/><rect x="456" y="166" width="4" height="17" fill="#6B4224"/><circle cx="458" cy="166" r="9" fill="#2F9458"/><circle cx="458" cy="166" r="9" fill="url(#g-top)"/>

        <!-- Bulut -->
        <g class="cycle-cloud"><path d="M172 112A24 24 0 0 1 176 66A34 34 0 0 1 238 50A29 29 0 0 1 274 112Z" fill="#fff"/><path d="M172 112A24 24 0 0 1 152 86C156 100 180 98 194 100C216 106 244 102 256 92C268 84 282 80 293 80A29 29 0 0 1 274 112Z" fill="#A9D3E6"/><circle cx="212" cy="78" r="3" fill="#0B2E4A"/><circle cx="234" cy="78" r="3" fill="#0B2E4A"/><path d="M218 87Q223 92 228 87" stroke="#0B2E4A" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>

        <!-- Yağmur damlaları -->
        <g class="cycle-rain" stroke="#2FA8D9" stroke-width="3" stroke-linecap="round">
          <line x1="178" y1="115" x2="172" y2="196"/>
          <line x1="200" y1="118" x2="195" y2="199"/>
          <line x1="222" y1="115" x2="220" y2="196"/>
          <line x1="244" y1="118" x2="241" y2="199"/>
          <line x1="266" y1="115" x2="262" y2="196"/>
        </g>

        <!-- Buharlaşma okları -->
        <g class="cycle-evap" stroke="#2FA8D9" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M150,205 C150,175 158,145 168,118" stroke-dasharray="30"/>
          <path d="M220,208 C220,178 220,145 220,118" stroke-dasharray="30"/>
          <path d="M292,205 C292,175 284,145 274,118" stroke-dasharray="30"/>
        </g>

        <!-- Göl / birikme -->
        <path class="cycle-river" d="M0,206 Q120,188 240,206 T480,206 L480,240 L0,240 Z" fill="#6FD8EC"/>
        <path class="cycle-river" d="M0,214 Q120,198 240,214 T480,214 L480,240 L0,240 Z" fill="url(#g-su)"/>
      </svg>
    </div>

    <div class="cycle-diagram__steps">
      <span class="cycle-step" data-step="1"><span class="cycle-step__icon">☀️</span> Buharlaşma</span>
      <span class="cycle-step" data-step="2"><span class="cycle-step__icon">☁️</span> Yoğunlaşma</span>
      <span class="cycle-step" data-step="3"><span class="cycle-step__icon">🌧️</span> Yağış</span>
      <span class="cycle-step" data-step="4"><span class="cycle-step__icon">💧</span> Birikme</span>
    </div>
  </div>

  <!-- ========== DİYAGRAM 2: SU NASIL ARITILIYOR? ========== -->
  <div class="cycle-diagram">
    <h3 class="cycle-diagram__title">Su Nasıl Arıtılıyor?</h3>
    <div class="cycle-diagram__stage">
      <svg class="cycle-diagram__svg" viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Su arıtma süreci: kaynak, arıtma tesisi, dezenfeksiyon, şebekeye dağıtım">

        <line x1="122" y1="92" x2="518" y2="92" stroke="#2FA8D9" stroke-width="6" stroke-linecap="round" class="flow-pipe-dash"/>

        <g class="flow-droplet">
          <path transform="translate(96,80)" d="M12 0 C18 9 24 15 24 21 A12 12 0 0 1 0 21 C0 15 6 9 12 0Z" fill="#ffffff" opacity="0.95"/>
        </g>

        <g class="flow-node" data-step="1" transform="translate(80,92)">
          <circle r="42" fill="#8FD9F5"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🏞️</text>
        </g>
        <text class="flow-label" x="80" y="158" text-anchor="middle">Kaynak</text>
        <text class="flow-desc" x="80" y="176" text-anchor="middle">Baraj / göl</text>

        <g class="flow-node" data-step="2" transform="translate(240,92)">
          <circle r="42" fill="#2FA8D9"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🧪</text>
        </g>
        <text class="flow-label" x="240" y="158" text-anchor="middle">Arıtma Tesisi</text>
        <text class="flow-desc" x="240" y="176" text-anchor="middle">Süzme + kimyasal</text>

        <g class="flow-node" data-step="3" transform="translate(400,92)">
          <circle r="42" fill="#35915F"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🦠</text>
        </g>
        <text class="flow-label" x="400" y="158" text-anchor="middle">Dezenfeksiyon</text>
        <text class="flow-desc" x="400" y="176" text-anchor="middle">Klorlama</text>

        <g class="flow-node" data-step="4" transform="translate(560,92)">
          <circle r="42" fill="#0F6FA8"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🚰</text>
        </g>
        <text class="flow-label" x="560" y="158" text-anchor="middle">Şebekeye Dağıtım</text>
        <text class="flow-desc" x="560" y="176" text-anchor="middle">Evine ulaşır</text>
      </svg>
    </div>

    <div class="cycle-diagram__steps">
      <span class="cycle-step" data-step="1"><span class="cycle-step__icon">🏞️</span> Kaynak</span>
      <span class="cycle-step" data-step="2"><span class="cycle-step__icon">🧪</span> Arıtma</span>
      <span class="cycle-step" data-step="3"><span class="cycle-step__icon">🦠</span> Dezenfeksiyon</span>
      <span class="cycle-step" data-step="4"><span class="cycle-step__icon">🚰</span> Dağıtım</span>
    </div>
  </div>

  <!-- ========== DİYAGRAM 3: SUYUN KİRLENMESİ VE TEMİZLENMESİ ========== -->
  <div class="cycle-diagram">
    <h3 class="cycle-diagram__title">Suyun Kirlenmesi ve Temizlenmesi</h3>
    <div class="cycle-diagram__stage">
      <svg class="cycle-diagram__svg" viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Suyun kirlenmesi ve temizlenmesi: kirlilik kaynakları, kirlenmiş su, atıksu arıtma tesisi, doğaya dönüş">
        <defs>
          <linearGradient id="temizlenmeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#E85D3D"/>
            <stop offset="50%" stop-color="#2FA8D9"/>
            <stop offset="100%" stop-color="#4CAF7D"/>
          </linearGradient>
        </defs>

        <line x1="122" y1="92" x2="518" y2="92" stroke="url(#temizlenmeGrad)" stroke-width="6" stroke-linecap="round" class="flow-pipe-dash"/>

        <g class="flow-droplet">
          <path transform="translate(96,80)" d="M12 0 C18 9 24 15 24 21 A12 12 0 0 1 0 21 C0 15 6 9 12 0Z" fill="#ffffff" opacity="0.95"/>
        </g>

        <g class="flow-node" data-step="1" transform="translate(80,92)">
          <circle r="42" fill="#E85D3D"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🏭</text>
        </g>
        <text class="flow-label" x="80" y="158" text-anchor="middle">Kirlilik Kaynakları</text>
        <text class="flow-desc" x="80" y="176" text-anchor="middle">Fabrika, çöp, kimyasal</text>

        <g class="flow-node" data-step="2" transform="translate(240,92)">
          <circle r="42" fill="#8B5E34"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">💧</text>
        </g>
        <text class="flow-label" x="240" y="158" text-anchor="middle">Kirlenmiş Su</text>
        <text class="flow-desc" x="240" y="176" text-anchor="middle">Kanalizasyona akar</text>

        <g class="flow-node" data-step="3" transform="translate(400,92)">
          <circle r="42" fill="#2FA8D9"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">♻️</text>
        </g>
        <text class="flow-label" x="400" y="158" text-anchor="middle">Atıksu Arıtma</text>
        <text class="flow-desc" x="400" y="176" text-anchor="middle">Tesiste temizlenir</text>

        <g class="flow-node" data-step="4" transform="translate(560,92)">
          <circle r="42" fill="#4CAF7D"/>
          <text x="0" y="11" font-size="30" text-anchor="middle">🌿</text>
        </g>
        <text class="flow-label" x="560" y="158" text-anchor="middle">Doğaya Dönüş</text>
        <text class="flow-desc" x="560" y="176" text-anchor="middle">Temiz su nehre döner</text>
      </svg>
    </div>

    <div class="cycle-diagram__steps">
      <span class="cycle-step" data-step="1"><span class="cycle-step__icon">🏭</span> Kirlilik</span>
      <span class="cycle-step" data-step="2"><span class="cycle-step__icon">💧</span> Kirlenmiş Su</span>
      <span class="cycle-step" data-step="3"><span class="cycle-step__icon">♻️</span> Arıtma</span>
      <span class="cycle-step" data-step="4"><span class="cycle-step__icon">🌿</span> Doğaya Dönüş</span>
    </div>
  </div>

  
</div></section>
</main>
<dialog class="pano yerler" id="tum-yerler" aria-labelledby="yerler-baslik"><div class="pano__kagit">
  <h2 class="pano__baslik" id="yerler-baslik">Nereye gidelim?</h2>
  <ul class="yerler__izgara"><li><a class="yer-karti" href="index.html"><img src="assets/mekan/ana-sayfa-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Yüzeyi<small>Ana sayfa</small></a></li><li><a class="yer-karti" href="kesif-koyu.html"><img src="assets/mekan/kesif-koyu-kucuk.webp" alt="" width="560" height="315" loading="lazy">Şelaleli Keşif Koyu<small>Damla ile su döngüsü</small></a></li><li><a class="yer-karti" href="oyunlar.html"><img src="assets/mekan/atolye-kucuk.webp" alt="" width="560" height="315" loading="lazy">Oyun ve Sanat Atölyesi<small>Pofi ile oyunlar</small></a></li><li><a class="yer-karti" href="hikaye-kosesi.php"><img src="assets/mekan/kutuphane-kucuk.webp" alt="" width="560" height="315" loading="lazy">Su Altı Masal Kütüphanesi<small>Mavi ile hikâyeler</small></a></li><li><a class="yer-karti" href="bilgi.php"><img src="assets/mekan/laboratuvar-kucuk.webp" alt="" width="560" height="315" loading="lazy">Doğa Laboratuvarı<small>Toska ile deneyler</small></a></li><li><a class="yer-karti" href="video.php"><img src="assets/mekan/sinema-kucuk.webp" alt="" width="560" height="315" loading="lazy">Açık Hava Sineması<small>Çıtır ile filmler</small></a></li><li><a class="yer-karti" href="index.html#derinlik"><img src="assets/mekan/derinlik-kucuk.webp" alt="" width="560" height="315" loading="lazy">Okyanus Derinlikleri<small>Bugün ne keşfedelim?</small></a></li><li><a class="yer-karti" href="profil.html"><img src="assets/mekan/profil-odasi-kucuk.webp" alt="" width="560" height="315" loading="lazy">Kâşif Profil Odası<small>Kâşifini giydir</small></a></li></ul>
  <ul class="yerler__diger"><li><a href="boyama.php">Boyama şövalesi</a></li><li><a href="bulmaca.php">Bulmacalar</a></li><li><a href="galeri.php">Resim galerisi</a></li><li><a href="hesaplayici.html">Su tasarrufu testi</a></li><li><a href="rozetlerim.html">Hazine sandığım</a></li><li><a href="etkinlikler.php">Etkinlikler</a></li><li><a href="ebeveyn.html">Ebeveyn ve öğretmen</a></li><li><a href="iletisim.html">İletişim</a></li></ul>
</div></dialog>
<dialog class="pano " id="pano-mikroskop" aria-labelledby="pano-mikroskop-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-mikroskop-b">Bir damlanın içinde kimler var?</h2><p class="pano__alt">Göl suyundan tek bir damla aldık. Önce netlik düğmesini çevir, sonra canlılara dokun.</p>
<div class="mikro"><div class="mikro__mercek" id="mercek"><button type="button" class="canli" data-canli="terlik" data-sessiz style="left:30%;top:30%" aria-label="Terliksi hayvan"><svg viewBox="-66 -52 132 104"><g><path d="M-46 6C-52-20-22-34 8-28S52-10 46 10 14 34-14 28-42 24-46 6Z" fill="#8CD3C5" stroke="#1C6E72" stroke-width="4"/><path d="M-20-6C-6-16 8-14 14-2" fill="none" stroke="#1C6E72" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="8" r="9" fill="#F28C6A"/><circle cx="-16" cy="12" r="5" fill="#fff"/><circle cx="30" cy="-6" r="5" fill="#fff"/><path d="M-50-8l-9-5M-40-22l-7-8M-22-32l-3-9M0-34v-9M22-31l4-8M40-20l7-7M52-4l9-3M50 14l9 5M34 28l5 8M12 36l1 9M-12 34l-3 9M-34 28l-6 7M-49 16l-9 4" stroke="#1C6E72" stroke-width="3" stroke-linecap="round"/></g></svg></button><button type="button" class="canli" data-canli="amip" data-sessiz style="left:68%;top:26%" aria-label="Amip"><svg viewBox="-66 -52 132 104"><g><path d="M-44-8C-56-30-28-38-18-24-10-48 12-44 12-26 30-44 52-28 38-8 60 0 50 24 30 18 28 42 2 44-4 26-16 44-44 36-34 14-54 16-56-4-44-8Z" fill="#F7C96B" stroke="#A9651E" stroke-width="4" stroke-linejoin="round"/><circle cx="-6" cy="-2" r="13" fill="#D9793C"/><circle cx="20" cy="4" r="6" fill="#FFF3D2"/><circle cx="-26" cy="8" r="5" fill="#FFF3D2"/></g></svg></button><button type="button" class="canli" data-canli="pire" data-sessiz style="left:74%;top:64%" aria-label="Su piresi"><svg viewBox="-66 -52 132 104"><g><path d="M22-36C-8-48-42-24-38 8S-6 44 18 32 44-24 22-36Z" fill="#F6B7A4" stroke="#A8402F" stroke-width="4"/><path d="M18 32l10 20M20-34C34-46 46-46 54-38M20-34C36-34 48-28 52-18" fill="none" stroke="#A8402F" stroke-width="4" stroke-linecap="round"/><circle cx="16" cy="-20" r="7" fill="#0B1D4D"/><circle cx="-14" cy="-10" r="7" fill="#E2503C" class="kalp"/><path d="M2-8C-10 6-8 20 8 24" fill="none" stroke="#6E9C3E" stroke-width="7" stroke-linecap="round"/></g></svg></button><button type="button" class="canli" data-canli="yosun" data-sessiz style="left:36%;top:72%" aria-label="Yeşil su yosunu"><svg viewBox="-66 -52 132 104"><g><rect x="-58" y="-17" width="116" height="34" rx="9" fill="#D7EFA8" stroke="#3F7A2B" stroke-width="4"/><path d="M-19-17V17M20-17V17" stroke="#3F7A2B" stroke-width="3.500"/><path d="M-54 10L-42-10-30 10M-14 10L-2-10 12 10M26 10L38-10 52 10" fill="none" stroke="#4E9A33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg></button><button type="button" class="canli" data-canli="ayi" data-sessiz style="left:52%;top:48%" aria-label="Su ayısı"><svg viewBox="-66 -52 132 104"><g><path d="M-46 2C-46-28-20-34 6-32S50-22 50-2 34 24 2 24-46 24-46 2Z" fill="#C9AEDF" stroke="#5B3B83" stroke-width="4"/><path d="M-30 20l-4 18M-10 24l-2 18M12 24l2 18M32 18l6 17" stroke="#5B3B83" stroke-width="12" stroke-linecap="round"/><path d="M-30 20l-4 18M-10 24l-2 18M12 24l2 18M32 18l6 17" stroke="#C9AEDF" stroke-width="6" stroke-linecap="round"/><path d="M-22-30Q-28-6-22 20M0-32Q-6-6 0 22M22-29Q17-4 22 20" fill="none" stroke="#8C68B4" stroke-width="3"/><circle cx="38" cy="-10" r="4" fill="#0B1D4D"/><circle cx="50" cy="2" r="6" fill="#8C68B4"/></g></svg></button></div>
<div class="mikro__yan"><label for="netlik">Netlik düğmesi</label><input type="range" id="netlik" min="0" max="100" value="12"><h3 id="canli-ad">Biraz bulanık…</h3><p id="canli-metin">Düğmeyi yavaşça sağa çevir, minik canlılar belirsin.</p><p class="mikro__sayi" id="canli-sayi" role="status"></p></div></div></div></dialog><dialog class="pano " id="pano-buyutec" aria-labelledby="pano-buyutec-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-buyutec-b">Doğayı büyüteçle keşfet</h2><p class="pano__alt">Koyun resmine beş minik arkadaş saklandı. Merceği gezdir, gördüğüne dokun.</p><div class="lup" id="lup" tabindex="0" aria-label="Büyüteç alanı. Ok tuşlarıyla gezdir, Enter ile dokun."><img src="assets/mekan/kesif-koyu.webp" alt="Şelaleli koy" draggable="false" loading="lazy"><div class="lup__mercek" aria-hidden="true"><div class="lup__ic"></div></div></div><p class="lup__durum" id="lup-durum" role="status">0 / 5 bulundu</p></div></dialog><dialog class="pano " id="pano-deney" aria-labelledby="pano-deney-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-deney-b">Evde yapabileceğin su deneyleri</h2><p class="pano__alt">Deneyleri bir büyüğünle birlikte yap. Bitince suyu dökme, bir çiçeğe ver.</p><div class="deneyler"><details class="deney"><summary><svg viewBox="0 0 120 116" aria-hidden="true"><path d="M14 44H106L98 100H22Z" fill="#8FDDF0" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/><path d="M12 32L22 100H98L108 32" fill="none" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="46" cy="42" r="17" fill="#FF9A3D" stroke="#0B1D4D" stroke-width="4"/><path d="M46 25q8-10 16-6-4 9-16 6Z" fill="#6DAE45" stroke="#0B1D4D" stroke-width="3"/><circle cx="76" cy="88" r="8" fill="#FFC61A" stroke="#0B1D4D" stroke-width="3.500"/></svg><span>Yüzer mi, batar mı?</span></summary><div class="deney__ic"><p><b>Gerekenler:</b> Bir kap su, mantar tıpa, madeni para, yaprak, portakal</p><ol><li>Önce tahmin et: hangisi yüzecek?</li><li>Nesneleri tek tek suya bırak.</li><li>Portakalı bir de kabuğunu soyup dene.</li></ol><p class="deney__neden"><b>Neden böyle oldu?</b> Kabuğun içinde minik hava boşlukları vardır, can yeleği gibi çalışır. Kabuksuz portakal bu yüzden batar.</p></div></details><details class="deney"><summary><svg viewBox="0 0 120 116" aria-hidden="true"><rect x="26" y="38" width="68" height="68" rx="10" fill="#E8F8FC" stroke="#0B1D4D" stroke-width="4"/><path d="M28 86H92V98Q92 104 84 104H36Q28 104 28 98Z" fill="#43BEE0"/><path d="M16 32H104L94 40H26Z" fill="#FF6A5E" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/><path d="M42 16h14v14H42zM62 12h14v18H62z" fill="#CDEFFA" stroke="#0B1D4D" stroke-width="3.500" stroke-linejoin="round"/><path d="M44 52v10M60 56v12M76 50v10" stroke="#1FA0CC" stroke-width="5" stroke-linecap="round"/></svg><span>Kavanozda yağmur</span></summary><div class="deney__ic"><p><b>Gerekenler:</b> Kavanoz, ılık su, küçük tabak, buz</p><ol><li>Büyüğün kavanoza üç parmak ılık su koysun.</li><li>Tabağı kavanozun ağzına kapat, üstüne buz koy.</li><li>On dakika bekle, tabağın altına bak.</li></ol><p class="deney__neden"><b>Neden böyle oldu?</b> Buhar soğuk tabağa değince minik damlalara dönüşür. Bulutların içinde de aynısı olur.</p></div></details><details class="deney"><summary><svg viewBox="0 0 120 116" aria-hidden="true"><path d="M8 50H36L32 102H12Z" fill="#FF6A5E"/><path d="M46 78H74L71 102H49Z" fill="#9A6BC8"/><path d="M84 50H112L108 102H88Z" fill="#1FB4DC"/><path d="M6 38L12 102H32L38 38M44 38L49 102H71L76 38M82 38L88 102H108L114 38" fill="none" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 72V32Q22 18 40 18T58 34V84M62 84V34Q62 18 80 18T98 32V72" fill="none" stroke="#FDF1E3" stroke-width="9"/><path d="M22 72V32Q22 18 40 18T58 34V84M62 84V34Q62 18 80 18T98 32V72" fill="none" stroke="#0B1D4D" stroke-width="2" stroke-dasharray="4 5"/></svg><span>Yürüyen renkler</span></summary><div class="deney__ic"><p><b>Gerekenler:</b> Üç bardak, su, gıda boyası, kâğıt havlu</p><ol><li>İki bardağa su ve farklı renk boya koy, ortadaki boş kalsın.</li><li>Havluları katlayıp bardaklar arasında köprü yap.</li><li>Bir saat sonra ortadaki bardağa bak.</li></ol><p class="deney__neden"><b>Neden böyle oldu?</b> Su, kâğıdın incecik liflerinden tırmanır. Bitkiler de suyu köklerinden yaprağa böyle taşır.</p></div></details><details class="deney"><summary><svg viewBox="0 0 120 116" aria-hidden="true"><path d="M28 14H92V54L70 78V86H50V78L28 54Z" fill="#E8F8FC" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/><path d="M31 26H89V38H31Z" fill="#8D8F9E"/><path d="M31 38H89V52H31Z" fill="#E0B568"/><path d="M34 54H86L70 72H50Z" fill="#fff"/><path d="M60 88v6" stroke="#1FA0CC" stroke-width="5" stroke-linecap="round"/><path d="M34 98H86V108H34Z" fill="#43BEE0" stroke="#0B1D4D" stroke-width="4" stroke-linejoin="round"/></svg><span>Kendi süzgecin</span></summary><div class="deney__ic"><p><b>Gerekenler:</b> Kesilmiş pet şişe, pamuk, kum, küçük taşlar, çamurlu su</p><ol><li>Büyüğün pet şişeyi ortadan kessin, ağzını ters çevirin.</li><li>Sırayla pamuk, kum ve taş yerleştir.</li><li>Çamurlu suyu yavaşça dök, altta biriken suya bak.</li></ol><p class="deney__neden"><b>Neden böyle oldu?</b> Kum ve taşlar kirleri tutar. Su berrak görünse de mikrop kalabilir, bu suyu sakın içme!</p></div></details></div></div></dialog><dialog class="pano " id="pano-bitki" aria-labelledby="pano-bitki-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-bitki-b">Su, canlılar için neden önemli?</h2><div class="saksi"><div class="saksi__sahne"><svg viewBox="0 0 300 330" id="saksi-cizim" role="img" aria-label="Saksıda büyüyen bitki"><g id="bitki-govde"></g><path d="M78 232H222L204 318H96Z" fill="#D9743C" stroke="#0B1D4D" stroke-width="5" stroke-linejoin="round"/><path d="M68 210H232V238H68Z" fill="#E88A50" stroke="#0B1D4D" stroke-width="5" stroke-linejoin="round"/><ellipse cx="150" cy="211" rx="70" ry="8" id="toprak" fill="#B98A5A"/></svg></div>
<div><p id="saksi-metin" role="status">Toprak kupkuru. Bitkinin suya ihtiyacı var gibi görünüyor.</p><div class="saksi__dugme"><button class="btn" type="button" id="sula">Sula</button><button class="btn btn--acik" type="button" id="bekle">Bir gün bekle</button></div><ul class="saksi__bilgi"><li>Bitkiler topraktaki besini suyla taşır.</li><li>Senin vücudunun da yarısından fazlası sudur.</li><li>Bir ağaç yapraklarından havaya su verir, hava serinler.</li></ul></div></div></div></dialog><dialog class="pano pano--defter" id="pano-defter" aria-labelledby="pano-defter-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-defter-b">Araştırma defteri</h2><p class="pano__alt">Bir konuya dokun, notlarımı oku.</p><div class="forest-categories">
    <?php foreach ($kategoriler as $anahtar => $kat): ?>
    <div class="category-card" data-cat="<?= htmlspecialchars($anahtar) ?>">
      <button class="category-card__header" type="button" aria-expanded="false"><span class="category-card__icon-wrap" style="background:<?= htmlspecialchars($kat['renk']) ?>;"><?= htmlspecialchars($kat['ikon']) ?></span><span class="category-card__title"><?= htmlspecialchars($kat['baslik']) ?></span><span class="category-card__chevron" aria-hidden="true">⌄</span></button>
      <div class="category-card__body">
        <?php foreach ($kat['factlar'] as $fact): ?>
        <div class="fact-item"><span class="fact-item__icon"><?= htmlspecialchars($fact['ikon']) ?></span><span><?= htmlspecialchars($fact['metin']) ?></span></div>
        <?php endforeach; ?>
      </div>
    </div>
    <?php endforeach; ?>
    <?php if (empty($kategoriler)): ?><p>Henüz bilgi kartı eklenmedi. Yakında burada olacak!</p><?php endif; ?>
  </div></div></dialog><dialog class="pano pano--orta" id="pano-test" aria-labelledby="pano-test-b"><div class="pano__kagit"><h2 class="pano__baslik" id="pano-test-b">Mini testler</h2><div id="lab-test"></div></div></dialog>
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
<script src="js/bilgi.js"></script>
<script>document.addEventListener('DOMContentLoaded',function(){SuKasifleriProgress.trackPageVisit('bilgi')});</script>
<script>window.BILGI_SPOTLIGHT = <?= json_encode(array_values($spotlightFacts), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?>; window.CANLILAR = {"terlik":["Terliksi hayvan","Bir terliğe benzer! Vücudunun her yanındaki incecik tüyleri sallayarak yüzer. Tek bir hücreden oluşur."],"amip":["Amip","Belli bir şekli yoktur. Bir yanını uzatır, sonra bütün vücudunu oraya akıtır. Yemeğini de böyle sarıp yutar."],"pire":["Su piresi","Pire değil, minicik bir karides akrabasıdır. Zıplar gibi yüzer. Vücudu saydam olduğu için kalbinin attığını görebilirsin!"],"yosun":["Yeşil su yosunu","İçindeki yeşil şerit bir yay gibi kıvrılır. Güneş ışığıyla beslenir ve suya oksijen verir. Balıklar bu oksijenle nefes alır."],"ayi":["Su ayısı","Sekiz tombul bacağı var. Donsa da kurusa da yıllarca uyuyup suya kavuşunca uyanabilir. Dünyanın en dayanıklı minik canlısıdır."]};</script>
</body>
</html>
