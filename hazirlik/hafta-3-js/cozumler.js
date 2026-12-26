// Çözümleri denemek için index.html içindeki alistirma.js yazısını cozumler.js yap.

const urunler = [
  { ad: "Yosun Kadife Kanepe", kategori: "oturma", fiyat: 34900, stok: 8 },
  { ad: "Güneş Berjer", kategori: "oturma", fiyat: 12900, stok: 12 },
  { ad: "Nora Sandalye Siyah", kategori: "yemek", fiyat: 2450, stok: 40 },
  { ad: "Bar Sandalyesi", kategori: "yemek", fiyat: 3150, stok: 15 },
  { ad: "Atölye Yer Lambası", kategori: "aydinlatma", fiyat: 3950, stok: 14 },
  { ad: "Yüksek Ahşap Tabure", kategori: "dekorasyon", fiyat: 2350, stok: 0 },
];

// 1. alıştırma
const magazaAdi = "Dalya";
console.log(`Hoş geldin, burası ${magazaAdi}`);

// 2. alıştırma
function indirimliFiyat(fiyat, yuzde) {
  return fiyat - (fiyat * yuzde) / 100;
}
console.log(indirimliFiyat(1000, 20));

// 3. alıştırma
function stokDurumu(urun) {
  if (urun.stok === 0) {
    return "Tükendi";
  }
  return "Stokta";
}
console.log(stokDurumu(urunler[0]));
console.log(stokDurumu(urunler[5]));

// 4. alıştırma
const adlar = urunler.map((urun) => urun.ad);
console.log(adlar);

// 5. alıştırma
const ucuzlar = urunler.filter((urun) => urun.fiyat < 3000);
console.log(ucuzlar.length);

// 6. alıştırma
const liste = document.querySelector("#liste");

function listele(dizi) {
  liste.innerHTML = dizi
    .map(
      (urun) => `
        <div class="col-6 col-md-4">
          <div class="border rounded p-3">
            <strong>${urun.ad}</strong><br>${urun.fiyat} TL
          </div>
        </div>`
    )
    .join("");
}
listele(urunler);

// 7. alıştırma
const arama = document.querySelector("#arama");

arama.addEventListener("input", () => {
  const aranan = arama.value.toLocaleLowerCase("tr");
  const bulunanlar = urunler.filter((urun) => urun.ad.toLocaleLowerCase("tr").includes(aranan));
  listele(bulunanlar);
});
