# Su Kâşifleri

> Bu proje staj kapsamında geliştirilmiştir. İçindeki tüm veriler örnektir, gerçek kayıt içermez.

Çocuklara suyun yolculuğunu ve su tasarrufunu oyun, hikâye ve etkinliklerle anlatan web sitesi. PHP ve MySQL/MariaDB ile yazıldı.

## Bölümler

- Masal kütüphanesi ve çizgi film köşesi
- Oyunlar, bulmaca, boyama ve resim galerisi
- Bilgi kartları ve su tasarrufu testi
- Rozetler ve çocuk profili
- Ebeveyn ve öğretmen köşesi
- İçerik için yönetim paneli (`admin/`)

## Kurulum (XAMPP)

1. `su-kasifleri-proje` klasörünü `C:\xampp\htdocs` içine kopyalayın.
2. phpMyAdmin'de `su_kasifleri` adında, `utf8mb4_turkish_ci` karşılaştırmalı bir veritabanı oluşturun.
3. `su_kasifleri_kurulum.sql` dosyasını içe aktarın. `guncelleme.sql` yalnızca eski kurulumlar içindir.
4. Siteyi açın: `http://localhost/su-kasifleri-proje/public_html/`

Veritabanı bilgileri varsayılan XAMPP ayarlarıdır. Farklıysa `DB_HOST`, `DB_NAME`, `DB_USER` ve `DB_PASS` ortam değişkenlerini tanımlayın.

## Yönetici hesabı

Kurulum dosyasında yönetici hesabı yoktur. Önce şifrenizin özetini üretin:

```
php -r "echo password_hash('SIFRENIZ', PASSWORD_DEFAULT);"
```

Çıkan değeri phpMyAdmin'de şu sorguya yazıp çalıştırın:

```sql
INSERT INTO admin_kullanicilar (kullanici_adi, sifre_hash) VALUES ('admin', 'URETILEN_OZET');
```

Panel adresi: `http://localhost/su-kasifleri-proje/admin/login.php`
