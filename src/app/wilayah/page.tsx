import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import Kembali from "@/components/kembali";

type Wilayah = {
  slug: string;
  nama: string;
  induk: string;
  /** Paragraf utama: kondisi lapangan khas wilayah ini. Wajib berbeda satu sama lain. */
  latar: string;
  /** Apa yang biasa memakan waktu di wilayah ini. */
  hambatan: string;
  /** Hal yang harus disiapkan pelanggan sebelum teknisi datang. */
  siapkan: string;
  alamat: string[];
};

export const WILAYAH: Wilayah[] = [
  {
    slug: "cimahi",
    nama: "Cimahi",
    induk: "Kota Cimahi",
    latar:
      "Cimahi padat oleh perumahan dan rusun, terutama di Cimahi Selatan dan Cimahi Tengah. Jalur fiber ke banyak cluster di sini sudah lewat, tetapi titik ODP-nya sering mentok di sisi jalan tertentu. Rumah yang masuk satu gang ke dalam belum tentu ikut tersambung walaupun tetangga di depan sudah pakai XL Home.",
    hambatan:
      "Yang paling sering menahan pemasangan di Cimahi adalah ODP penuh di kompleks rusun dan cluster lama. Kalau titik di depan blok sudah penuh, kita menunggu penambahan kapasitas dari operator, dan itu tidak bisa saya percepat.",
    siapkan:
      "Untuk rusun, siapkan izin tertulis dari pengelola gedung dan info lantai. Teknisi tidak bisa menarik kabel di area bersama tanpa izin itu, walaupun unitnya sendiri sudah siap.",
    alamat: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan"],
  },
  {
    slug: "cileunyi",
    nama: "Cileunyi",
    induk: "Kab. Bandung",
    latar:
      "Cileunyi adalah campuran perumahan baru di sisi Jalan Raya Cileunyi dan rumah kampung yang lebih rapat. Perumahan di sini biasanya cepat karena pengembang sudah berkoordinasi dengan operator saat pembangunan. Rumah di gang sempit butuh survei dulu karena jalur tiang dan izin penarikan kabel belum tentu ada.",
    hambatan:
      "Kendala di Cileunyi bukan ketersediaan fiber, tapi jalur kabel dari tiang ke rumah. Rumah yang posisinya di belakang deretan bangunan lain kadang harus menunggu tiang tambahan, dan itu butuh izin pemilik lahan yang dilewati.",
    siapkan:
      "Kalau rumah ada di dalam gang, sebutkan lebar gang dan apakah ada bangunan yang harus dilewati kabel. Ini menentukan apakah teknisi bisa langsung pasang atau perlu survei dua kali.",
    alamat: ["Cileunyi"],
  },
  {
    slug: "antapani",
    nama: "Antapani",
    induk: "Kota Bandung",
    latar:
      "Antapani termasuk kawasan paling padat di Bandung. Jalur fiber sudah ada di banyak jalan utama, tetapi satu titik ODP dipakai puluhan rumah sekaligus, jadi kapasitasnya cepat habis. Kalau ODP di depan rumahmu penuh, pemasangan bisa tertunda sampai ada penambahan port.",
    hambatan:
      "Antapani adalah wilayah yang paling sering saya temui kasus ODP penuh. Bedanya dengan wilayah lain, di sini satu ODP bisa melayani dua RT, jadi kepadatan port jauh lebih tinggi. Rumah kedua di gang yang sama bisa kena antrean berbeda dari rumah pertama.",
    siapkan:
      "Sebutkan nomor rumah persis, bukan cuma nama gang. Di Antapani banyak gang bernama sama di RT berbeda, dan salah sebut RT membuat saya cek ODP yang keliru.",
    alamat: ["Antapani", "Mandalajati", "Arcamanik"],
  },
  {
    slug: "kabupaten-bandung",
    nama: "Kabupaten Bandung",
    induk: "Kab. Bandung",
    latar:
      "Kabupaten Bandung membentang dari Dayeuhkolot sampai Soreang, dan kondisi jalurnya tidak seragam. Perumahan baru di Rancaekek, Margahayu, dan Bojongsoang umumnya sudah dilalui fiber. Rumah di jalan desa dan area Soreang jarak ke ODP lebih jauh, jadi waktu pasang bisa lebih panjang dari wilayah kota.",
    hambatan:
      "Jarak ke titik ODP adalah faktor utama di Kabupaten Bandung. Di area seperti Soreang dan Baleendah, fiber ada tapi titik sambungnya bisa beberapa ratus meter dari rumah, sehingga teknisi perlu menarik kabel lebih panjang dan kadang menambah tiang.",
    siapkan:
      "Kalau rumah ada di area persawahan atau jalan desa, sebutkan apakah ada tiang listrik di dekat rumah. Tanpa tiang, penarikan kabel butuh izin tambahan dan jadwalnya bisa bergeser.",
    alamat: ["Baleendah", "Bojongsoang", "Dayeuhkolot", "Margahayu", "Soreang", "Rancaekek", "Cileunyi"],
  },
  {
    slug: "bandung-barat",
    nama: "Bandung Barat",
    induk: "Kab. Bandung Barat",
    latar:
      "Bandung Barat punya dua pola yang sangat berbeda. Koridor Padalarang–Ngamprah–Batujajar dekat jalur utama dan fibernya banyak tersedia. Koridor Lembang–Parongpong berbukit, dengan villa dan rumah kebun yang jaraknya jauh dari titik ODP, sehingga ketersediaan harus dicek per alamat.",
    hambatan:
      "Di Lembang dan Parongpong, hambatan utamanya kontur. Jalur kabel yang di kota lurus, di sini harus mengikuti kemiringan tanah dan sering terhalang pohon besar atau pagar tinggi. Villa yang berdiri sendiri di tengah kebun biasanya butuh survei terpisah.",
    siapkan:
      "Untuk rumah di area Lembang dan Parongpong, sebutkan apakah rumah berada di dalam kompleks berpagar atau berdiri sendiri. Ini menentukan apakah kabel bisa masuk lewat jalur yang sudah ada atau perlu tiang baru.",
    alamat: ["Padalarang", "Ngamprah", "Batujajar", "Lembang", "Parongpong"],
  },
  {
    slug: "bandung-timur",
    nama: "Bandung Timur",
    induk: "Kota Bandung",
    latar:
      "Bandung Timur mencakup Cibiru, Ujungberung, Arcamanik, dan Gedebage. Sisi timur ini sedang banyak pembangunan perumahan, terutama di kawasan Gedebage, jadi jalur fiber di area baru relatif lengkap. Masalahnya ada di perkampungan lama Ujungberung dan Cibiru yang jalannya sempit dan tiangnya rapat.",
    hambatan:
      "Perbedaan besar di Bandung Timur adalah antara perumahan baru dan kampung lama. Perumahan baru biasanya sudah siap, sementara rumah di kampung Ujungberung sering butuh cek jalur tiang karena kabel tidak bisa lewat gang di bawah 1,5 meter.",
    siapkan:
      "Sebutkan apakah rumah masuk perumahan dengan pengelola atau rumah kampung. Untuk perumahan, izin dari pengelola biasanya sudah tersedia. Untuk kampung, saya perlu tahu lebar gang dan posisi tiang terdekat.",
    alamat: ["Cibiru", "Ujungberung", "Arcamanik", "Gedebage", "Antapani"],
  },
  {
    slug: "bandung-selatan",
    nama: "Bandung Selatan",
    induk: "Kota Bandung",
    latar:
      "Bandung Selatan meliputi Buahbatu, Lengkong, Regol, dan Kiaracondong. Wilayah ini padat dan banyak kos serta rumah kontrakan, sehingga satu titik ODP dipakai bergantian oleh penghuni yang silih berganti. Pergantian penyewa sering membuat data pelanggan di alamat yang sama tidak bersih.",
    hambatan:
      "Untuk kos dan kontrakan, hambatannya bukan teknis. Pemasangan sering tertunda karena pemilik bangunan belum memberi izin, atau karena di alamat yang sama pernah ada pelanggan lama yang belum resmi berhenti. Sistem bisa menandai alamat itu masih terpakai.",
    siapkan:
      "Kalau menyewa kos atau kontrakan, pastikan pemilik bangunan setuju kabel dipasang dan tanyakan apakah di alamat itu pernah ada langganan XL Home sebelumnya. Ini menghindari penundaan saat registrasi.",
    alamat: ["Buahbatu", "Lengkong", "Regol", "Kiaracondong", "Batununggal"],
  },
  {
    slug: "bandung-utara",
    nama: "Bandung Utara",
    induk: "Kota Bandung",
    latar:
      "Bandung Utara mencakup Coblong, Cidadap, Sukasari, Sukajadi, dan Cicendo. Area ini berisi rumah lama, kos mahasiswa di sekitar kampus, dan rumah di kontur berbukit seperti Dago atas dan Setiabudi. Jalur fiber umumnya sudah lewat di jalan utama, tetapi masuk ke gang dan jalan menanjak butuh penanganan berbeda.",
    hambatan:
      "Kontur dan bangunan lama adalah dua kendala utama di sini. Rumah di jalan menanjak butuh kabel dengan penarikan lebih hati-hati, sementara rumah lama sering belum punya jalur kabel rapi sehingga teknisi perlu membuat jalur baru di dinding.",
    siapkan:
      "Untuk rumah di Dago atas, Setiabudi, atau jalan menanjak lain, sebutkan posisi rumah terhadap jalan (di atas atau di bawah). Untuk kos, siapkan izin pemilik dan jumlah kamar yang akan dibagi jaringan.",
    alamat: ["Coblong", "Cidadap", "Sukasari", "Sukajadi", "Cicendo"],
  },
];

