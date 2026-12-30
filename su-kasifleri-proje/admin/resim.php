<?php
// Galeri resimlerini yalnızca giriş yapmış yöneticiye gösterir
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/yardimci.php';
requireLogin();

$stmt = $pdo->prepare('SELECT resim_dosyasi FROM galeri_gonderiler WHERE id = ?');
$stmt->execute([(int)($_GET['id'] ?? 0)]);
$ad = $stmt->fetchColumn();
$yol = $ad ? galeriDosyasi($ad) : null;

if ($yol === null) {
    http_response_code(404);
    exit;
}

header('Content-Type: ' . (str_ends_with($yol, '.png') ? 'image/png' : 'image/jpeg'));
header('X-Content-Type-Options: nosniff');
header('Cache-Control: private, no-store');
readfile($yol);
