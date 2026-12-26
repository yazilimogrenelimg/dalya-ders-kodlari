// Ürün fotoğrafının adresini istenen boyutta üretir.
// "photo-" ile başlayanlar Unsplash'ten, diğerleri assets/images klasöründen gelir.
export function gorselAdresi(urun, boyut, yakinlik = 1) {
  if (!urun.gorsel.startsWith("photo-")) {
    return `assets/images/${urun.gorsel}`;
  }

  let adres = `https://images.unsplash.com/${urun.gorsel}?w=${boyut}&h=${boyut}&fit=crop`;
  const [x, y, zoom] = urun.odak ?? [0.5, 0.6, 1];
  const sonZoom = zoom * yakinlik;
  if (sonZoom > 1) {
    adres += `&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${sonZoom}`;
  }
  return adres;
}
