export const adSoyadGecerli = (deger) => deger.trim().split(/\s+/).length >= 2;
export const epostaGecerli = (deger) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deger.trim());
export const telefonGecerli = (deger) => /^05\d{9}$/.test(deger.replace(/\s/g, ""));
export const cvvGecerli = (deger) => /^\d{3}$/.test(deger);
export const enAz = (uzunluk) => (deger) => deger.trim().length >= uzunluk;

// Luhn algoritması: Kart numarasındaki yazım hatalarını yakalar.
// Sağdan başlayarak her ikinci rakam ikiyle çarpılır, toplam 10'a bölünmelidir.
export function kartNoGecerli(deger) {
  const rakamlar = deger.replace(/\s/g, "");
  if (!/^\d{16}$/.test(rakamlar)) return false;

  let toplam = 0;
  [...rakamlar].reverse().forEach((karakter, sira) => {
    let rakam = Number(karakter);
    if (sira % 2 === 1) {
      rakam *= 2;
      if (rakam > 9) rakam -= 9;
    }
    toplam += rakam;
  });
  return toplam % 10 === 0;
}

// Kart, üzerinde yazan ayın son gününe kadar geçerlidir.
export function kartTarihiGecerli(deger) {
  const eslesme = deger.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!eslesme) return false;
  const sonrakiAyinBasi = new Date(2000 + Number(eslesme[2]), Number(eslesme[1]), 1);
  return sonrakiAyinBasi > new Date();
}

// Alanı kurala göre kontrol eder, Bootstrap'in kırmızı veya yeşil görünümünü ekler.
export function alaniKontrolEt(alan, kural) {
  const gecerli = kural(alan.type === "checkbox" ? alan.checked : alan.value);
  alan.classList.toggle("is-invalid", !gecerli);
  alan.classList.toggle("is-valid", gecerli);
  return gecerli;
}

// kurallar: { inputId: kuralFonksiyonu }. İlk hatalı alana odaklanır.
export function formuKontrolEt(kurallar) {
  const hatalilar = Object.entries(kurallar)
    .map(([id, kural]) => ({ alan: document.getElementById(id), kural }))
    .filter(({ alan, kural }) => !alaniKontrolEt(alan, kural));
  hatalilar[0]?.alan.focus();
  return hatalilar.length === 0;
}
