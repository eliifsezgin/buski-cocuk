<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$hata = '';

if (isset($_POST['sil'])) {
    $stmt = $pdo->prepare('DELETE FROM bulmaca_kelimeler WHERE id = ?');
    $stmt->execute([(int)$_POST['sil']]);
    header('Location: bulmaca.php');
    exit;
}

$duzenle = null;
if (isset($_GET['duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM bulmaca_kelimeler WHERE id = ?');
    $stmt->execute([(int)$_GET['duzenle']]);
    $duzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kelime = mb_strtoupper(strtr(trim($_POST['kelime'] ?? ''), ['i' => 'İ', 'ı' => 'I']), 'UTF-8');
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($kelime === '' || !preg_match('/^[A-ZÇĞİÖŞÜ]{2,10}$/u', $kelime)) {
        $hata = 'Kelime 2-10 harf arasında, sadece harflerden oluşmalıdır.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE bulmaca_kelimeler SET kelime=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$kelime, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO bulmaca_kelimeler (kelime, sira, aktif) VALUES (?,?,?)');
                $stmt->execute([$kelime, $sira, $aktif]);
            }
            header('Location: bulmaca.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $duzenle = formVerisi($id, $aktif);
}

$kelimeler = $pdo->query('SELECT * FROM bulmaca_kelimeler ORDER BY sira, id')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Bulmaca Kelimeleri — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🧩 Bulmaca Kelimeleri</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="id" value="<?= $duzenle['id'] ?? '' ?>">
      <h2><?= !empty($duzenle['id']) ? 'Kelimeyi Düzenle' : 'Yeni Kelime Ekle' ?></h2>

      <label>Kelime (kelime bulmacasında büyük harflerle görünecek)</label>
      <input type="text" name="kelime" value="<?= htmlspecialchars($duzenle['kelime'] ?? '') ?>" required maxlength="10">

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($duzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($duzenle) || $duzenle['aktif']) ? 'checked' : '' ?>>
        Bulmacada kullan (aktif)
      </label>

      <button type="submit"><?= !empty($duzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($duzenle): ?><a href="bulmaca.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Kelime</th><th>Sıra</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($kelimeler as $k): ?>
        <tr>
          <td><?= htmlspecialchars($k['kelime']) ?></td>
          <td><?= (int)$k['sira'] ?></td>
          <td><?= $k['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?duzenle=<?= $k['id'] ?>">Düzenle</a> |
            <?= islemButonu('sil', $k['id'], 'Sil', 'Silinsin mi?', 'bulmaca.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</body>
</html>