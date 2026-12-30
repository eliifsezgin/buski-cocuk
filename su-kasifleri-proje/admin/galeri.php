<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/yardimci.php';
requireLogin();

$filtre = $_GET['filtre'] ?? 'bekliyor';
if (!in_array($filtre, ['bekliyor', 'onaylandi', 'reddedildi', 'hepsi'], true)) { $filtre = 'bekliyor'; }

$hata = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $islem = isset($_POST['onayla']) ? 'onayla' : (isset($_POST['reddet']) ? 'reddet' : 'sil');
    $id = (int)($_POST[$islem] ?? 0);
    $stmt = $pdo->prepare('SELECT resim_dosyasi FROM galeri_gonderiler WHERE id = ?');
    $stmt->execute([$id]);
    $dosya = $stmt->fetchColumn();

    if ($dosya === false) {
        $hata = 'Gönderi bulunamadı.';
    } elseif ($islem === 'sil') {
        $yol = galeriDosyasi($dosya);
        if ($yol !== null && !unlink($yol)) {
            $hata = 'Resim dosyası silinemedi.';
        } else {
            $pdo->prepare('DELETE FROM galeri_gonderiler WHERE id = ?')->execute([$id]);
        }
    } elseif (!galeriTasi($dosya, $islem === 'onayla' ? GALERI_ACIK : GALERI_OZEL)) {
        $hata = 'Resim dosyası bulunamadı veya taşınamadı.';
    } else {
        $pdo->prepare('UPDATE galeri_gonderiler SET durum = ? WHERE id = ?')
            ->execute([$islem === 'onayla' ? 'onaylandi' : 'reddedildi', $id]);
    }

    if ($hata === '') {
        header('Location: galeri.php?filtre=' . $filtre);
        exit;
    }
}

if ($filtre === 'hepsi') {
    $gonderiler = $pdo->query('SELECT * FROM galeri_gonderiler ORDER BY gonderim_tarihi DESC')->fetchAll();
} else {
    $stmt = $pdo->prepare('SELECT * FROM galeri_gonderiler WHERE durum = ? ORDER BY gonderim_tarihi DESC');
    $stmt->execute([$filtre]);
    $gonderiler = $stmt->fetchAll();
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Topluluk Galerisi — Yönetim</title>
<link rel="stylesheet" href="admin.css">
<style>
  .gallery-review-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; margin-top: 20px; }
  .gallery-review-card { background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 6px 18px rgba(15,111,168,0.12); }
  .gallery-review-card img { width: 100%; height: 180px; object-fit: cover; display: block; background: #f4f4f4; }
  .gallery-review-card__body { padding: 12px 14px; }
  .gallery-review-card__name { font-weight: 700; margin-bottom: 4px; }
  .gallery-review-card__date { font-size: 0.8rem; color: #777; margin-bottom: 10px; }
  .gallery-review-card__actions a { margin-right: 10px; font-size: 0.9rem; }
  .status-pill { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 0.75rem; margin-bottom: 8px; }
  .status-bekliyor { background: #FFE7B0; color: #8a5a00; }
  .status-onaylandi { background: #D3F3E0; color: #1a6b3c; }
  .status-reddedildi { background: #FAECE7; color: #993C1D; }
  .filter-tabs { display: flex; gap: 8px; margin-top: 16px; }
  .filter-tabs a { padding: 6px 14px; border-radius: 999px; background: #fff; text-decoration: none; color: #114B5F; font-size: 0.9rem; }
  .filter-tabs a.active { background: #0F6FA8; color: #fff; }
</style>
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🖼️ Topluluk Galerisi</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>
    <p>Çocukların gönderdiği boyama resimlerini burada onaylayın veya reddedin. Onaylananlar sitedeki galeri sayfasında herkese görünür olur.</p>

    <div class="filter-tabs">
      <a href="?filtre=bekliyor" class="<?= $filtre === 'bekliyor' ? 'active' : '' ?>">Bekleyen</a>
      <a href="?filtre=onaylandi" class="<?= $filtre === 'onaylandi' ? 'active' : '' ?>">Onaylanan</a>
      <a href="?filtre=reddedildi" class="<?= $filtre === 'reddedildi' ? 'active' : '' ?>">Reddedilen</a>
      <a href="?filtre=hepsi" class="<?= $filtre === 'hepsi' ? 'active' : '' ?>">Hepsi</a>
    </div>

    <?php if (empty($gonderiler)): ?>
      <p style="margin-top:20px; color:#777;">Bu filtrede gönderi yok.</p>
    <?php endif; ?>

    <div class="gallery-review-grid">
      <?php foreach ($gonderiler as $g): ?>
      <div class="gallery-review-card">
        <img src="resim.php?id=<?= (int)$g['id'] ?>" alt="<?= htmlspecialchars($g['kasif_adi']) ?>'in resmi" loading="lazy">
        <div class="gallery-review-card__body">
          <span class="status-pill status-<?= htmlspecialchars($g['durum']) ?>"><?= htmlspecialchars($g['durum']) ?></span>
          <div class="gallery-review-card__name"><?= htmlspecialchars($g['kasif_adi']) ?></div>
          <div class="gallery-review-card__date"><?= htmlspecialchars($g['gonderim_tarihi']) ?></div>
          <div class="gallery-review-card__actions">
            <?php if ($g['durum'] !== 'onaylandi'): ?><?= islemButonu('onayla', $g['id'], '✅ Onayla', '', '?filtre=' . $filtre) ?><?php endif; ?>
            <?php if ($g['durum'] !== 'reddedildi'): ?><?= islemButonu('reddet', $g['id'], '🚫 Reddet', '', '?filtre=' . $filtre) ?><?php endif; ?>
            <?= islemButonu('sil', $g['id'], '🗑️ Sil', 'Resim ve dosya kalıcı olarak silinsin mi?', '?filtre=' . $filtre) ?>
          </div>
        </div>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</body>
</html>