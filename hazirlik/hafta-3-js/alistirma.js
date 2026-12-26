// Kodunu her sorunun altına yaz, dosyayı kaydet, tarayıcıyı yenile.
// Takılırsan önce dökümandaki ilgili bölüme dön. Çözümler cozumler.js dosyasında.

const urunler = [
  { ad: "Yosun Kadife Kanepe", kategori: "oturma", fiyat: 34900, stok: 8 },
  { ad: "Güneş Berjer", kategori: "oturma", fiyat: 12900, stok: 12 },
  { ad: "Nora Sandalye Siyah", kategori: "yemek", fiyat: 2450, stok: 40 },
  { ad: "Bar Sandalyesi", kategori: "yemek", fiyat: 3150, stok: 15 },
  { ad: "Atölye Yer Lambası", kategori: "aydinlatma", fiyat: 3950, stok: 14 },
  { ad: "Yüksek Ahşap Tabure", kategori: "dekorasyon", fiyat: 2350, stok: 0 },
];

// 1. Mağazanın adını bir değişkende tut. Konsola "Hoş geldin, burası Dalya" yazdır.
// Metni ters tırnak ve ${} ile oluştur.


// 2. indirimliFiyat adında bir fonksiyon yaz. Fiyatı ve yüzdeyi alsın, indirimli fiyatı döndürsün.
// indirimliFiyat(1000, 20) sonucu 800 olmalı.


// 3. stokDurumu adında bir fonksiyon yaz. Bir ürün alsın.
// Stok 0 ise "Tükendi", değilse "Stokta" döndürsün. İlk ve son ürünle dene.


// 4. map ile sadece ürün adlarından oluşan yeni bir dizi yap ve konsola yazdır.


// 5. filter ile fiyatı 3000 TL'den az olan ürünleri bul. Konsola kaç tane olduğunu yazdır.
// Sonuç 2 olmalı.


// 6. listele adında bir fonksiyon yaz. Bir ürün dizisi alsın, her ürünü #liste içine kart olarak bassın.
// Kart için: <div class="col-6 col-md-4"><div class="border rounded p-3">...</div></div>


// 7. #arama kutusuna her harf yazıldığında listeyi süz.
// Adında aranan kelime geçen ürünleri bul, listele fonksiyonuna ver.
// Büyük küçük harf fark etmesin: toLocaleLowerCase("tr")
