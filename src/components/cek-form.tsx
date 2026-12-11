"use client";

import { useState } from "react";
import { site, wa } from "@/lib/site";

type Props = {
  opsiPaket: { id: string; label: string }[];
  wilayah: { kecamatan: string; wilayah: string }[];
};

type State = "idle" | "kirim" | "ok" | "nomor" | "alamat" | "gagal";

export default function CekForm({ opsiPaket, wilayah }: Props) {
  const [status, setStatus] = useState<State>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "kirim") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Validasi di batas kepercayaan sebelum apa pun dikirim
    const nomor = data.wa.replace(/[\s-()]/g, "");
    if (!/^(\+?62|0)8\d{7,12}$/.test(nomor)) return setStatus("nomor");
    if (data.alamat.trim().length < 12) return setStatus("alamat");

    setStatus("kirim");
    const paket = opsiPaket.find((p) => p.id === data.paket)?.label ?? "belum tentu, minta rekomendasi";
    const pesan = `Halo, mau pasang XL Home.\nNama: ${data.nama}\nAlamat: ${data.alamat}\nKecamatan: ${data.kecamatan || "-"}\nMaps: ${data.maps || "-"}\nPaket: ${paket}`;
    let leadTersimpan = false;
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, sumber: "cek-coverage" }),
      });
      leadTersimpan = r.ok;
    } catch {
      // WhatsApp tetap bisa dipakai meski penyimpanan lead gagal
    }

    const popup = window.open(wa(site.wa1, pesan), "_blank", "noopener");
    if (!leadTersimpan) {
      setStatus("gagal");
      return;
    }
    setStatus(popup ? "ok" : "gagal");
    if (popup) form.reset();
  };

  const input =
    "mt-2 w-full rounded-xl border border-ink-950/12 bg-paper-2/40 px-3.5 py-3 text-sm outline-none transition-colors placeholder:text-ink-400 focus:border-ink-800 focus:bg-white";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-ink-950/10 bg-white p-6 shadow-[0_1px_0_rgba(15,42,85,0.04),0_18px_50px_-24px_rgba(15,42,85,0.25)] sm:p-8"
      noValidate
    >
      <h3 className="text-lg font-semibold text-ink-950">Cek alamat kamu</h3>
      <p className="mt-1.5 text-xs text-ink-600">Dibalas sales dalam satu jam kerja, 08.00–21.00 WIB.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">Nama</span>
          <input
            name="nama"
            required
            minLength={2}
            maxLength={60}
            autoComplete="name"
            placeholder="Nama Calon Pelanggan"
            className={input}
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">WhatsApp</span>
          <input
            name="wa"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xx xxxx xxxx"
            aria-invalid={status === "nomor"}
            className={input}
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">Alamat lengkap</span>
        <textarea
          name="alamat"
          required
          rows={2}
          maxLength={220}
          placeholder="Jalan, nomor rumah, kelurahan, patokan"
          aria-invalid={status === "alamat"}
          className={`${input} resize-none`}
        />
      </label>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">Kecamatan</span>
          <select name="kecamatan" defaultValue="" className={input}>
            <option value="">Pilih kecamatan</option>
            {wilayah.map((w) => (
              <option key={`${w.wilayah}-${w.kecamatan}`} value={w.kecamatan}>
                {w.kecamatan} ({w.wilayah})
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">
            Titik lokasi <span className="font-normal normal-case tracking-normal text-ink-400">(opsional)</span>
          </span>
          <input
            name="maps"
            type="url"
            inputMode="url"
            maxLength={200}
            placeholder="Tempel link Google Maps"
            className={input}
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">Paket yang diminati</span>
        <select name="paket" defaultValue="" className={input}>
          <option value="">Belum tahu, minta rekomendasi</option>
          {opsiPaket.map((p) => (
            <option key={p.id} value={p.id}>{p.label}</option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={status === "kirim"}
        className="mt-6 w-full rounded-xl bg-ink-950 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
      >
        {status === "kirim" ? "Mengirim…" : "Cek coverage & lanjut WhatsApp"}
      </button>

      <p className="mt-3.5 text-[11px] leading-relaxed text-ink-500">
        Datamu dipakai hanya untuk proses pemasangan. Tidak dibagikan ke pihak lain.
      </p>

      {status === "ok" && (
        <p role="status" className="mt-3 rounded-lg bg-xl-teal/10 px-3 py-2 text-xs text-ink-900">
          Terkirim. Lanjutkan chat di WhatsApp yang barusan terbuka.
        </p>
      )}
      {status === "gagal" && (
        <div role="alert" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <p>Chat WhatsApp belum tentu terbuka. Kalau tidak, tekan tombol di bawah dan kirim pesan yang sama.</p>
          <a
            href={wa(site.wa1, "Halo, mau pasang XL Home. Alamat saya:")}
            target="_blank"
            rel="noopener"
            className="mt-2 inline-flex rounded-lg bg-ink-950 px-3 py-2 font-semibold text-white"
          >
            Buka WhatsApp manual
          </a>
        </div>
      )}
      {status === "nomor" && (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          Nomor belum valid. Contoh format: 08123456789.
        </p>
      )}
      {status === "alamat" && (
        <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
          Alamat terlalu pendek. Sertakan nama jalan dan nomor rumah.
        </p>
      )}
    </form>
  );
}
