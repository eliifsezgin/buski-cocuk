<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$hata = '';

if (isset($_POST['sil'])) {
    $stmt = $pdo->prepare('DELETE FROM boyama_sablonlari WHERE id = ?');
    $stmt->execute([(int)$_POST['sil']]);
    header('Location: boyama.php');
    exit;
}

$duzenle = null;
if (isset($_GET['duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM boyama_sablonlari WHERE id = ?');
    $stmt->execute([(int)$_GET['duzenle']]);
    $duzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $baslik = trim($_POST['baslik'] ?? '');
    $ikon_svg = trim($_POST['ikon_svg'] ?? '');
    $sablon_svg = trim($_POST['sablon_svg'] ?? '');
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($baslik === '' || $sablon_svg === '') {
        $hata = 'Başlık ve tuval SVG kodu zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE boyama_sablonlari SET baslik=?, ikon_svg=?, sablon_svg=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$baslik, $ikon_svg, $sablon_svg, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO boyama_sablonlari (baslik, ikon_svg, sablon_svg, sira, aktif) VALUES (?,?,?,?,?)');
                $stmt->execute([$baslik, $ikon_svg, $sablon_svg, $sira, $aktif]);
            }
            header('Location: boyama.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $duzenle = formVerisi($id, $aktif);
}

$sablonlar = $pdo->query('SELECT * FROM boyama_sablonlari ORDER BY sira, id')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Boyama Şablonları — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🎨 Boyama Şablonları</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="id" value="<?= $duzenle['id'] ?? '' ?>">
      <h2><?= !empty($duzenle['id']) ? 'Şablonu Düzenle' : 'Yeni Şablon Ekle' ?></h2>

      <label>Başlık (örn: Damla, Balık, Musluk Sahnesi)</label>
      <input type="text" name="baslik" value="<?= htmlspecialchars($duzenle['baslik'] ?? '') ?>" required>

      <label>Şablon Seçici İkonu (küçük SVG, viewBox 0 0 40 40 önerilir)</label>
      <textarea name="ikon_svg" rows="3"><?= htmlspecialchars($duzenle['ikon_svg'] ?? '') ?></textarea>

      <label>Tuval SVG Kodu (boyanabilir bölgeler <code>class="colorable"</code> içermeli)</label>
      <textarea name="sablon_svg" rows="8" required><?= htmlspecialchars($duzenle['sablon_svg'] ?? '') ?></textarea>

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($duzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($duzenle) || $duzenle['aktif']) ? 'checked' : '' ?>>
        Sitede göster (aktif)
      </label>

      <button type="submit"><?= !empty($duzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($duzenle): ?><a href="boyama.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Başlık</th><th>Sıra</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($sablonlar as $s): ?>
        <tr>
          <td><?= htmlspecialchars($s['baslik']) ?></td>
          <td><?= (int)$s['sira'] ?></td>
          <td><?= $s['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?duzenle=<?= $s['id'] ?>">Düzenle</a> |
            <?= islemButonu('sil', $s['id'], 'Sil', 'Silinsin mi?', 'boyama.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</body>
</html>