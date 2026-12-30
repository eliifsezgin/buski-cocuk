<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

// Sayfayı açmak veri eklemesin; onay düğmesi gereksin
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    exit('<!DOCTYPE html><meta charset="UTF-8"><title>Tohumlama</title><form method="post">' . csrfAlani() . '<button>Örnek hikayeleri ekle</button></form>');
}

function eklendiMi($pdo, $baslik) {
    $stmt = $pdo->prepare('SELECT id FROM hikayeler WHERE baslik = ?');
    $stmt->execute([$baslik]);
    return $stmt->fetchColumn();
}

function ikon($emoji) {
    return "<div style='width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:80px;'>$emoji</div>";
}

$mesaj = [];

/* ---------- HİKAYE 3: Kayıp Yağmur Bulutu ---------- */
if (!eklendiMi($pdo, 'Kayıp Yağmur Bulutu')) {
    $stmt = $pdo->prepare('INSERT INTO hikayeler (baslik, alt_baslik, kapak_renk, kapak_ikon, sira, aktif) VALUES (?,?,?,?,?,1)');
    $stmt->execute(['Kayıp Yağmur Bulutu', 'Bulut\'un gökyüzü macerası', '#7A9FE0', '☁️', 3]);
    $hikayeId = $pdo->lastInsertId();

    $sayfalar = [
        ['Yüksekte, masmavi gökyüzünde küçük bir bulut süzülüyordu. Adı Bulut\'tu ve aşağıdaki susuz çiçeklere bakıp üzülüyordu.', ikon('☁️')],
        ['Güneş ısıttıkça, denizden ve nehirlerden buharlaşan su damlacıkları Bulut\'a katılmaya başladı. Bulut gittikçe büyüyor, ağırlaşıyordu.', ikon('☀️')],
        ['Rüzgar, dolu Bulut\'u dağların üzerine doğru sürükledi. "Artık zamanı geldi," diye fısıldadı rüzgar.', ikon('💨')],
        ['Bulut artık taşıyamayacak kadar ağırdı. Küçük su damlaları halinde aşağı süzülmeye başladı — yağmur yağıyordu!', ikon('🌧️')],
        ['Yağmur damlaları toprağa, çiçeklere ve nehre ulaştı. Çiçekler canlandı, nehir coştu. Bulut mutluydu — çünkü su, dönüp dolaşıp yine ona geri gelecekti.', ikon('🌈')],
    ];
    foreach ($sayfalar as $i => $s) {
        $ins = $pdo->prepare('INSERT INTO hikaye_sayfalari (hikaye_id, sayfa_no, sahne_svg, metin) VALUES (?,?,?,?)');
        $ins->execute([$hikayeId, $i + 1, $s[1], $s[0]]);
    }
    $mesaj[] = 'Kayıp Yağmur Bulutu eklendi (5 sayfa).';
} else {
    $mesaj[] = 'Kayıp Yağmur Bulutu zaten mevcuttu, atlandı.';
}

/* ---------- HİKAYE 4: Musluk Kahramanları ---------- */
if (!eklendiMi($pdo, 'Musluk Kahramanları')) {
    $stmt = $pdo->prepare('INSERT INTO hikayeler (baslik, alt_baslik, kapak_renk, kapak_ikon, sira, aktif) VALUES (?,?,?,?,?,1)');
    $stmt->execute(['Musluk Kahramanları', 'Bir sınıfın su tasarrufu günü', '#4CAF7D', '🦸', 4]);
    $hikayeId = $pdo->lastInsertId();

    $sayfalar = [
        ['Teneffüste lavaboya giden Zeynep, bir musluğun kimse kapatmadan damladığını fark etti. "Bu böyle olmaz!" dedi kendi kendine.', ikon('🚰')],
        ['Zeynep hemen öğretmenine koştu. "Öğretmenim, tuvaletteki musluk damlıyor, çok su israf oluyor!"', ikon('🙋‍♀️')],
        ['Öğretmen okulun hizmetlisini çağırdı. Birlikte musluğu incelediler ve contayı değiştirip tamir ettiler.', ikon('🔧')],
        ['Sınıfa dönen Zeynep ve arkadaşları, "Suyu Boşa Harcama!" yazan renkli bir pankart hazırladılar ve okul koridoruna astılar.', ikon('🎨')],
        ['Hafta sonunda okul müdürü, sınıfa "Su Kahramanları" rozetini verdi. Herkes gurur doluydu — küçük bir fark, büyük bir değişimdi!', ikon('🏅')],
    ];
    foreach ($sayfalar as $i => $s) {
        $ins = $pdo->prepare('INSERT INTO hikaye_sayfalari (hikaye_id, sayfa_no, sahne_svg, metin) VALUES (?,?,?,?)');
        $ins->execute([$hikayeId, $i + 1, $s[1], $s[0]]);
    }
    $mesaj[] = 'Musluk Kahramanları eklendi (5 sayfa).';
} else {
    $mesaj[] = 'Musluk Kahramanları zaten mevcuttu, atlandı.';
}
?>
<!DOCTYPE html>
<html lang="tr"><head><meta charset="UTF-8"><title>Tohumlama</title><link rel="stylesheet" href="admin.css"></head>
<body>
  <div class="admin-wrap">
    <h2>Hikaye Tohumlama Sonucu</h2>
    <ul><?php foreach ($mesaj as $m): ?><li><?= htmlspecialchars($m) ?></li><?php endforeach; ?></ul>
    <p><a href="hikayeler.php">← Hikayeler paneline dön</a></p>
    <p style="color:#993C1D;"><strong>Bu işlem bitince bu dosyayı (seed-hikayeler.php) sunucudan silin.</strong></p>
  </div>
</body></html>