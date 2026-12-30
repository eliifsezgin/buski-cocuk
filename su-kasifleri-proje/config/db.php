<?php
// Canlı ortamda bu değerler sunucu ortam değişkenlerinden (.env / hosting panel)
// okunur; env değişkeni tanımlı değilse aşağıdaki yerel geliştirme değerleri kullanılır.
$host    = getenv('DB_HOST') ?: '127.0.0.1';
$dbname  = getenv('DB_NAME') ?: 'su_kasifleri';
$user    = getenv('DB_USER') ?: 'root';
$pass    = getenv('DB_PASS') ?: '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    error_log('Veritabanı bağlantı hatası: ' . $e->getMessage());
    http_response_code(503);
    exit('Site şu anda bakımda, lütfen biraz sonra tekrar dene. 💧');
}