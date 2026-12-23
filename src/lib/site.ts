// Satu sumber kebenaran untuk harga, area, dan kontak.
// Harga dari poster resmi XL Home/XL SATU area Bandung Raya.

export const site = {
  brand: "XL Home",
  brandAlt: "XL SATU",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aditxlhomebdg.id",
  area: "Bandung Raya",
  wa1: "628976461233", // 0897-6461-233
  wa2: "6281977655046", // 0819-7765-5046
  // Identitas bisnis. Wajib tampil publik supaya lolos review Google Ads (transparansi bisnis).
  pemilik: "Adit",
  email: "adhitya.rajawali13@gmail.com",
  alamat: "Jl. Cijagra No. 5, Bandung",
  // Ponytail: nomor telepon = WhatsApp aktif; ganti ke nomor kantor kalau nanti ada.
  telepon: "0897-6461-233",
  teleponHref: "+628976461233",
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
  /** Harga promo sebelum PPN 11%, seperti tertulis di website XL. Dipakai untuk transparansi. */
  hargaSebelumPpn?: number;
  unggulan?: boolean;
  untuk: string;
  perangkat: string;
};

/** Perumahan / cluster pakai SPARK. Harga sudah termasuk PPN. */
export const spark: Paket[] = [
  // Ponytail: hanya paket dan harga resmi yang sudah diverifikasi ditampilkan; tambah lagi saat materi resmi tersedia.
  { id: "spark-250", nama: "Spark 250", mbps: 250, harga: 254_190, hargaSebelumPpn: 229_000, lama: "/bulan", instalasi: "Pasang gratis", unggulan: true, untuk: "Streaming 4K dua TV, kerja dari rumah", perangkat: "Hingga 10 perangkat" },
  { id: "spark-300", nama: "Spark 300", mbps: 300, harga: 265_290, hargaSebelumPpn: 239_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Keluarga besar, banyak layar berjalan bersamaan", perangkat: "Hingga 12 perangkat" },
  { id: "spark-400", nama: "Spark 400", mbps: 400, harga: 331_890, hargaSebelumPpn: 299_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Gaming, upload konten, CCTV online", perangkat: "Hingga 14 perangkat" },
  { id: "spark-500", nama: "Spark 500", mbps: 500, harga: 442_890, hargaSebelumPpn: 399_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Rumah dengan banyak perangkat dan streaming bersamaan", perangkat: "Hingga 16 perangkat" },
  { id: "spark-1000", nama: "Spark 1000", mbps: 1000, harga: 997_890, hargaSebelumPpn: 899_000, lama: "/bulan", instalasi: "Pasang gratis", untuk: "Gigabit penuh, home office, kreator video", perangkat: "20+ perangkat" },
];

/** Area bebas, di luar cluster. Biaya pasang mengikuti hasil survei. */
export const bebas: Paket[] = [
  { id: "bebas-100", nama: "Area bebas 100", mbps: 100, harga: 243_090, lama: "/bulan", instalasi: "Pasang sesuai survei", untuk: "Rumah non-cluster, gang, kampung kota", perangkat: "Hingga 8 perangkat" },
  { id: "bebas-3in1-50", nama: "3+1 bulan 50 Mbps", mbps: 50, harga: 721_500, hargaSebelumPpn: 650_000, lama: "/4 bulan", instalasi: "Termasuk PPN 11%", unggulan: true, untuk: "Bayar di muka, tanpa tagihan tiap bulan", perangkat: "Hingga 6 perangkat" },
  { id: "bebas-3in1-100", nama: "3+1 bulan 100 Mbps", mbps: 100, harga: 876_900, hargaSebelumPpn: 790_000, lama: "/4 bulan", instalasi: "Termasuk PPN 11%", untuk: "Bayar di muka, kecepatan dua kali lipat", perangkat: "Hingga 8 perangkat" },
];

export const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");

/** Wilayah yang paling sering dipasang. Bukan janji coverage. Tetap dicek per alamat. */
export const coverage: { wilayah: string; kecamatan: string[] }[] = [
  { wilayah: "Kota Bandung", kecamatan: ["Antapani", "Arcamanik", "Buahbatu", "Cibiru", "Gedebage", "Kiaracondong", "Lengkong", "Mandalajati", "Rancasari", "Regol", "Sukajadi", "Sukasari", "Coblong", "Cidadap", "Cicendo", "Ujungberung"] },
  { wilayah: "Kab. Bandung", kecamatan: ["Baleendah", "Bojongsoang", "Cileunyi", "Dayeuhkolot", "Katapang", "Margaasih", "Margahayu", "Rancaekek", "Soreang"] },
  { wilayah: "Cimahi", kecamatan: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan"] },
  { wilayah: "Bandung Barat", kecamatan: ["Batujajar", "Lembang", "Ngamprah", "Padalarang", "Parongpong"] },
];

/** Tabel banding. Semua harga setelah PPN. Tanggal cek: 11 Des 2026. */
// Ponytail: angka operator lain bisa berubah; perbarui tanggal setiap kali dicek ulang.
export const banding = [
  { nama: "XL Home", kecepatan: "250 Mbps", harga: 254_190, ppn: true, pasang: "Gratis", fup: "Tanpa FUP" },
  { nama: "XL Home", kecepatan: "100 Mbps", harga: 243_090, ppn: true, pasang: "Gratis", fup: "Tanpa FUP" },
  { nama: "Indosat HiFi", kecepatan: "100 Mbps", harga: 220_890, ppn: true, pasang: "Gratis + router", fup: "Tanpa FUP" },
  { nama: "Indosat HiFi", kecepatan: "300 Mbps", harga: 331_890, ppn: true, pasang: "Gratis + router", fup: "Tanpa FUP" },
  { nama: "Biznet Home", kecepatan: "100 Mbps", harga: 277_500, ppn: true, pasang: "Musim Rp 250.000", fup: "Ada FUP" },
  { nama: "IndiHome", kecepatan: "50 Mbps", harga: 255_300, ppn: true, pasang: "Sesuai promo", fup: "Ada FUP" },
];

export const bandingCatatan = {
  tanggal: "11 Desember 2026",
  sumber: "Halaman harga resmi masing-masing operator dan halaman promo kota Bandung.",
  catatan:
    "MyRepublic tidak ditampilkan karena harga per paket hanya muncul setelah cek lokasi, jadi tidak bisa dibandingkan adil dari halaman publik.",
};

export const faq: { t: string; j: string }[] = [
  {
    t: "Berapa biaya pasang WiFi XL Home di Bandung?",
    j: "Gratis Rp 0 untuk paket SPARK 250 Mbps ke atas di area perumahan dan cluster. Di area bebas, biaya pasang mengikuti hasil survei dan kami sebutkan angkanya sebelum kamu setuju.",
  },
  {
    t: "Berapa total yang saya bayar bulan pertama?",
    j: "Hanya harga paket. Contoh SPARK 250: Rp 254.190 dan itu sudah termasuk PPN 11%. Tidak ada biaya aktivasi, tidak ada sewa modem terpisah. Perangkat ONT dipinjamkan dan dikembalikan kalau berhenti.",
  },
  {
    t: "Instalasi 24 jam itu benar?",
    j: "Setelah coverage lolos dan data registrasi lengkap, teknisi dijadwalkan. XL Home menargetkan maksimal 24 jam, tapi tanggalnya tetap tergantung kapasitas teknisi di alamatmu. Kalau jalur fiber belum sampai depan rumah, saya kabari perkiraan waktunya sebelum kamu mendaftar.",
  },
  {
    t: "Ada FUP-nya?",
    j: "Paket fiber SPARK dan area bebas tidak memakai FUP. 100 Mbps di tanggal 1 tetap 100 Mbps di tanggal 30. Layanan wireless FWA punya batas wajar sendiri; kalau pemakaianmu berat, ambil yang fiber.",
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
  {
    t: "Kenapa harga di situs ini beda dengan website XL Home?",
    j: "Website XL Home menampilkan harga sebelum PPN. Contoh Spark 250 tertulis Rp 229.000, lalu ditambah PPN 11% menjadi Rp 254.190. Situs ini menampilkan angka setelah PPN supaya kamu tahu tagihan akhirnya bukan angka yang lebih kecil di layar.",
  },
  {
    t: "Saya dicek fiber belum tersedia. Bisa pakai FWA?",
    j: "Bisa, tapi bukan otomatis. FWA 5G memakai perangkat dan jaringan yang berbeda dari fiber, dan tidak semua alamat yang lolos fiber juga lolos FWA. Kalau alamatmu belum terjangkau fiber, kami cek dulu ketersediaan FWA di titik itu. Kecepatan dan harga FWA mengikuti paket yang benar-benar tersedia, bukan paket fiber.",
  },
  {
    t: "Saya pelanggan First Media, apa yang harus saya cek sebelum pindah?",
    j: "Tanyakan dulu ke sistem XL apakah alamatmu masih berada dalam masa tunggu setelah layanan lama berhenti. Pada sebagian kasus, berhenti lalu daftar ulang di alamat yang sama bisa tertunda karena data pelanggan lama belum bersih. Jangan putus langganan lama sebelum hasil pengecekan keluar.",
  },
];
