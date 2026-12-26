// Kart numarası, tarih ve CVV alanlarını biçimlendirir; karttaki önizlemeyi günceller.
const sec = (id) => document.getElementById(id);
const sadeceRakam = (metin) => metin.replace(/\D/g, "");

export function kartOnizlemesiniBaslat() {
  const alanlar = { ad: sec("kartAd"), no: sec("kartNo"), tarih: sec("kartTarih"), cvv: sec("kartCvv") };

  alanlar.no.addEventListener("input", () => {
    alanlar.no.value = sadeceRakam(alanlar.no.value).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  });
  alanlar.tarih.addEventListener("input", () => {
    const rakamlar = sadeceRakam(alanlar.tarih.value).slice(0, 4);
    alanlar.tarih.value = rakamlar.length > 2 ? `${rakamlar.slice(0, 2)}/${rakamlar.slice(2)}` : rakamlar;
  });
  alanlar.cvv.addEventListener("input", () => {
    alanlar.cvv.value = sadeceRakam(alanlar.cvv.value).slice(0, 3);
  });

  Object.values(alanlar).forEach((alan) => alan.addEventListener("input", () => onizlemeyiYaz(alanlar)));
  alanlar.cvv.addEventListener("focus", () => sec("kartOnizleme").classList.add("arka"));
  alanlar.cvv.addEventListener("blur", () => sec("kartOnizleme").classList.remove("arka"));
  onizlemeyiYaz(alanlar);
}

function onizlemeyiYaz(alanlar) {
  const rakamlar = sadeceRakam(alanlar.no.value).padEnd(16, "•");
  sec("onizlemeNo").textContent = rakamlar.match(/.{4}/g).join(" ");
  sec("onizlemeAd").textContent = alanlar.ad.value.toLocaleUpperCase("tr") || "AD SOYAD";
  sec("onizlemeTarih").textContent = alanlar.tarih.value || "AA/YY";
  sec("onizlemeCvv").textContent = alanlar.cvv.value || "•••";
  sec("onizlemeMarka").textContent = kartMarkasi(rakamlar);
}

// Kartın markası ilk rakamlarından anlaşılır.
function kartMarkasi(rakamlar) {
  if (rakamlar.startsWith("9792")) return "Troy";
  if (rakamlar.startsWith("4")) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(rakamlar)) return "Mastercard";
  return "";
}
