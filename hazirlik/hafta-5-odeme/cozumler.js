// Çözümleri denemek için index.html içindeki alistirma.js yazısını cozumler.js yap.

// 1. alıştırma
function telefonGecerli(deger) {
  const temiz = deger.replace(/\s/g, "");
  return /^05\d{9}$/.test(temiz);
}
console.log(telefonGecerli("0532 111 22 33"));
console.log(telefonGecerli("532 111 22 33"));

// 2. alıştırma
function kargoUcreti(tutar) {
  return tutar >= 5000 ? 0 : 149;
}
console.log(kargoUcreti(4999));
console.log(kargoUcreti(5000));

// 3. alıştırma
function kartBicimle(deger) {
  const rakamlar = deger.replace(/\D/g, "").slice(0, 16);
  return rakamlar.replace(/(\d{4})(?=\d)/g, "$1 ");
}
console.log(kartBicimle("4111-1111a1111"));

// 4. alıştırma
const kartNo = document.querySelector("#kartNo");
kartNo.addEventListener("input", () => {
  kartNo.value = kartBicimle(kartNo.value);
});

// 5. alıştırma
const form = document.querySelector("#form");
const telefon = document.querySelector("#telefon");
let adim = 0;

function adimiGoster() {
  form.querySelectorAll("[data-adim]").forEach((bolum) => {
    bolum.classList.toggle("d-none", Number(bolum.dataset.adim) !== adim);
  });
  document.querySelector("#ileri").classList.toggle("d-none", adim === 2);
}

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  if (adim === 0) {
    const gecerli = telefonGecerli(telefon.value);
    telefon.classList.toggle("is-invalid", !gecerli);
    if (!gecerli) return;
  }
  if (adim === 2) return;
  adim += 1;
  adimiGoster();
});

adimiGoster();
