// Deteksi & validasi nomor HP Indonesia di teks chat. Dipakai bot dan widget.
// ponytail: validasi bentuk + pola nomor fiktif yang jelas, bukan lookup operator.
// Tiket palsu tetap bisa lolos sesekali; baru pakai jasa verifikasi OTP kalau lead sampah mencuri waktu sales.

export const POLA_HP = /(?<!\d)(?:\+?62|0)8[1-9][0-9]{6,11}(?!\d)/;
/** Normalisasi ke 628xxx. Null kalau bukan nomor HP Indonesia yang masuk akal. */
export function normalHp(teks: string): string | null {
  const cocok = teks.match(new RegExp(POLA_HP.source, "g"));
  if (!cocok?.length) return null;
  const n = cocok[0].replace(/\D/g, "").replace(/^0/, "62");
  if (!/^628[1-9][0-9]{6,9}$/.test(n)) return null;
  // n[2]..: digit setelah prefix 62. Contoh sah 6281234567890 → digit "8", badan "1234567890".
  const digit = n.slice(2, -1); // tanpa digit terakhir, supaya nomor sah berakhiran nol tidak terbaca pola
  // Nomor isian: nol panjang (≥4 nol berurutan, cek utuh di tengah), atau satu blok diulang.
  if (/0{4,}/.test(n.slice(2))) return null;
  if (/^(\d)\1+$/.test(digit) || /^(.{1,4})\1+$/.test(digit)) return null;
  return n;
}
