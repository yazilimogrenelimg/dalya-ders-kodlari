// localStorage yalnızca metin saklar. Kaydederken JSON'a, okurken tekrar diziye çeviriyoruz.
export function oku(anahtar, varsayilan) {
  try {
    const metin = localStorage.getItem(anahtar);
    return metin ? JSON.parse(metin) : varsayilan;
  } catch {
    return varsayilan;
  }
}

export function yaz(anahtar, deger) {
  localStorage.setItem(anahtar, JSON.stringify(deger));
}
