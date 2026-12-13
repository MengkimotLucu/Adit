"use client";

import { rupiah, type Paket } from "@/lib/site";
import { Speedometer, usePaketPopup } from "./paket-popup";

/** Kartu paket putih: gauge mini + klik → popup animasi. */
export function PaketCard({ p, highlight }: { p: Paket; highlight?: boolean }) {
  const buka = usePaketPopup();
  return (
    <article
      data-reveal
      onClick={() => buka(p)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          buka(p);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Lihat detail ${p.nama}`}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-white p-6 text-ink-950 shadow-[0_16px_40px_-28px_rgba(15,42,85,0.4)] transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
        highlight ? "border-xl-teal" : "border-ink-950/10"
      }`}
    >
      {highlight && (
        <span className="absolute right-5 top-5 rounded-full bg-xl-lime px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-950">
          Paling diambil
        </span>
      )}

      <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-ink-500">{p.nama}</h3>

      <Speedometer mbps={p.mbps} label={false} className="mx-auto mt-3 w-full max-w-[190px] shrink-0" />
      <p className="mt-1 flex items-baseline justify-center gap-1.5">
        <span className="text-4xl tnum font-semibold">{p.mbps}</span>
        <span className="text-sm font-medium text-ink-500">Mbps</span>
      </p>

      <p className="mt-4 border-t border-ink-950/10 pt-4 text-2xl font-semibold tracking-tight tnum">
        {rupiah(p.harga)}
        <span className="ml-1.5 text-xs font-normal text-ink-500">{p.lama}, sudah PPN</span>
      </p>
      {p.hargaSebelumPpn && (
        <p className="mt-1 text-xs text-ink-400 tnum">
          {rupiah(p.hargaSebelumPpn)} + PPN 11%
        </p>
      )}
      <p className="mt-1 text-xs text-ink-500">{p.instalasi}</p>

      <p className="mt-5 grow text-[13px] leading-relaxed text-ink-600">{p.untuk}</p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          buka(p);
        }}
        className={`mt-6 rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
          highlight ? "bg-ink-950 text-white hover:bg-ink-800" : "bg-xl-teal text-white hover:bg-ink-950"
        }`}
      >
        Lihat Detail Paket
      </button>
      <p className="mt-2 text-center text-[11px] text-ink-400">Tap untuk lihat detail &amp; tanya via WA</p>
    </article>
  );
}
