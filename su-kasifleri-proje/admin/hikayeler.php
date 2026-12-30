<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();

$hata = '';

/* ============================================
   HİKAYE (kitap) İŞLEMLERİ
   ============================================ */
if (isset($_POST['hikaye_sil'])) {
    $stmt = $pdo->prepare('DELETE FROM hikayeler WHERE id = ?');
    $stmt->execute([(int)$_POST['hikaye_sil']]);
    header('Location: hikayeler.php');
    exit;
}

$hikayeDuzenle = null;
if (isset($_GET['hikaye_duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM hikayeler WHERE id = ?');
    $stmt->execute([(int)$_GET['hikaye_duzenle']]);
    $hikayeDuzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['form_tipi']) && $_POST['form_tipi'] === 'hikaye') {
    $baslik = trim($_POST['baslik'] ?? '');
    $altBaslik = trim($_POST['alt_baslik'] ?? '');
    $kapakRenk = trim($_POST['kapak_renk'] ?? '#2FA8D9');
    $kapakIkon = trim($_POST['kapak_ikon'] ?? '📖');
    $sira = (int)($_POST['sira'] ?? 0);
    $aktif = isset($_POST['aktif']) ? 1 : 0;
    $id = (int)($_POST['id'] ?? 0);

    if ($baslik === '') {
        $hata = 'Kitap başlığı zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE hikayeler SET baslik=?, alt_baslik=?, kapak_renk=?, kapak_ikon=?, sira=?, aktif=? WHERE id=?');
                $stmt->execute([$baslik, $altBaslik, $kapakRenk, $kapakIkon, $sira, $aktif, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO hikayeler (baslik, alt_baslik, kapak_renk, kapak_ikon, sira, aktif) VALUES (?,?,?,?,?,?)');
                $stmt->execute([$baslik, $altBaslik, $kapakRenk, $kapakIkon, $sira, $aktif]);
            }
            header('Location: hikayeler.php');
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $hikayeDuzenle = formVerisi($id, $aktif);
}

/* ============================================
   SAYFA (kitap içi sayfa) İŞLEMLERİ
   ============================================ */
$aktifHikayeId = (int)($_GET['hikaye'] ?? 0);

if (isset($_POST['sayfa_sil'])) {
    $stmt = $pdo->prepare('DELETE FROM hikaye_sayfalari WHERE id = ?');
    $stmt->execute([(int)$_POST['sayfa_sil']]);
    header('Location: hikayeler.php?hikaye=' . $aktifHikayeId);
    exit;
}

$sayfaDuzenle = null;
if (isset($_GET['sayfa_duzenle'])) {
    $stmt = $pdo->prepare('SELECT * FROM hikaye_sayfalari WHERE id = ?');
    $stmt->execute([(int)$_GET['sayfa_duzenle']]);
    $sayfaDuzenle = $stmt->fetch();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['form_tipi']) && $_POST['form_tipi'] === 'sayfa') {
    $hikayeId = (int)($_POST['hikaye_id'] ?? 0);
    $sayfaNo = (int)($_POST['sayfa_no'] ?? 0);
    $sahneSvg = trim($_POST['sahne_svg'] ?? '');
    $metin = trim($_POST['metin'] ?? '');
    $id = (int)($_POST['id'] ?? 0);

    if ($hikayeId <= 0 || $metin === '') {
        $hata = 'Sayfa metni zorunludur.';
    } else {
        try {
            if ($id > 0) {
                $stmt = $pdo->prepare('UPDATE hikaye_sayfalari SET sayfa_no=?, sahne_svg=?, metin=? WHERE id=?');
                $stmt->execute([$sayfaNo, $sahneSvg, $metin, $id]);
            } else {
                $stmt = $pdo->prepare('INSERT INTO hikaye_sayfalari (hikaye_id, sayfa_no, sahne_svg, metin) VALUES (?,?,?,?)');
                $stmt->execute([$hikayeId, $sayfaNo, $sahneSvg, $metin]);
            }
            header('Location: hikayeler.php?hikaye=' . $hikayeId);
            exit;
        } catch (PDOException $e) {
            error_log($e->getMessage());
            $hata = KAYIT_HATASI;
        }
    }
    $sayfaDuzenle = formVerisi($id);
}

$hikayeler = $pdo->query('SELECT * FROM hikayeler ORDER BY sira, id')->fetchAll();

