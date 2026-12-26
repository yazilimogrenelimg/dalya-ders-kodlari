// Ürünleri JSON dosyasından getirir.
export async function urunleriGetir() {
  const cevap = await fetch("data/urunler.json");
  if (!cevap.ok) {
    throw new Error("Ürünler yüklenemedi");
  }
  return cevap.json();
}
