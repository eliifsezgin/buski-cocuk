<?php
if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'path'     => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    ]);
    session_start();
}

const KAYIT_HATASI = 'Kaydedilemedi: alanlardan biri çok uzun ya da geçersiz.';

function requireLogin() {
    if (empty($_SESSION['admin_id'])) {
        header('Location: login.php');
        exit;
    }
    // Yönetim panelindeki her POST isteği CSRF anahtarı taşımak zorunda
    if ($_SERVER['REQUEST_METHOD'] === 'POST'
        && !hash_equals(csrfAnahtari(), (string)($_POST['csrf'] ?? ''))) {
        http_response_code(400);
        exit('Oturum doğrulanamadı. Lütfen sayfayı yenileyip tekrar deneyin.');
    }
}

function csrfAnahtari() {
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function csrfAlani() {
    return '<input type="hidden" name="csrf" value="' . csrfAnahtari() . '">';
}

// Silme/onaylama gibi işlemler için küçük POST formu
function islemButonu($islem, $id, $etiket, $onayMesaji = '', $adres = '') {
    $onsubmit = $onayMesaji === '' ? '' :
        ' onsubmit="return confirm(' . htmlspecialchars(json_encode($onayMesaji, JSON_UNESCAPED_UNICODE)) . ')"';
    return '<form class="admin-inline" method="post" action="' . htmlspecialchars($adres) . '"' . $onsubmit . '>'
        . csrfAlani()
        . '<button type="submit" name="' . $islem . '" value="' . (int)$id . '">' . htmlspecialchars($etiket) . '</button></form>';
}

// Kayıt başarısız olunca formu kullanıcının yazdıklarıyla yeniden doldurur
function formVerisi($id, $aktif = 1) {
    return ['id' => $id, 'aktif' => $aktif] + array_filter($_POST, 'is_string');
}
