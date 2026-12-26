// Çözümleri denemek için index.html içindeki alistirma.js yazısını cozumler.js yap.

const urunler = [
  { id: 1, ad: "Güneş Berjer", fiyat: 12900 },
  { id: 2, ad: "Bar Sandalyesi", fiyat: 3150 },
  { id: 3, ad: "Bakır Sarkıt", fiyat: 4750 },
];

const ornekSepet = [
  { ad: "Güneş Berjer", fiyat: 12900, adet: 1 },
  { ad: "Bar Sandalyesi", fiyat: 3150, adet: 4 },
];

// 1. alıştırma
const bulunan = urunler.find((urun) => urun.id === 2);
console.log(bulunan.ad);

// 2. alıştırma
const toplam = ornekSepet.reduce((ara, satir) => ara + satir.fiyat * satir.adet, 0);
console.log(toplam);

// 3. alıştırma
const parametreler = new URLSearchParams("?id=3&renk=mavi");
const id = Number(parametreler.get("id"));
console.log(id);

// 4. alıştırma
localStorage.setItem("deneme-sepet", JSON.stringify(ornekSepet));
const okunan = JSON.parse(localStorage.getItem("deneme-sepet"));
console.log(okunan.length);

// 5. alıştırma (6. alıştırma çalışırken kapalı)
/*
document.querySelector("#butonlar").addEventListener("click", (olay) => {
  const buton = olay.target.closest("[data-id]");
  if (!buton) return;
  const urun = urunler.find((urun) => urun.id === Number(buton.dataset.id));
  document.querySelector("#sonuc").textContent = urun.ad;
});
*/

// 6. alıştırma
const sonuc = document.querySelector("#sonuc");
let toplamTutar = Number(localStorage.getItem("deneme-toplam")) || 0;

function toplamiGoster() {
  sonuc.textContent = toplamTutar === 0 ? "boş" : `${toplamTutar} TL`;
}

document.querySelector("#butonlar").addEventListener("click", (olay) => {
  const buton = olay.target.closest("[data-id]");
  if (!buton) return;
  const urun = urunler.find((urun) => urun.id === Number(buton.dataset.id));
  toplamTutar += urun.fiyat;
  localStorage.setItem("deneme-toplam", toplamTutar);
  toplamiGoster();
});

toplamiGoster();
