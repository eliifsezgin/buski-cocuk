<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/yardimci.php';

if (!empty($_SESSION['admin_id'])) {
    header('Location: index.php');
    exit;
}

$hata = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kullaniciAdi = trim($_POST['kullanici_adi'] ?? '');
    $sifre = $_POST['sifre'] ?? '';

    // Aynı IP'den 15 dakikada en fazla 5 hatalı deneme
    $izin = hizIzni('giris', 5, 15 * 60);

    $stmt = $pdo->prepare('SELECT * FROM admin_kullanicilar WHERE kullanici_adi = ?');
    $stmt->execute([$kullaniciAdi]);
    $admin = $stmt->fetch();

    if (!$izin) {
        $hata = 'Çok fazla hatalı deneme yapıldı. Lütfen 15 dakika sonra tekrar deneyin.';
    } elseif ($admin && password_verify($sifre, $admin['sifre_hash'])) {
        hizTemizle('giris');
        session_regenerate_id(true);
        $_SESSION['admin_id'] = $admin['id'];
        $_SESSION['admin_kullanici_adi'] = $admin['kullanici_adi'];
        header('Location: index.php');
        exit;
    } else {
        $hata = 'Kullanıcı adı veya şifre hatalı.';
    }
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Yönetim Girişi — Su Kâşifleri</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&family=Nunito:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="admin.css">
</head>
<body class="login-body">
  <form class="login-card" method="post">
    <h1>🔐 Yönetim Girişi</h1>
    <?php if ($hata): ?><p class="login-error"><?= htmlspecialchars($hata) ?></p><?php endif; ?>
    <label>Kullanıcı Adı</label>
    <input type="text" name="kullanici_adi" required autofocus>
    <label>Şifre</label>
    <input type="password" name="sifre" required>
    <button type="submit">Giriş Yap</button>
  </form>
</body>
</html>