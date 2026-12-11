"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { DownloadCloud, Loader2, Gauge, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { imporOSM, cekZonasiProspek, cekSemuaZonasi, ubahStatusProspek, ubahCoverage, type HasilImpor } from "./actions";
import type { ProspekBaris } from "./page";

const STATUS = ["belum_dikunjungi", "sudah_dikunjungi", "berminat", "tidak_minat"] as const;

// Diisi manual oleh sales setelah cek ke sistem XL HOME. Bukan hasil skor OSM.
const COVERAGE = ["belum", "fiber", "fwa", "tidak"] as const;

type Props = {
  prospek: ProspekBaris[];
  total: number;
  halaman: number;
  perHalaman: number;
  cari: string;
  status: string;
};

function LencanaSkor({ skor }: { skor: number | null }) {
  if (skor === null) return null;
  const gaya =
    skor >= 90 ? "bg-emerald-50 text-emerald-800" : skor >= 60 ? "bg-amber-50 text-amber-800" : "bg-red-50 text-red-800";
  return <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums ${gaya}`}>{skor}</span>;
}

export default function Kontrol({ prospek, total, halaman, perHalaman, cari, status }: Props) {
  const [pending, mulai] = useTransition();
  const [hasil, setHasil] = useState<HasilImpor | null>(null);
  const [buat, setBuat] = useState<string | null>(null);

  const jalankan = (fn: () => Promise<HasilImpor>, id?: string) =>
    mulai(async () => {
      setHasil(null);
      setBuat(id ?? "kerja");
      try {
        setHasil(await fn());
      } finally {
        setBuat(null);
      }
    });

  const halamanAkhir = Math.max(1, Math.ceil(total / perHalaman));
  const tautan = (n: number, s = status, q = cari) => {
    const p = new URLSearchParams();
    if (n > 1) p.set("hal", String(n));
    if (q) p.set("q", q);
    if (s) p.set("status", s);
    const qs = p.toString();
    return `/admin/prospek${qs ? `?${qs}` : ""}`;
  };

  const tanpaSkor = prospek.filter((p) => p.skor === null).length;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => jalankan(imporOSM)}
          disabled={pending}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-ink-950 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
        >
          {buat === "kerja" ? <Loader2 size={14} className="animate-spin" /> : <DownloadCloud size={14} />}
          Impor dari OpenStreetMap
        </button>

        <button
          type="button"
          onClick={() => jalankan(() => cekSemuaZonasi(prospek.filter((p) => p.skor === null).map((p) => p.id)), "massal")}
          disabled={pending || tanpaSkor === 0}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink-950/12 px-3.5 text-xs font-medium text-ink-800 transition-colors hover:border-ink-950/30 disabled:opacity-50"
          title="Maksimal 5 per klik, berurutan, agar tidak membebani Overpass"
        >
          {buat === "massal" ? <Loader2 size={14} className="animate-spin" /> : <Gauge size={14} />}
          Hitung skor ({tanpaSkor} di halaman ini)
        </button>

        {hasil && (
          <p className={`text-xs ${hasil.ok ? "text-emerald-700" : "text-red-700"}`} role="status" aria-live="polite">
            {hasil.pesan}
          </p>
        )}
      </div>

      <form className="mt-4 flex flex-wrap items-center gap-2" action="/admin/prospek">
        <label className="flex h-9 min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-ink-950/12 bg-white px-2.5">
          <Search size={14} className="text-ink-400" aria-hidden />
          <input
            name="q"
            defaultValue={cari}
            placeholder="Cari nama perumahan"
            aria-label="Cari perumahan"
            className="h-full w-full bg-transparent text-xs outline-none placeholder:text-ink-400"
          />
        </label>
        <select
          name="status"
          defaultValue={status}
          aria-label="Filter status"
          className="h-9 rounded-lg border border-ink-950/12 bg-white px-2.5 text-xs text-ink-800"
        >
          <option value="">Semua status</option>
          {STATUS.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, " ")}
            </option>
          ))}
        </select>
        <button className="h-9 rounded-lg bg-ink-950/6 px-3.5 text-xs font-medium text-ink-900 hover:bg-ink-950/10">
          Terapkan
        </button>
      </form>

      <div className="mt-4 overflow-auto rounded-xl border border-ink-950/10 bg-white">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ink-950/10 bg-ink-950/3 text-left text-[11px] uppercase tracking-wide text-ink-500">
              <th scope="col" className="px-4 py-3 font-medium">Nama perumahan</th>
              <th scope="col" className="px-4 py-3 font-medium">Wilayah</th>
              <th scope="col" className="px-4 py-3 font-medium">Jenis</th>
              <th scope="col" className="px-4 py-3 font-medium">Risiko akses</th>
              <th scope="col" className="px-4 py-3 font-medium">Coverage XL</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {prospek.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-ink-500">
                  {total === 0 ? "Belum ada prospek. Tekan “Impor dari OpenStreetMap”." : "Tidak ada yang cocok dengan filter."}
                </td>
              </tr>
            )}
            {prospek.map((p) => (
              <tr key={p.id} className="border-b border-ink-950/6 align-top last:border-0">
                <td className="px-4 py-3">
                  <p className="font-medium text-ink-950">{p.nama}</p>
                  <a
                    href={`https://www.openstreetmap.org/${p.osm_id}`}
                    target="_blank"
                    rel="noopener"
                    className="text-[11px] text-ink-500 hover:underline"
                  >
                    {p.osm_id}
                  </a>
                </td>
                <td className="px-4 py-3 text-xs text-ink-700">{p.wilayah}</td>
                <td className="px-4 py-3 text-xs capitalize text-ink-700">{p.jenis}</td>
                <td className="px-4 py-3 text-xs">
                  {p.skor !== null ? (
                    <div className="flex flex-col gap-1">
                      <LencanaSkor skor={p.skor} />
                      {p.skor_catatan && <span className="max-w-[28ch] text-[10px] text-ink-500">{p.skor_catatan}</span>}
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => jalankan(() => cekZonasiProspek(p.id), p.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-ink-950/12 px-2 py-1 text-[11px] text-ink-700 hover:border-ink-950/30 disabled:opacity-50"
                    >
                      {buat === p.id ? <Loader2 size={11} className="animate-spin" /> : <Gauge size={11} />}
                      Hitung
                    </button>
                  )}
                </td>
                <td className="px-4 py-3">
                  <select
                    defaultValue={p.coverage_status ?? "belum"}
                    disabled={pending}
                    onChange={(e) => jalankan(() => ubahCoverage(p.id, e.target.value), p.id)}
                    className="h-8 rounded-md border border-ink-950/12 bg-white px-2 text-[11px] capitalize text-ink-800"
                    aria-label={`Coverage ${p.nama}`}
                  >
                    {COVERAGE.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3">
                  <select
                    defaultValue={p.status}
                    disabled={pending}
                    onChange={(e) => jalankan(() => ubahStatusProspek(p.id, e.target.value), p.id)}
                    className="h-8 rounded-md border border-ink-950/12 bg-white px-2 text-[11px] text-ink-800"
                    aria-label={`Status ${p.nama}`}
                  >
                    {STATUS.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-500">
        <p>
          {total === 0 ? "0" : `${(halaman - 1) * perHalaman + 1}–${Math.min(halaman * perHalaman, total)}`} dari {total}{" "}
          prospek
        </p>
        <nav className="flex items-center gap-1" aria-label="Halaman prospek">
          <Link
            href={tautan(halaman - 1)}
            aria-disabled={halaman <= 1}
            className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 ${
              halaman <= 1
                ? "pointer-events-none border-ink-950/8 text-ink-300"
                : "border-ink-950/12 text-ink-700 hover:border-ink-950/30"
            }`}
          >
            <ChevronLeft size={13} /> Sebelumnya
          </Link>
          <span className="px-2 tabular-nums">
            {halaman} / {halamanAkhir}
          </span>
          <Link
            href={tautan(halaman + 1)}
            aria-disabled={halaman >= halamanAkhir}
            className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 ${
              halaman >= halamanAkhir
                ? "pointer-events-none border-ink-950/8 text-ink-300"
                : "border-ink-950/12 text-ink-700 hover:border-ink-950/30"
            }`}
          >
            Berikutnya <ChevronRight size={13} />
          </Link>
        </nav>
      </div>
    </>
  );
}
