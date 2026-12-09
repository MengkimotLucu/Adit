import type { Metadata } from "next";
import { coverage, site, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Area Layanan WiFi XL Home Bandung Raya",
  description:
    "Wilayah pemasangan fiber XL Home di Bandung Raya: Kota Bandung, Kab. Bandung, Cimahi, Bandung Barat, dan Sumedang. Cek apakah jalur fiber lewat alamatmu.",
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
    t: "Cek gratis, hasilnya cepat",
    j: "Kirim alamat lengkap plus patokan (misalnya \"seberang masjid Al-Ikhlas\"). Biasanya kami balas bisa atau belum bisa di hari yang sama.",
  },
];

export default function Coverage() {
  return (
    <>
      <main>
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-500">Area</p>
          <h1 className="mt-3 text-display font-semibold text-balance text-ink-950">
            Jangkauan WiFi XL Home di Bandung Raya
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

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {coverage.map((c) => (
              <section key={c.wilayah} className="border-t border-ink-950/15 pt-5" data-reveal>
                <h2 className="text-base font-semibold text-ink-950">
                  WiFi XL Home {c.wilayah}
                </h2>
                <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-ink-600">
                  {c.kecamatan.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-ink-950/12 p-6 lg:p-8">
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
