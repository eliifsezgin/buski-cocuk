<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/yardimci.php';
requireLogin();

$hata = '';

if (isset($_POST['sil'])) {
    $stmt = $pdo->prepare('DELETE FROM etkinlikler WHERE id = ?');
    $stmt->execute([(int)$_POST['sil']]);
    header('Location: etkinlikler.php');
    exit;
}

$duzenle = null;
if (isset($_GET['duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM etkinlikler WHERE id = ?');
    $stmt->execute([(int)$_GET['duzenle']]);
    $duzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $baslik = trim($_POST['baslik'] ?? '');
    $aciklama = trim($_POST['aciklama'] ?? '');
    $etiket = trim($_POST['etiket'] ?? '');
    $etiket_renk = trim($_POST['etiket_renk'] ?? '#E6D9FF');
    $etiket_yazi_renk = trim($_POST['etiket_yazi_renk'] ?? '#7A5BC7');
    $tarih = $_POST['tarih'] ?? '';
    $durum = $_POST['durum'] ?? 'upcoming';
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($baslik === '' || $tarih === '') {
        $hata = 'Başlık ve tarih zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE etkinlikler SET baslik=?, aciklama=?, etiket=?, etiket_renk=?, etiket_yazi_renk=?, tarih=?, durum=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$baslik, $aciklama, $etiket, $etiket_renk, $etiket_yazi_renk, $tarih, $durum, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO etkinlikler (baslik, aciklama, etiket, etiket_renk, etiket_yazi_renk, tarih, durum, sira, aktif) VALUES (?,?,?,?,?,?,?,?,?)');
                $stmt->execute([$baslik, $aciklama, $etiket, $etiket_renk, $etiket_yazi_renk, $tarih, $durum, $sira, $aktif]);
            }
            header('Location: etkinlikler.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $duzenle = formVerisi($id, $aktif);
}

$etkinlikler = $pdo->query('SELECT * FROM etkinlikler ORDER BY tarih DESC')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Etkinlikler — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🎉 Etkinlikler</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="id" value="<?= $duzenle['id'] ?? '' ?>">
      <h2><?= !empty($duzenle['id']) ? 'Etkinliği Düzenle' : 'Yeni Etkinlik Ekle' ?></h2>

      <label>Başlık</label>
      <input type="text" name="baslik" value="<?= htmlspecialchars($duzenle['baslik'] ?? '') ?>" required>

      <label>Açıklama</label>
      <textarea name="aciklama" rows="3"><?= htmlspecialchars($duzenle['aciklama'] ?? '') ?></textarea>

      <label>Etiket (örn: 🎨 Yarışma)</label>
      <input type="text" name="etiket" value="<?= htmlspecialchars($duzenle['etiket'] ?? '') ?>">

      <label>Etiket Arkaplan Rengi</label>
      <input type="text" name="etiket_renk" value="<?= htmlspecialchars($duzenle['etiket_renk'] ?? '#E6D9FF') ?>">

      <label>Etiket Yazı Rengi</label>
      <input type="text" name="etiket_yazi_renk" value="<?= htmlspecialchars($duzenle['etiket_yazi_renk'] ?? '#7A5BC7') ?>">

      <label>Tarih</label>
      <input type="date" name="tarih" value="<?= htmlspecialchars($duzenle['tarih'] ?? '') ?>" required>

      <label>Durum (tarihi geçen etkinlikler sitede otomatik olarak “Geçmiş” görünür)</label>
      <select name="durum">
        <option value="upcoming" <?= (($duzenle['durum'] ?? '') === 'upcoming') ? 'selected' : '' ?>>Yaklaşan</option>
        <option value="past" <?= (($duzenle['durum'] ?? '') === 'past') ? 'selected' : '' ?>>Geçmiş</option>
      </select>

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($duzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($duzenle) || $duzenle['aktif']) ? 'checked' : '' ?>>
        Sitede göster (aktif)
      </label>

      <button type="submit"><?= !empty($duzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($duzenle): ?><a href="etkinlikler.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Başlık</th><th>Tarih</th><th>Durum</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($etkinlikler as $e): ?>
        <tr>
          <td><?= htmlspecialchars($e['baslik']) ?></td>
          <td><?= htmlspecialchars($e['tarih']) ?></td>
          <td><?= etkinlikDurumu($e) === 'upcoming' ? 'Yaklaşan' : 'Geçmiş' ?></td>
          <td><?= $e['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?duzenle=<?= $e['id'] ?>">Düzenle</a> |
            <?= islemButonu('sil', $e['id'], 'Sil', 'Silinsin mi?', 'etkinlikler.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</body>
</html>