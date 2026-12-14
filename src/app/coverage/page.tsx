import type { Metadata } from "next";
import Link from "next/link";
import { coverage, site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

export const metadata: Metadata = {
  title: "Area Layanan WiFi XL Home Bandung Raya",
  description:
    "Wilayah pemasangan fiber XL Home di Bandung Raya: Kota Bandung, Kab. Bandung, Cimahi, dan Bandung Barat. Cek apakah jalur fiber lewat alamatmu.",
  alternates: { canonical: `${site.url}/coverage` },
};

/** Kenapa kecamatan tidak cukup. Dijawab di halaman ini supaya pembaca tidak harus bertanya. */
const ALASAN = [
  {
    t: "Jalur fiber mengikuti jalan, bukan batas kecamatan",
    j: "Satu sisi jalan bisa terpasang, sisi seberang menunggu ODP baru. Yang menentukan bukan nama kelurahan, tapi jarak rumah ke titik ODP terdekat.",
  },
  {
    t: "Cluster punya perjanjian sendiri",
    j: "Sejumlah perumahan mengikat satu operator lewat pengelola. Kalau cluster kamu begitu, kami bilang terus terang, bukan menjanjikan tanggal pasang.",
  },
  {
    t: "Cek gratis, hasilnya biasanya hari yang sama",
    j: "Kirim alamat lengkap plus patokan (misalnya \"seberang masjid Al-Ikhlas\"). Biasanya kami balas bisa atau belum bisa di hari yang sama.",
  },
];

/** Wilayah yang sudah punya halaman sendiri. Sisanya masih daftar kecamatan biasa. */
const HALAMAN_WILAYAH = [
  { slug: "cimahi", nama: "Cimahi" },
  { slug: "cileunyi", nama: "Cileunyi" },
  { slug: "antapani", nama: "Antapani" },
];

const BUNDEL = {
  "Kota Bandung": {
    t: "WiFi XL Home Kota Bandung",
    j: "Kota Bandung punya jalur fiber paling padat, tapi juga paling ketat soal izin penarikan kabel di jalan sempit dan kompleks. Di area seperti Antapani dan Arcamanik, titik ODP sering penuh karena satu titik dipakai banyak rumah.",
  },
  "Kab. Bandung": {
    t: "WiFi XL Home Kabupaten Bandung",
    j: "Perumahan baru di Cileunyi, Bojongsoang, dan Margahayu biasanya lebih cepat dipasang karena pengelolanya sudah koordinasi. Rumah di gang kampung butuh survei karena jalur tiang dan izin kabel tidak seragam.",
  },
  Cimahi: {
    t: "WiFi XL Home Cimahi",
    j: "Cimahi Selatan dan Cimahi Tengah paling sering ditangani. Sejumlah cluster sudah terpasang, sementara rumah satu gang ke dalam belum tentu ikut tersambung walau tetangga di depan sudah memakai.",
  },
  "Bandung Barat": {
    t: "WiFi XL Home Bandung Barat",
    j: "Padalarang, Ngamprah, dan Lembang paling banyak permintaan. Jarak antar-ODP di sini lebih jauh dibanding kota, jadi biaya penambahan kabel bisa muncul kalau rumahmu jauh dari titik terdekat. Angkanya saya sebutkan sebelum kamu setuju.",
  },
} as const;

export default function Coverage() {
  return (
    <>
      <main>
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Kembali />
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Area</p>
          <h1 className="mt-3 text-display font-semibold text-balance text-ink-950">
            Jangkauan WiFi XL Home di Bandung Raya per Kecamatan
          </h1>
          <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-ink-600">
            Daftar ini wilayah yang paling sering kami pasang. Masuk kecamatan belum berarti jalur
            fiber lewat depan rumah. Tetap dicek per alamat, gratis.
          </p>

          <ul className="mt-12 grid gap-6 border-t border-ink-950/10 pt-8 sm:grid-cols-3">
            {ALASAN.map((a) => (
              <li key={a.t}>
                <h2 className="text-sm font-semibold text-ink-950">{a.t}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{a.j}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 space-y-12">
            {coverage.map((c) => {
              const b = BUNDEL[c.wilayah as keyof typeof BUNDEL];
              return (
                <section key={c.wilayah} className="border-t border-ink-950/15 pt-6" data-reveal>
                  <h2 className="text-lg font-semibold text-ink-950">{b?.t ?? `WiFi XL Home ${c.wilayah}`}</h2>
                  {b && (
                    <p className="mt-2 max-w-[64ch] text-[14px] leading-relaxed text-ink-600">{b.j}</p>
                  )}
                  <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-[13px] leading-relaxed text-ink-600 sm:grid-cols-3 lg:grid-cols-4">
                    {c.kecamatan.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <section className="mt-14 rounded-2xl border border-ink-950/12 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-ink-950">Halaman wilayah yang lebih detail</h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-600">
              Untuk wilayah yang paling sering ditanyakan, saya tulis kondisi jalurnya masing-masing.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {HALAMAN_WILAYAH.map((w) => (
                <li key={w.slug}>
                  <Link
                    href={`/wilayah/${w.slug}`}
                    className="inline-flex rounded-full border border-ink-950/15 px-4 py-2 text-sm text-ink-800 transition-colors hover:border-ink-950/40 hover:text-ink-950"
                  >
                    XL Home {w.nama}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10 rounded-2xl border border-ink-950/12 p-6 lg:p-8">
            <h2 className="text-lg font-semibold text-ink-950">Alamatmu belum ada di daftar?</h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-ink-600">
              Kirim alamat lengkap atau patokan lokasi. Kami cek jalur fiber terdekat dan kabari
              apakah bisa dipasang sekarang atau perlu menunggu.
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
    </>
  );
}
