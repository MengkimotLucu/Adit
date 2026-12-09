import type { Metadata } from "next";
import Link from "next/link";
import { banding, rupiah, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bandingkan Harga WiFi Bandung: XL Home vs Lainnya",
  description:
    "Perbandingan harga dan kecepatan internet rumah di Bandung: XL Home, IndiHome, MyRepublic, dan Biznet Home. Harga dilengkapi status PPN dan FUP.",
  alternates: { canonical: `${site.url}/banding` },
};

export default function Banding() {
  return (
    <>
      <main className="bg-ink-900 text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Kembali
          </Link>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-xl-lime">Perbandingan</p>
          <h1 className="mt-3 max-w-[22ch] text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-tight text-balance">
            Rp 254.190 dapat 250 Mbps. Di tempat lain, uang segitu dapat berapa?
          </h1>
          <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-white/65">
            Angka diambil dari halaman harga resmi masing-masing operator. Harga operator lain
            belum termasuk PPN 11%.
          </p>

          <div className="mt-14 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[520px] border-collapse text-sm">
              <caption className="sr-only">
                Perbandingan harga dan kecepatan WiFi rumah di Bandung per Desember 2026
              </caption>
              <thead>
                <tr className="border-b border-white/20 text-left text-[11px] uppercase tracking-[0.1em] text-white/55">
                  <th scope="col" className="py-3 pr-4 font-medium">Provider</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Kecepatan</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Harga</th>
                  <th scope="col" className="py-3 font-medium">FUP</th>
                </tr>
              </thead>
              <tbody>
                {banding.map((b) => {
                  const unggul = b.nama === "XL Home";
                  return (
                    <tr key={b.nama} className={`border-b border-white/10 ${unggul ? "bg-white/8" : ""}`}>
                      <th scope="row" className={`py-4 pr-4 text-left font-semibold ${unggul ? "text-xl-lime" : "text-white"}`}>
                        {b.nama}
                      </th>
                      <td className="tnum py-4 pr-4 text-white/85">{b.kecepatan}</td>
                      <td className="tnum py-4 pr-4 text-white/85">
                        {rupiah(b.harga)}
                        <span className="ml-1 block text-[11px] text-white/45">
                          {b.ppn ? "sudah PPN" : "+ PPN 11%"} · pasang {b.pasang.toLowerCase()}
                        </span>
                      </td>
                      <td className="py-4 text-white/85">{b.fup}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-8 max-w-[80ch] text-xs leading-relaxed text-white/45">
            Harga operator lain per Desember 2026 dan bisa berbeda per kota. Tabel ini bukan
            menyerang merek lain, cuma membandingkan rasio kecepatan terhadap uang yang keluar.
          </p>
        </div>
      </main>
    </>
  );
}
