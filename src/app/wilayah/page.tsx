import type { Metadata } from "next";
import { site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

type Wilayah = {
  slug: string;
  nama: string;
  induk: string;
  latar: string;
  alamat: string[];
};

/** Hanya wilayah yang sudah dipasang lebih dari satu kali. Tambah setelah ada bukti. */
export const WILAYAH: Wilayah[] = [
  {
    slug: "cimahi",
    nama: "Cimahi",
    induk: "Kota Cimahi",
    latar:
      "Cimahi banyak perumahan dan rusun di area Cimahi Selatan dan Cimahi Tengah. Jalur fiber ke sejumlah cluster di sini sudah lewat, tapi titik ODP-nya mentok di sisi jalan tertentu. Rumah yang masuk satu gang ke dalam belum tentu ikut tersambung walau tetangga di depan sudah pakai XL Home.",
    alamat: ["Cimahi Utara", "Cimahi Tengah", "Cimahi Selatan"],
  },
  {
    slug: "cileunyi",
    nama: "Cileunyi",
    induk: "Kab. Bandung",
    latar:
      "Cileunyi punya campuran perumahan baru di sisi Jalan Raya Cileunyi dan rumah kampung yang lebih rapat. Perumahan biasanya lebih cepat karena pengelolanya sudah koordinasi dengan operator. Rumah di gang sempit butuh survei dulu karena jalur tiang dan izin penarikan kabel.",
    alamat: ["Cileunyi"],
  },
  {
    slug: "antapani",
    nama: "Antapani",
    induk: "Kota Bandung",
    latar:
      "Antapani termasuk wilayah paling padat di Bandung. Jalur fiber sudah ada di banyak jalan utama, tapi titik ODP penuh karena satu titik dipakai banyak rumah. Kalau ODP di depan rumahmu penuh, pemasangan bisa menunggu penambahan kapasitas. Ini hal yang saya cek sebelum kamu daftar.",
    alamat: ["Antapani", "Mandalajati", "Arcamanik"],
  },
  {
    slug: "kabupaten-bandung",
    nama: "Kabupaten Bandung",
    induk: "Kab. Bandung",
    latar:
      "Kabupaten Bandung membentang dari Dayeuhkolot sampai Soreang. Perumahan baru di Rancaekek, Margahayu, dan Bojongsoang biasanya sudah dilalui fiber. Rumah di jalan desa dan gang sempit butuh survei karena tiang dan jalur kabel belum tentu ada. Untuk area Selatan seperti Soreang, jarak ke ODP lebih panjang sehingga waktu pasang bisa lebih lama.",
    alamat: ["Baleendah", "Bojongsoang", "Dayeuhkolot", "Margahayu", "Soreang", "Rancaekek", "Cileunyi"],
  },
  {
    slug: "bandung-barat",
    nama: "Bandung Barat",
    induk: "Kab. Bandung Barat",
    latar:
      "Bandung Barat terbagi dua pola: koridor Padalarang–Ngamprah–Batujajar yang dekat jalur utama, dan koridor Lembang–Parongpong yang berbukit. Di koridor utama fiber banyak tersedia. Di Lembang dan Parongpong, villa dan rumah kebun sering jauh dari titik ODP, jadi ketersediaan harus dicek per alamat dan tidak bisa disamakan dengan Bandung kota.",
    alamat: ["Padalarang", "Ngamprah", "Batujajar", "Lembang", "Parongpong"],
  },
  {
    slug: "bandung-timur",
    nama: "Bandung Timur",
    induk: "Kota Bandung",
    latar:
      "Bandung Timur mencakup Cibiru, Ujungberung, Arcamanik, dan Gedebage. Kawasan ini punya banyak perumahan baru di sisi timur dan pembangunan kawasan Gedebage. Fiber relatif tersedia di perumahan, tetapi titik ODP di jalan lama sering penuh. Rumah di perkampungan padat Ujungberung butuh cek jalur tiang sebelum dijadwalkan.",
    alamat: ["Cibiru", "Ujungberung", "Arcamanik", "Gedebage", "Antapani"],
  },
  {
    slug: "bandung-selatan",
    nama: "Bandung Selatan",
    induk: "Kota Bandung",
    latar:
      "Bandung Selatan meliputi Buahbatu, Lengkong, Regol, dan Kiaracondong. Wilayah ini padat dan banyak kos serta rumah kontrakan, sehingga ODP di satu titik dipakai banyak pelanggan. Kalau ODP penuh, pemasangan menunggu penambahan kapasitas. Untuk kos dan kontrakan, perlu izin pemilik bangunan sebelum jadwal teknisi ditetapkan.",
    alamat: ["Buahbatu", "Lengkong", "Regol", "Kiaracondong", "Batununggal"],
  },
  {
    slug: "bandung-utara",
    nama: "Bandung Utara",
    induk: "Kota Bandung",
    latar:
      "Bandung Utara mencakup Coblong, Cidadap, Sukasari, Sukajadi, dan Cicendo. Area ini banyak rumah lama dan kos mahasiswa di sekitar kampus. Jalur fiber umumnya sudah lewat di jalan utama, tetapi rumah di gang dalam atau di kontur berbukit seperti Dago atas dan Setiabudi perlu survei karena jalur kabel bisa terhalang pohon dan kemiringan tanah.",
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
              <a href={`/wilayah/${w.slug}`} className="group flex items-baseline justify-between gap-4 py-5">
                <div>
                  <p className="text-lg font-semibold text-ink-950 group-hover:underline underline-offset-4">
                    XL Home {w.nama}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-600">
                    {w.induk} · {w.alamat.join(", ")}
                  </p>
                </div>
                <span aria-hidden className="text-ink-400 transition-transform group-hover:translate-x-1">→</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 rounded-2xl border border-ink-950/12 p-6 lg:p-8">
          <h2 className="text-lg font-semibold text-ink-950">Wilayahmu tidak ada di daftar?</h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-600">
            Kirim alamat lengkap dan patokan. Saya cek jalur fiber terdekat dan balas bisa atau belum
            bisa.
          </p>
          <a
            href={wa(site.wa1, "Halo, mau cek coverage XL Home. Alamat saya:")}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex rounded-xl bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
          >
            Cek alamat saya
          </a>
        </div>
      </div>
    </main>
  );
}