$sayfalar = [];
$aktifHikaye = null;
if ($aktifHikayeId > 0) {
    foreach ($hikayeler as $h) { if ($h['id'] == $aktifHikayeId) { $aktifHikaye = $h; break; } }
    if ($aktifHikaye) {
        $stmt = $pdo->prepare('SELECT * FROM hikaye_sayfalari WHERE hikaye_id = ? ORDER BY sayfa_no, id');
        $stmt->execute([$aktifHikayeId]);
        $sayfalar = $stmt->fetchAll();
    }
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Hikaye Köşesi — Yönetim</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span><a href="index.php">← Panel</a> / 📖 Hikaye Köşesi</span>
    <span><a href="logout.php">Çıkış</a></span>
  </header>

  <div class="admin-wrap">
    <?php if ($hata): ?><p class="admin-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>

    <!-- ========== KİTAP LİSTESİ + EKLEME/DÜZENLEME ========== -->
    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="form_tipi" value="hikaye">
      <input type="hidden" name="id" value="<?= $hikayeDuzenle['id'] ?? '' ?>">
      <h2><?= !empty($hikayeDuzenle['id']) ? 'Kitabı Düzenle' : 'Yeni Kitap Ekle' ?></h2>

      <label>Başlık</label>
      <input type="text" name="baslik" value="<?= htmlspecialchars($hikayeDuzenle['baslik'] ?? '') ?>" required>

      <label>Alt Başlık (opsiyonel)</label>
      <input type="text" name="alt_baslik" value="<?= htmlspecialchars($hikayeDuzenle['alt_baslik'] ?? '') ?>">

      <label>Kapak Rengi (hex)</label>
      <input type="text" name="kapak_renk" value="<?= htmlspecialchars($hikayeDuzenle['kapak_renk'] ?? '#2FA8D9') ?>">

      <label>Kapak İkonu (emoji)</label>
      <input type="text" name="kapak_ikon" value="<?= htmlspecialchars($hikayeDuzenle['kapak_ikon'] ?? '📖') ?>" maxlength="4">

      <label>Sıra</label>
      <input type="number" name="sira" value="<?= htmlspecialchars($hikayeDuzenle['sira'] ?? '0') ?>">

      <label class="admin-checkbox">
        <input type="checkbox" name="aktif" <?= (!isset($hikayeDuzenle) || $hikayeDuzenle['aktif']) ? 'checked' : '' ?>>
        Sitede göster (aktif)
      </label>

      <button type="submit"><?= !empty($hikayeDuzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($hikayeDuzenle): ?><a href="hikayeler.php" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>Başlık</th><th>Sayfa Sayısı</th><th>Sıra</th><th>Aktif</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($hikayeler as $h):
          $sayfaSayisi = $pdo->prepare('SELECT COUNT(*) FROM hikaye_sayfalari WHERE hikaye_id = ?');
          $sayfaSayisi->execute([$h['id']]);
        ?>
        <tr style="<?= $h['id'] == $aktifHikayeId ? 'background:#EAF9FF;' : '' ?>">
          <td><?= htmlspecialchars($h['kapak_ikon'] . ' ' . $h['baslik']) ?></td>
          <td><?= (int)$sayfaSayisi->fetchColumn() ?> sayfa</td>
          <td><?= (int)$h['sira'] ?></td>
          <td><?= $h['aktif'] ? '✅' : '⛔' ?></td>
          <td>
            <a href="?hikaye=<?= $h['id'] ?>">📄 Sayfaları Yönet</a> |
            <a href="?hikaye_duzenle=<?= $h['id'] ?>">Düzenle</a> |
            <?= islemButonu('hikaye_sil', $h['id'], 'Sil', 'Kitap ve TÜM sayfaları silinsin mi?', 'hikayeler.php') ?>
          </td>
        </tr>
        <?php endforeach; ?>
      </tbody>
    </table>

    <?php if ($aktifHikaye): ?>
    <!-- ========== SEÇİLİ KİTABIN SAYFALARI ========== -->
    <h2 style="margin-top:40px;">📄 "<?= htmlspecialchars($aktifHikaye['baslik']) ?>" — Sayfalar</h2>

    <form class="admin-form" method="post">
      <?= csrfAlani() ?>
      <input type="hidden" name="form_tipi" value="sayfa">
      <input type="hidden" name="id" value="<?= $sayfaDuzenle['id'] ?? '' ?>">
      <input type="hidden" name="hikaye_id" value="<?= $aktifHikaye['id'] ?>">
      <h2 style="font-size:1.1rem;"><?= !empty($sayfaDuzenle['id']) ? 'Sayfayı Düzenle' : 'Yeni Sayfa Ekle' ?></h2>

      <label>Sayfa No (sıralama için — 1, 2, 3…)</label>
      <input type="number" name="sayfa_no" value="<?= htmlspecialchars($sayfaDuzenle['sayfa_no'] ?? (count($sayfalar) + 1)) ?>">

      <label>Sahne SVG Kodu (illüstrasyon — boş bırakılırsa varsayılan simge görünür)</label>
      <textarea name="sahne_svg" rows="6"><?= htmlspecialchars($sayfaDuzenle['sahne_svg'] ?? '') ?></textarea>

      <label>Hikaye Metni</label>
      <textarea name="metin" rows="4" required><?= htmlspecialchars($sayfaDuzenle['metin'] ?? '') ?></textarea>

      <button type="submit"><?= !empty($sayfaDuzenle['id']) ? 'Güncelle' : 'Ekle' ?></button>
      <?php if ($sayfaDuzenle): ?><a href="?hikaye=<?= $aktifHikaye['id'] ?>" class="admin-cancel">İptal</a><?php endif; ?>
    </form>

    <table class="admin-table">
      <thead><tr><th>No</th><th>Metin (önizleme)</th><th></th></tr></thead>
      <tbody>
        <?php foreach ($sayfalar as $s): ?>
        <tr>
          <td><?= (int)$s['sayfa_no'] ?></td>
          <td><?= htmlspecialchars(mb_substr($s['metin'], 0, 70)) ?><?= mb_strlen($s['metin']) > 70 ? '…' : '' ?></td>
          <td>
            <a href="?hikaye=<?= $aktifHikaye['id'] ?>&sayfa_duzenle=<?= $s['id'] ?>">Düzenle</a> |
            <?= islemButonu('sayfa_sil', $s['id'], 'Sil', 'Sayfa silinsin mi?', '?hikaye=' . $aktifHikaye['id']) ?>
          </td>
        </tr>
        <?php endforeach; ?>
        <?php if (empty($sayfalar)): ?>
        <tr><td colspan="3" style="color:#777;">Henüz sayfa eklenmedi.</td></tr>
        <?php endif; ?>
      </tbody>
    </table>
    <?php endif; ?>

  </div>
</body>
</html>