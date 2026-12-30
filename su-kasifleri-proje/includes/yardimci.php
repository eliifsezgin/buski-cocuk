<?php
// Onay bekleyen/reddedilen resimler web'den erişilemeyen klasörde durur;
// yalnızca onaylananlar public_html altına taşınır.
const GALERI_OZEL = __DIR__ . '/../depo/galeri/';
const GALERI_ACIK = __DIR__ . '/../public_html/uploads/galeri/';

function galeriDosyasi($ad) {
    foreach ([GALERI_OZEL, GALERI_ACIK] as $klasor) {
        if (is_file($klasor . basename($ad))) { return $klasor . basename($ad); }
    }
    return null;
}

function galeriTasi($ad, $hedefKlasor) {
    $kaynak = galeriDosyasi($ad);
    if ($kaynak === null) { return false; }
    if (!is_dir($hedefKlasor)) { mkdir($hedefKlasor, 0755, true); }
    $hedef = $hedefKlasor . basename($ad);
    return $kaynak === $hedef || rename($kaynak, $hedef);
}

// Tarihi geçen etkinlik, panelde "Yaklaşan" kalsa bile geçmiş sayılır
function etkinlikDurumu($etkinlik) {
    $bugun = (new DateTime('now', new DateTimeZone('Europe/Istanbul')))->format('Y-m-d');
    return ($etkinlik['durum'] === 'past' || $etkinlik['tarih'] < $bugun) ? 'past' : 'upcoming';
}

// IP başına hız sınırı: $saniye içinde en fazla $limit deneme. İzin varsa true döner.
function hizIzni($islem, $limit, $saniye) {
    $dosya = hizDosyasi($islem);
    $f = @fopen($dosya, 'c+');
    if (!$f) { error_log('Hız sınırı dosyası açılamadı: ' . $dosya); return true; }
    flock($f, LOCK_EX);
    $simdi = time();
    $kayitlar = json_decode(stream_get_contents($f), true) ?: [];
    $kayitlar = array_values(array_filter($kayitlar, fn($t) => $t > $simdi - $saniye));
    $izin = count($kayitlar) < $limit;
    if ($izin) { $kayitlar[] = $simdi; }
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, json_encode($kayitlar));
    fclose($f);
    return $izin;
}

function hizTemizle($islem) {
    @unlink(hizDosyasi($islem));
}

function hizDosyasi($islem) {
    return sys_get_temp_dir() . '/su-kasifleri-' . hash('sha256', $islem . '|' . ($_SERVER['REMOTE_ADDR'] ?? '')) . '.json';
}
