// Kodunu her sorunun altına yaz, dosyayı kaydet, tarayıcıyı yenile.
// Takılırsan önce dökümandaki ilgili bölüme dön. Çözümler cozumler.js dosyasında.

const urunler = [
  { id: 1, ad: "Güneş Berjer", fiyat: 12900 },
  { id: 2, ad: "Bar Sandalyesi", fiyat: 3150 },
  { id: 3, ad: "Bakır Sarkıt", fiyat: 4750 },
];

const ornekSepet = [
  { ad: "Güneş Berjer", fiyat: 12900, adet: 1 },
  { ad: "Bar Sandalyesi", fiyat: 3150, adet: 4 },
];

// 1. find ile id değeri 2 olan ürünü bul ve adını konsola yazdır.
// Sonuç: Bar Sandalyesi


// 2. reduce ile ornekSepet dizisinin toplam tutarını hesapla. Fiyatı adetle çarpmayı unutma.
// Sonuç: 25500


// 3. "?id=3&renk=mavi" metninden id değerini oku ve sayıya çevir.
// Gerçek sayfada bu metni window.location.search verir. Sonuç: 3


// 4. ornekSepet dizisini "deneme-sepet" adıyla localStorage'a kaydet.
// Sonra geri oku ve kaç satır olduğunu yazdır. Sonuç: 2


// 5. #butonlar kutusuna tek bir click dinleyicisi ekle.
// Basılan butonun data-id değeriyle ürünü bul, adını #sonuc içine yaz.
// 6. soruya geçince bu kodu yorum satırı yap.


// 6. 5. sorudaki dinleyiciyi geliştir. Basılan ürünün fiyatını bir toplama ekle,
// toplamı #sonuc içine yaz ve localStorage'a "deneme-toplam" adıyla kaydet.
// Sayfa yenilenince eski toplam görünmeli.
