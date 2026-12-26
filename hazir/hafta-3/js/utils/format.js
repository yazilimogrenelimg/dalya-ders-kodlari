// 34900 sayısını "34.900 TL" yazısına çevirir.
export function paraYaz(tutar) {
  return `${Math.round(tutar).toLocaleString("tr-TR")} TL`;
}
