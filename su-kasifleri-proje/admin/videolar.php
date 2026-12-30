<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$hata = '';

if (isset($_POST['sil'])) {
    $stmt = $pdo->prepare('DELETE FROM videolar WHERE id = ?');
    $stmt->execute([(int)$_POST['sil']]);
    header('Location: videolar.php');
    exit;
}

$duzenle = null;
if (isset($_GET['duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM videolar WHERE id = ?');
    $stmt->execute([(int)$_GET['duzenle']]);
    $duzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $baslik = trim($_POST['baslik'] ?? '');
    $kategori = $_POST['kategori'] ?? 'dongu';
    $video_src = trim($_POST['video_src'] ?? '');
    $sure = trim($_POST['sure'] ?? '');
    $renk_kodu = trim($_POST['renk_kodu'] ?? '#C8ECFF');
    $ikon_svg = trim($_POST['ikon_svg'] ?? '');
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($baslik === '' || $video_src === '') {
        $hata = 'Başlık ve video dosya yolu zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE videolar SET baslik=?, kategori=?, video_src=?, sure=?, renk_kodu=?, ikon_svg=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$baslik, $kategori, $video_src, $sure, $renk_kodu, $ikon_svg, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO videolar (baslik, kategori, video_src, sure, renk_kodu, ikon_svg, sira, aktif) VALUES (?,?,?,?,?,?,?,?)');
                $stmt->execute([$baslik, $kategori, $video_src, $sure, $renk_kodu, $ikon_svg, $sira, $aktif]);
            }
            header('Location: videolar.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $duzenle = formVerisi($id, $aktif);
}

$videolar = $pdo->query('SELECT * FROM videolar ORDER BY sira, id')->fetchAll();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Videolar — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 🎬 Videolar</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="id" value="<?= $duzenle['id'] ?? '' ?>">
      <h2><?= !empty($duzenle['id']) ? 'Videoyu Düzenle' : 'Yeni Video Ekle' ?></h2>

      <label>Başlık</label>
      <input type="text" name="baslik" value="<?= htmlspecialchars($duzenle['baslik'] ?? '') ?>" required>

      <label>Kategori</label>
      <select name="kategori">
        <?php foreach (['dongu' => 'Su Döngüsü', 'tasarruf' => 'Tasarruf İpuçları', 'macera' => "Damla'nın Maceraları", 'deniz' => 'Deniz Canlıları', 'doga' => 'Doğa ve Çevre'] as $k => $v): ?>
          <option value="<?= $k ?>" <?= (($duzenle['kategori'] ?? '') === $k) ? 'selected' : '' ?>><?= $v ?></option>
        <?php endforeach; ?>
      </select>

      <label>Video Dosya Yolu (örn: assets/videos/ornek.mp4)</label>
      <input type="text" name="video_src" value="<?= htmlspecialchars($duzenle['video_src'] ?? '') ?>" required>

      <label>Süre (örn: 2 dk)</label>
      <input type="text" name="sure" value="<?= htmlspecialchars($duzenle['sure'] ?? '') ?>">

      <label>Kart Rengi (hex)</label>
      <input type="text" name="renk_kodu" value="<?= htmlspecialchars($duzenle['renk_kodu'] ?? '#C8ECFF') ?>">

      <label>İkon SVG (opsiyonel, boş bırakılabilir)</label>
      <textarea name="ikon_svg" rows="3"><?= htmlspecialchars($duzenle['ikon_svg'] ?? '') ?></textarea>

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($duzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($duzenle) || $duzenle['aktif']) ? 'checked' : '' ?>>
        Sitede göster (aktif)
      </label>

      <button type="submit"><?= !empty($duzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($duzenle): ?><a href="videolar.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Başlık</th><th>Kategori</th><th>Süre</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($videolar as $v): ?>
        <tr>
          <td><?= htmlspecialchars($v['baslik']) ?></td>
          <td><?= htmlspecialchars($v['kategori']) ?></td>
          <td><?= htmlspecialchars($v['sure']) ?></td>
          <td><?= $v['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?duzenle=<?= $v['id'] ?>">Düzenle</a> |
            <?= islemButonu('sil', $v['id'], 'Sil', 'Silinsin mi?', 'videolar.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</body>
</html>