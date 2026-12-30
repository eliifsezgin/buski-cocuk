<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$hata = '';

if (isset($_POST['sil'])) {
    $stmt = $pdo->prepare('DELETE FROM bilgi_kartlari WHERE id = ?');
    $stmt->execute([(int)$_POST['sil']]);
    header('Location: bilgi.php');
    exit;
}

$duzenle = null;
if (isset($_GET['duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM bilgi_kartlari WHERE id = ?');
    $stmt->execute([(int)$_GET['duzenle']]);
    $duzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kategori_anahtar = trim($_POST['kategori_anahtar'] ?? '');
    $kategori_baslik = trim($_POST['kategori_baslik'] ?? '');
    $kategori_ikon = trim($_POST['kategori_ikon'] ?? '💧');
    $kategori_renk = trim($_POST['kategori_renk'] ?? '#C8ECFF');
    $fact_ikon = trim($_POST['fact_ikon'] ?? '💡');
    $fact_metin = trim($_POST['fact_metin'] ?? '');
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($kategori_anahtar === '' || $kategori_baslik === '' || $fact_metin === '') {
        $hata = 'Kategori anahtarı, kategori başlığı ve bilgi metni zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE bilgi_kartlari SET kategori_anahtar=?, kategori_baslik=?, kategori_ikon=?, kategori_renk=?, fact_ikon=?, fact_metin=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$kategori_anahtar, $kategori_baslik, $kategori_ikon, $kategori_renk, $fact_ikon, $fact_metin, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO bilgi_kartlari (kategori_anahtar, kategori_baslik, kategori_ikon, kategori_renk, fact_ikon, fact_metin, sira, aktif) VALUES (?,?,?,?,?,?,?,?)');
                $stmt->execute([$kategori_anahtar, $kategori_baslik, $kategori_ikon, $kategori_renk, $fact_ikon, $fact_metin, $sira, $aktif]);
            }
            header('Location: bilgi.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $duzenle = formVerisi($id, $aktif);
}

$kartlar = $pdo->query('SELECT * FROM bilgi_kartlari ORDER BY kategori_anahtar, sira, id')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Bilgi Ormanı — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🌳 Bilgi Ormanı</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="id" value="<?= $duzenle['id'] ?? '' ?>">
      <h2><?= !empty($duzenle['id']) ? 'Kartı Düzenle' : 'Yeni Bilgi Kartı Ekle' ?></h2>

      <label>Kategori Anahtarı (örn: dongu, tasarruf, doga, eglence — mevcut kategoriye eklemek için aynısını yaz)</label>
      <input type="text" name="kategori_anahtar" value="<?= htmlspecialchars($duzenle['kategori_anahtar'] ?? '') ?>" required>

      <label>Kategori Başlığı (örn: Su Döngüsü)</label>
      <input type="text" name="kategori_baslik" value="<?= htmlspecialchars($duzenle['kategori_baslik'] ?? '') ?>" required>

      <label>Kategori İkonu (emoji)</label>
      <input type="text" name="kategori_ikon" value="<?= htmlspecialchars($duzenle['kategori_ikon'] ?? '💧') ?>" maxlength="4">

      <label>Kategori Rengi (hex)</label>
      <input type="text" name="kategori_renk" value="<?= htmlspecialchars($duzenle['kategori_renk'] ?? '#C8ECFF') ?>">

      <label>Bilgi İkonu (emoji)</label>
      <input type="text" name="fact_ikon" value="<?= htmlspecialchars($duzenle['fact_ikon'] ?? '💡') ?>" maxlength="4">

      <label>Bilgi Metni</label>
      <textarea name="fact_metin" rows="3" required><?= htmlspecialchars($duzenle['fact_metin'] ?? '') ?></textarea>

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($duzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($duzenle) || $duzenle['aktif']) ? 'checked' : '' ?>>
        Sitede göster (aktif)
      </label>

      <button type="submit"><?= !empty($duzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($duzenle): ?><a href="bilgi.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Kategori</th><th>Bilgi</th><th>Sıra</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($kartlar as $k): ?>
        <tr>
          <td><?= htmlspecialchars($k['kategori_ikon'] . ' ' . $k['kategori_baslik']) ?></td>
          <td><?= htmlspecialchars(mb_substr($k['fact_metin'], 0, 60)) ?><?= mb_strlen($k['fact_metin']) > 60 ? '…' : '' ?></td>
          <td><?= (int)$k['sira'] ?></td>
          <td><?= $k['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?duzenle=<?= $k['id'] ?>">Düzenle</a> |
            <?= islemButonu('sil', $k['id'], 'Sil', 'Silinsin mi?', 'bilgi.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</body>
</html>