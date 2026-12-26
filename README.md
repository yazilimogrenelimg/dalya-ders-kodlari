# Dalya: canlı derste yazılan kodlar

Bu depoda 5 haftalık e-ticaret eğitiminde **eğitmenle birlikte derste yazdığımız** Dalya mobilya mağazasının kodu var. Her cuma dersten sonra o haftanın klasörü eklenir.

## Depoda ne var?

```
dalya-ders-kodlari/
├── iskelet/    → Projenin 5 haftalık haritası. Dosyalar VS Code'daki gibi, ama içlerinde kod yok:
│                 yalnızca hangi bölümün hangi hafta, derste mi görevde mi yazılacağı yazıyor.
├── hazirlik/   → Dersten önce yapılacak alıştırmalar (örneğin hafta-3-js)
├── hazir/      → O hafta dersten önce projene kopyalayacağın hazır dosyalar (örneğin hafta-3)
├── hafta-1/    → 1. derste yazılan kod
├── hafta-2/    → 2. dersten sonra eklenecek
├── hafta-3/
├── hafta-4/
└── hafta-5/
```

Her hafta klasörü projenin **o haftaya kadarki hâlidir**: önceki haftaların ders kodu da içindedir. Kodda her bölümün başında hangi haftada yazıldığı yazar, örneğin `1. HAFTA · HEADER VE MENÜ`.

## Hafta hafta

| Hafta | Ders | Derste birlikte | Senin görevin | Klasör |
|---|---|---|---|---|
| 1 | 25 Aralık | Klasör yapısı, duyuru çubuğu, header, slider | Avantajlar ve kategori kartları | [hafta-1](hafta-1) |
| 2 | 1 Ocak | Ürün kartı, sık sorulanlar | Footer ve telefon görünümü | Dersten sonra |
| 3 | 8 Ocak | Ürünleri JavaScript ile listeleme, arama | Filtreler ve sıralama | Dersten sonra |
| 4 | 15 Ocak | Ürün detayı ve sepet | Adet, silme, indirim kodu | Dersten sonra |
| 5 | 22 Ocak | Teslimat, kargo, kartla ödeme | Diğer ödeme yöntemleri, siparişlerim, son kontrol | Dersten sonra |

## İskelet nasıl okunur?

`iskelet` klasörünü VS Code'da aç. Her dosyada şu üç başlıktan biri bulunur:

- **DERS:** Bu bölümü derste eğitmenle birlikte yazıyoruz.
- **GÖREV:** Bu bölümü ders sonrasında kendi mağazanda sen yazıyorsun. Kodu hiçbir klasörde yok.
- **HAZIR VERİLİR:** Bu dosya o hafta hazır olarak verilir, sen yazmazsın.

Böylece bir dosyanın ne zaman ve neden projeye girdiğini önceden görürsün. Örneğin `iskelet/index.html` ana sayfanın beş haftada nasıl dolduğunu, `iskelet/css/main.css` her hafta hangi CSS dosyasının eklendiğini gösterir.

## Haftanın görevleri kodda yok

Hafta klasörlerinde görev bölümlerinin yerinde yalnızca bir not var, örneğin `1. HAFTA GÖREVİ · AVANTAJLAR`. Görevleri kendi mağazanda yapıyorsun; anlatımı ve teslimi sitedeki o haftanın **"Eğitimden Sonra"** dersinde.

## Bu kodu nasıl kullanacaksın?

- **Kendi projen için yeni depo açma.** Beş hafta boyunca ilk hafta açtığın depoda çalış. Buradaki klasörleri indirip onların içinde çalışmaya başlama.
- Derste kaçırdığın ya da hata veren bir yer olursa o haftanın klasörüne bak ve kendi kodunla **karşılaştır**.
- **Kopyala-yapıştır yapma.** Satırları okuyarak kendi projende kendin yaz. Her satırın yanında ne işe yaradığını anlatan açıklamalar var.

## Bir haftanın kodunu çalıştırmak için

Bu sayfada yeşil **Code** butonuna bas, **Download ZIP** seç ve ZIP'i aç. İstediğin haftanın klasörünü VS Code'da aç, `index.html` dosyasına sağ tıkla ve **Open with Live Server** seç. Fotoğraflar ve Bootstrap internetten geldiği için internet bağlantısı gerekir.
