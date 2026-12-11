import type { Metadata } from "next";
import { DaftarPaket } from "@/components/konten";
import { site, wa } from "@/lib/site";
import Kembali from "@/components/kembali";

export const metadata: Metadata = {
  title: "Harga Paket WiFi XL Home Bandung",
  description:
    "Daftar harga paket fiber XL Home di Bandung Raya: SPARK 20–1000 Mbps untuk perumahan dan cluster, plus area bebas. Harga sudah termasuk PPN, pasang gratis.",
  alternates: { canonical: `${site.url}/harga` },
};

export default function Harga() {
  return (
    <>
      <main className="bg-ink-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Kembali gelap />
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-xl-lime">Harga</p>
          <h1 className="mt-3 max-w-[20ch] text-display font-semibold text-balance">
            Harga yang kamu bayar, bukan harga promo
          </h1>
          <p className="mt-5 max-w-[58ch] text-[15px] leading-relaxed text-white/65">
            Dua skema tergantung posisi rumah. Perumahan dan cluster pakai SPARK, harga sudah
            termasuk PPN 11% dan pasang gratis. Di luar cluster pakai skema area bebas.
          </p>

          <DaftarPaket />

          <div className="mt-16 rounded-2xl border border-white/12 p-6 lg:p-8">
            <h2 className="text-lg font-semibold">Belum tahu pilih yang mana?</h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-white/60">
              Kirim jumlah orang di rumah, jumlah perangkat, dan pola pemakaian (streaming,
              kerja dari rumah, gaming). Kami balas dengan satu rekomendasi, bukan daftar panjang.
            </p>
            <a
              href={wa(site.wa1, "Halo, mau minta rekomendasi paket XL Home. Isi rumah ... perangkat ...")}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex rounded-xl bg-xl-lime px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep"
            >
              Minta rekomendasi
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
