// Deteksi & validasi nomor HP Indonesia di teks chat. Dipakai bot dan widget.
// ponytail: validasi bentuk + daftar pola nomor fiktif, bukan lookup operator (butuh hubungi API karier). Naikkan kalau lead sampah tembus.

export const POLA_HP = /(?<!\d)(?:\+?62|0)8[1-9][0-9]{6,11}(?!\d)/;
/** Normalisasi ke 628xxx. Null kalau bukan nomor HP Indonesia yang masuk akal. */
export function normalHp(teks: string): string | null {
  const cocok = teks.match(new RegExp(POLA_HP.source, "g"));
  if (!cocok?.length) return null;
  const n = cocok[0].replace(/\D/g, "").replace(/^0/, "62");
  if (!/^628[1-9][0-9]{6,11}$/.test(n)) return null;
  const digit = n.slice(2); // 8...
  const badan = digit.slice(1); // setelah 8
  // Nomor gadungan: digit nol beruntun (nomor isian), urutan naik/turun, polanya berulang.
  if (/0{4,}/.test(digit)) return null;
  if (/1234567|2345678|3456789|9876543|8765432/.test(digit)) return null;
  if (/^(\d)\1+$/.test(badan) || /^(.{1,4})\1+$/.test(badan)) return null;
  return n;
}
