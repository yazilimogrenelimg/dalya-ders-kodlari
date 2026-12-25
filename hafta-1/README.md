# 1. hafta: Sitenin girişi

Derste Dalya'nın en üst kısmını yazdık: duyuru çubuğu, telefonda açılıp kapanan menü ve üç fotoğraflı slider. Bu hafta hiç JavaScript yazmadık; menüyü ve slider'ı Bootstrap'in hazır kodu çalıştırıyor.

## Bu hafta değişen dosyalar

| Dosya | Ne eklendi |
|---|---|
| `index.html` | Duyuru çubuğu, header ve menü, slider (3 slayt) |
| `css/sections/header.css` | Duyuru çubuğunun ve header'ın renkleri, logo, menü linkleri |
| `css/sections/hero.css` | Fotoğraf, saydam katman ve yeşil kartın yerleşimi |

Diğer dosyalar (`main.css`, `degiskenler.css`, `genel.css`, `butonlar.css`) başlangıç kodunda hazır geldi; açıklamalar eklendi.

## Klasör yapısı

```
hafta-1/
├── index.html
├── assets/images/favicon.svg
└── css/
    ├── main.css                → bütün CSS dosyalarını toplar
    ├── base/degiskenler.css    → sitenin renkleri
    ├── base/genel.css          → bütün sayfaya uygulanan kurallar
    ├── components/butonlar.css → buton renkleri
    └── sections/
        ├── header.css          → duyuru çubuğu ve header
        ├── hero.css            → slider
        └── anasayfa.css        → BOŞ: haftanın görevi
```

## Haftanın görevi burada yok

`index.html` içindeki `4. AVANTAJLAR` ve `5. KATEGORİLER` notları ile boş `anasayfa.css` dosyası senin görevin. Görevin anlatımı ve teslimi sitedeki **"1. Hafta: Eğitimden Sonra"** dersinde.

## Çalıştır

Klasörü VS Code'da aç, `index.html` dosyasına sağ tıkla ve **Open with Live Server** seç. Fotoğraflar ve Bootstrap internetten geldiği için internet bağlantısı gerekir.
