<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
requireLogin();
?>
<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<title>Yönetim Paneli — Su Kâşifleri</title>
<link rel="stylesheet" href="admin.css">
</head>
<body>
  <header class="admin-topbar">
    <span>🧭 Su Kâşifleri — Yönetim Paneli</span>
    <span>Hoş geldin, <?= htmlspecialchars($_SESSION['admin_kullanici_adi']) ?> — <a href="logout.php">Çıkış</a></span>
  </header>
  <div class="admin-grid">
    <a class="admin-card" href="videolar.php">🎬 Videolar</a>
    <a class="admin-card" href="etkinlikler.php">🎉 Etkinlikler</a>
    <a class="admin-card" href="boyama.php">🎨 Boyama Şablonları</a>
    <a class="admin-card" href="bulmaca.php">🧩 Bulmaca Kelimeleri</a>
    <a class="admin-card" href="bilgi.php">🌳 Bilgi Ormanı</a>
    <a class="admin-card" href="hikayeler.php">📖 Hikaye Köşesi</a>
    <a class="admin-card" href="galeri.php">🖼️ Topluluk Galerisi</a>
  </div>
</body>
</html>