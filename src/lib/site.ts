// Satu sumber kebenaran untuk harga, area, dan kontak.
// Harga dari poster resmi XL Home/XL SATU area Bandung Raya.

export const site = {
  brand: "XL Home",
  brandAlt: "XL SATU",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://xlhomebandung.id",
  area: "Bandung Raya",
  wa1: "628976461233", // 0897-6461-233
  wa2: "6281977655046", // 0819-7765-5046
};

export const wa = (n: string, text = "") =>
  `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Paket = {
  id: string;
  nama: string;
  mbps: number;
  harga: number;
  lama: string;
  instalasi: string;
  unggulan?: boolean;
  untuk: string;
  perangkat: string;
};

/** Perumahan / cluster — SPARK. Harga sudah termasuk PPN. */
export const spark: Paket[] = [
  { id: "spark-starter", nama: "Spark Starter", mbps: 20, harga: 205_000, lama: "/bulan", instalasi: "+ pasang Rp 100.000", untuk: "Kos atau kamar sewa, 2–3 perangkat", perangkat: "2–3 perangkat" },
  { id: "spark-250", nama: "Spark 250", mbps: 250, harga: 254_190, lama: "/bulan", instalasi: "Pasang gratis", unggulan: true, untuk: "Streaming 4K dua TV, kerja dari rumah", perangkat: "Hingga 10 perangkat" },
  { id: "spark-300", nama: "Spark 300", mbps: 300, harga: 262_290, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Keluarga besar, banyak layar berjalan bersamaan", perangkat: "Hingga 12 perangkat" },
  { id: "spark-400", nama: "Spark 400", mbps: 400, harga: 333_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Gaming, upload konten, CCTV online", perangkat: "Hingga 14 perangkat" },
  { id: "spark-600", nama: "Spark 600", mbps: 600, harga: 555_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Rumah tiga lantai, banyak perangkat pintar", perangkat: "Hingga 20 perangkat" },
  { id: "spark-1000", nama: "Spark 1000", mbps: 1000, harga: 999_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Gigabit penuh, home office, kreator video", perangkat: "20+ perangkat" },
];

/** Area bebas — di luar cluster. Biaya pasang mengikuti hasil survei. */
export const bebas: Paket[] = [
  { id: "bebas-100", nama: "Area bebas 100", mbps: 100, harga: 243_090, lama: "/bulan", instalasi: "Pasang sesuai survei", untuk: "Rumah non-cluster, gang, kampung kota", perangkat: "Hingga 8 perangkat" },
  { id: "bebas-3in1-50", nama: "3+1 bulan — 50 Mbps", mbps: 50, harga: 721_000, lama: "/4 bulan", instalasi: "Termasuk PPN 11%", unggulan: true, untuk: "Bayar di muka, tanpa tagihan tiap bulan", perangkat: "Hingga 6 perangkat" },
  { id: "bebas-3in1-100", nama: "3+1 bulan — 100 Mbps", mbps: 100, harga: 876_900, lama: "/4 bulan", instalasi: "Termasuk PPN 11%", untuk: "Bayar di muka, kecepatan dua kali lipat", perangkat: "Hingga 8 perangkat" },
];

export const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");

/** Wilayah yang paling sering dipasang. Bukan janji coverage — tetap dicek per alamat. */
export const coverage: { wilayah: string; kecamatan: string[] }[] = [
  { wilayah: "Kota Bandung", kecamatan: ["Antapani", "Arcamanik", "Buahbatu", "Cibiru", "Gedebage", "Kiaracondong", "Lengkong", "Mandalajati", "Rancasari", "Regol", "Sukajadi", "Sukasari", "Coblong", "Cidadap", "Cicendo", "Ujungberung"] },
  { wilayah: "Kab. Bandung", kecamatan: ["Baleendah", "Bojongsoang", "Cileunyi", "Dayeuhkolot", "Katapang", "Margaasih", "Margahayu", "Rancaekek", "Soreang"] },
  { wilayah: "Cimahi", kecamatan: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan"] },
  { wilayah: "Bandung Barat", kecamatan: ["Batujajar", "Lembang", "Ngamprah", "Padalarang", "Parongpong"] },
  { wilayah: "Sumedang", kecamatan: ["Cimanggung", "Jatinangor", "Tanjungsari"] },
];

/** Tabel banding. Angka dari situs resmi masing-masing operator, harga belum termasuk PPN. */
export const banding = [
  { nama: "XL Home", kecepatan: "250 Mbps", harga: 229_000, ppn: true, pasang: "Gratis", fup: "Tanpa FUP" },
  { nama: "IndiHome", kecepatan: "50 Mbps", harga: 230_000, ppn: false, pasang: "Rp 150.000", fup: "Ada FUP" },
  { nama: "MyRepublic", kecepatan: "100 Mbps", harga: 233_100, ppn: true, pasang: "Gratis", fup: "Tanpa FUP" },
  { nama: "Biznet Home", kecepatan: "50 Mbps", harga: 250_000, ppn: false, pasang: "Rp 250.000", fup: "FUP besar" },
];

export const faq: { t: string; j: string }[] = [
  {
    t: "Berapa biaya pasang WiFi XL Home di Bandung?",
    j: "Rp 0 untuk semua paket SPARK area perumahan dan cluster. Paket Starter 20 Mbps satu-satunya yang menambah Rp 100.000. Di area bebas, biaya pasang menyesuaikan hasil survei dan kami kabari angkanya sebelum kamu setuju.",
  },
  {
    t: "Berapa total yang saya bayar bulan pertama?",
    j: "Hanya harga paket. Contoh SPARK 250: Rp 254.190 dan itu sudah termasuk PPN 11%. Tidak ada biaya aktivasi, tidak ada sewa modem terpisah. Perangkat ONT dipinjamkan dan dikembalikan kalau berhenti.",
  },
  {
    t: "Instalasi 24 jam itu benar?",
    j: "Setelah coverage lolos dan data lengkap, teknisi dijadwalkan maksimal 24 jam. Kamu pilih slot pagi 09.00–12.00 atau sore 13.00–17.00. Kalau jalur fiber belum sampai depan rumah, kami kabari perkiraan waktunya sebelum kamu daftar.",
  },
  {
    t: "Ada FUP-nya?",
    j: "Paket fiber SPARK dan area bebas tidak memakai FUP. 100 Mbps di tanggal 1 tetap 100 Mbps di tanggal 30. Layanan wireless FWA punya batas wajar sendiri — kalau pemakaianmu berat, ambil yang fiber.",
  },
  {
    t: "Kontraknya berapa lama, ada penalti?",
    j: "Minimal 12 bulan. Kalau berhenti lebih awal, penalti Rp 1.000.000 sesuai ketentuan XL Home. Kami sebut ini di depan karena kamu berhak tahu sebelum tanda tangan, bukan setelah.",
  },
  {
    t: "XL Home dan XL SATU beda?",
    j: "Merek yang sama. XL SATU berganti nama jadi XL HOME setelah bergabung dengan First Media. Pelanggan lama tidak perlu daftar ulang atau ganti perangkat.",
  },
  {
    t: "Saya pelanggan First Media, harus pindah?",
    j: "Tidak wajib, jaringan lama tetap jalan. Kalau area kamu sudah di-upgrade ke fiber, pindah paket memberi upload simetris dan tanpa FUP. Satu catatan penting: berhenti First Media lalu daftar ulang di alamat yang sama bisa kena jeda dari sistem. Tanyakan dulu ke kami sebelum memutus langganan lama.",
  },
  {
    t: "Bedanya area bebas dan perumahan?",
    j: "Perumahan dan cluster pakai paket SPARK: pasang gratis, harga termasuk PPN, ada speed boost 12 bulan. Area bebas di luar cluster pakai skema sendiri dengan biaya pasang menyesuaikan survei.",
  },
  {
    t: "Apartemen atau kos bisa dipasang?",
    j: "Bisa, tapi perlu izin pengelola gedung dan jalur fiber yang tersedia di lantai kamu. Prosesnya 3–5 hari kerja karena menunggu izin, bukan karena teknis.",
  },
  {
    t: "Bisa untuk CCTV dan smart home?",
    j: "Bisa. Upload simetris membuat kamera online dan backup tidak tersendat. Untuk lima kamera plus perangkat pintar, paket 250 Mbps ke atas lebih aman.",
  },
];
