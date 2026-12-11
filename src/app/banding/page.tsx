import type { Metadata } from "next";
import Kembali from "@/components/kembali";
import { banding, bandingCatatan, rupiah, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bandingkan Harga WiFi Bandung: XL Home vs Lainnya",
  description:
    "Perbandingan harga internet rumah di Bandung per 11 Desember 2026: XL Home, Indosat HiFi, Biznet Home, IndiHome. Semua angka sudah termasuk PPN supaya bisa dibandingkan adil.",
  alternates: { canonical: `${site.url}/banding` },
};

export default function Banding() {
  return (
    <>
      <main className="bg-ink-900 text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Kembali gelap />
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-xl-lime">Perbandingan</p>
          <h1 className="mt-3 max-w-[26ch] text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-tight text-balance">
            Harga WiFi rumah Bandung, semua setelah PPN
          </h1>
          <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-white/65">
            Operator lain menulis harga sebelum PPN, jadi angkanya terlihat lebih murah. Di tabel ini
            semua sudah termasuk PPN 11%, supaya yang dibandingkan benar-benar uang yang keluar dari
            rekeningmu.
          </p>

          <div className="mt-14 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[620px] border-collapse text-sm">
              <caption className="sr-only">
                Perbandingan harga dan kecepatan WiFi rumah di Bandung per {bandingCatatan.tanggal}
              </caption>
              <thead>
                <tr className="border-b border-white/20 text-left text-[11px] uppercase tracking-[0.1em] text-white/55">
                  <th scope="col" className="py-3 pr-4 font-medium">Provider</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Kecepatan</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Harga / bulan</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Pasang</th>
                  <th scope="col" className="py-3 font-medium">FUP</th>
                </tr>
              </thead>
              <tbody>
                {banding.map((b) => {
                  const unggul = b.nama === "XL Home";
                  return (
                    <tr key={`${b.nama}-${b.kecepatan}`} className={`border-b border-white/10 ${unggul ? "bg-white/8" : ""}`}>
                      <th scope="row" className={`py-4 pr-4 text-left font-semibold ${unggul ? "text-xl-lime" : "text-white"}`}>
                        {b.nama}
                      </th>
                      <td className="tnum py-4 pr-4 text-white/85">{b.kecepatan}</td>
                      <td className="tnum py-4 pr-4 text-white/85">
                        {rupiah(b.harga)}
                        <span className="ml-1 block text-[11px] text-white/45">sudah PPN 11%</span>
                      </td>
                      <td className="py-4 pr-4 text-white/85">{b.pasang}</td>
                      <td className="py-4 text-white/85">{b.fup}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-white/45">Tanggal cek</dt>
              <dd className="mt-1 text-sm text-white/80">{bandingCatatan.tanggal}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-white/45">Sumber angka</dt>
              <dd className="mt-1 text-sm leading-relaxed text-white/60">{bandingCatatan.sumber}</dd>
            </div>
          </dl>

          <p className="mt-6 max-w-[80ch] text-xs leading-relaxed text-white/45">
            {bandingCatatan.catatan} Harga promo dan ketersediaan bisa berbeda per alamat. Paket XL Home
            yang bisa dipasang di alamatmu tetap dicek dulu.
          </p>
        </div>
      </main>
    </>
  );
}