export const metadata: Metadata = {
  title: "Pasang WiFi XL Home di Bandung Raya",
  description:
    "Pasang WiFi XL Home Bandung Raya: cek coverage alamat, daftar paket yang sudah termasuk PPN, dan sales yang bisa dihubungi langsung via WhatsApp.",
  alternates: { canonical: `${site.url}/wilayah` },
};

export default function DaftarWilayah() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <Kembali />
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Wilayah</p>
        <h1 className="mt-3 max-w-[24ch] text-display font-semibold text-balance text-ink-950">
          Pasang WiFi XL Home di Bandung Raya
        </h1>
        <p className="mt-5 max-w-[58ch] text-[15px] leading-relaxed text-ink-600">
          Saya tulis per wilayah karena kondisi jalur fiber tiap daerah beda. Kalau wilayahmu belum
          ada di daftar ini, tetap kirim alamat. Biasanya saya sudah pernah cek titik di sekitarnya.
        </p>

        <ul className="mt-12 divide-y divide-ink-950/10 border-y border-ink-950/10">
          {WILAYAH.map((w) => (
            <li key={w.slug}>
              <Link href={`/wilayah/${w.slug}`} className="group flex items-baseline justify-between gap-4 py-5">
                <div>
                  <p className="text-lg font-semibold text-ink-950 group-hover:underline underline-offset-4">
                    XL Home {w.nama}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-600">
                    {w.induk} · {w.alamat.join(", ")}
                  </p>
                </div>
                <span aria-hidden className="text-ink-400 transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-2xl border border-ink-950/12 p-6 lg:p-8">
          <p className="text-sm leading-relaxed text-ink-600">
            Belum ketemu wilayahmu? Kirim alamat lengkap lewat WhatsApp. Saya cek dulu jalur fiber di
            titik itu sebelum kamu mendaftar, dan saya kabari kalau ternyata belum terjangkau.
          </p>
        </div>
      </div>
    </main>
  );
}
