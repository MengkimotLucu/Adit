"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, MessageCircle, ChevronLeft, Check, CheckCheck, Send, MoreVertical, Sparkles, Trash2 } from "lucide-react";
import { site, wa } from "@/lib/site";
import { hapusPercakapan } from "../actions";
import type { Percakapan } from "./page";

const TZ = "Asia/Jakarta";

const jam = (iso: string) => new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: TZ });

// Bandingkan tanggal kalender WIB, bukan selisih 24 jam.
const tglWIB = (d: Date) => d.toLocaleDateString("id-ID", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: TZ });

const tanggal = (iso: string) => {
  const d = new Date(iso);
  const hari = new Date();
  if (tglWIB(d) === tglWIB(hari)) return "Hari ini";
  if (tglWIB(d) === tglWIB(new Date(hari.getTime() - 86_400_000))) return "Kemarin";
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: TZ });
};

const inisial = (id: string) => id.slice(0, 2).toUpperCase();

export default function Inbox({ daftar, terpilih }: { daftar: Percakapan[]; terpilih: string | null }) {
  const [cari, setCari] = useState("");
  const [draft, setDraft] = useState("");
  const [lokal, setLokal] = useState<Record<string, { role: string; content: string; ts?: string }[]>>({});
  const [terhapus, setTerhapus] = useState<string[]>([]);
  const router = useRouter();
  const terlihat = daftar.filter((c) => !terhapus.includes(c.id));

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return terlihat;
    return terlihat.filter(
      (c) => c.id.toLowerCase().includes(q) || (c.pesanTerakhir ?? "").toLowerCase().includes(q),
    );
  }, [cari, terlihat]);

  const aktif = terlihat.find((c) => c.id === terpilih) ?? null;
  const pilih = (id: string) =>
    aktif?.id === id ? (window.innerWidth < 1024 ? "/admin/chat" : `/admin/chat?c=${id}`) : `/admin/chat?c=${id}`;
  const thread = aktif ? [...aktif.transcript, ...(lokal[aktif.id] ?? [])] : [];

  function hapus(id: string) {
    if (!window.confirm("Hapus percakapan ini? Tidak bisa dibatalkan.")) return;
    void hapusPercakapan(id).then(
      () => {
        setTerhapus((s) => [...s, id]);
        router.refresh();
      },
      (e: unknown) => window.alert(e instanceof Error ? e.message : "Hapus gagal."),
    );
  }

  function kirim() {
    if (!aktif || !draft.trim()) return;
    const isi = draft.trim();
    setDraft("");
    setLokal((s) => ({
      ...s,
      [aktif.id]: [...(s[aktif.id] ?? []), { role: "user", content: isi, ts: new Date().toISOString() }],
    }));
  }

  return (
    <div className="grid h-dvh overflow-hidden lg:grid-cols-[340px_1fr]">
      {/* Kolom kiri: daftar percakapan */}
      <section
        className={`flex min-h-0 flex-col border-r border-ink-950/10 bg-white ${aktif ? "hidden lg:flex" : "flex"}`}
        aria-label="Daftar percakapan"
      >
        <div className="border-b border-ink-950/8 py-3 pl-16 pr-4 lg:px-4 lg:pb-3 lg:pt-4">
          <div className="flex items-center justify-between">
            <h1 className="text-base font-semibold text-ink-950">Percakapan</h1>
            <span className="rounded-full bg-xl-lime/25 px-2 py-0.5 text-[10px] font-semibold text-ink-950">
              {daftar.length}
            </span>
          </div>
          <label className="mt-3 flex h-9 items-center gap-2 rounded-lg bg-ink-950/5 px-2.5">
            <Search size={14} className="text-ink-400" aria-hidden />
            <input
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari nama atau isi pesan"
              aria-label="Cari percakapan"
              className="h-full w-full bg-transparent text-xs text-ink-950 outline-none placeholder:text-ink-400"
            />
          </label>
        </div>

        <ul className="min-h-0 flex-1 overflow-y-auto">
          {hasil.length === 0 && (
            <li className="px-4 py-10 text-center text-xs text-ink-500">
              {daftar.length === 0 ? "Belum ada percakapan chatbot." : "Tidak ada yang cocok."}
            </li>
          )}
          {hasil.map((c) => {
            const on = c.id === terpilih;
            return (
              <li key={c.id} className="group flex items-stretch border-b border-ink-950/5">
                <Link
                  href={pilih(c.id)}
                  aria-current={on ? "true" : undefined}
                  className={`flex min-w-0 flex-1 items-start gap-3 border-b border-ink-950/5 px-3 py-3 transition-colors ${
                    on ? "bg-ink-950/6" : "hover:bg-ink-950/3"
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-900 text-[11px] font-semibold text-white">
                    {inisial(c.id)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[13px] font-medium text-ink-950">Pengunjung {c.id.slice(0, 6)}</span>
                      <span className="shrink-0 text-[10px] text-ink-400">
                        {jam(c.waktu)}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-ink-500">{c.pesanTerakhir ?? "—"}</span>
                  </span>
                </Link>
                <button type="button" onClick={() => hapus(c.id)} aria-label="Hapus percakapan" title="Hapus percakapan" className="px-3 text-ink-400 hover:bg-red-50 hover:text-red-700">
                  <Trash2 size={15} />
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Kolom kanan: thread */}
      <section
        className={`flex min-h-0 flex-col ${aktif ? "flex" : "hidden lg:flex"}`}
        aria-label="Isi percakapan"
        style={{ backgroundColor: "#ece5dd" }}
      >
        {!aktif ? (
          <div className="grid h-full place-items-center px-6 text-center">
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-white/70 text-ink-400">
                <MessageCircle size={26} strokeWidth={1.5} />
              </span>
              <p className="mt-4 text-sm font-medium text-ink-800">Pilih percakapan</p>
              <p className="mt-1 text-xs text-ink-500">Semua chat dari chatbot muncul di sini.</p>
            </div>
          </div>
        ) : (
          <>
            <header className="flex min-h-14 shrink-0 items-center gap-1.5 border-b border-black/5 bg-[#f0f2f5] px-2 lg:gap-3 lg:px-3">
              <Link href="/admin/chat" aria-label="Kembali ke daftar" className="grid size-9 place-items-center rounded-full text-ink-700 hover:bg-black/5 lg:hidden">
                <ChevronLeft size={20} />
              </Link>
              <span className="grid size-9 place-items-center rounded-full bg-ink-900 text-[11px] font-semibold text-white">
                {inisial(aktif.id)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-950">{aktif.telepon ? `+${aktif.telepon}` : `Pengunjung ${aktif.id.slice(0, 6)}`}</p>
                <p className="text-[11px] text-ink-500">chatbot · {tanggal(aktif.waktu)}</p>
              </div>
              <a
                href={aktif.telepon ? `https://wa.me/${aktif.telepon}?text=${encodeURIComponent(`Halo, menindaklanjuti chat Anda: ${aktif.pesanTerakhir ?? "XL Home"}`)}` : wa(site.wa1, `Halo, lanjut soal percakapan dengan ${aktif.id.slice(0, 8)}.`)}
                target="_blank"
                rel="noopener"
                className="hidden h-8 items-center gap-1.5 rounded-lg bg-[#25D366] px-3 text-[11px] font-semibold text-white hover:brightness-95 sm:flex"
              >
                Lanjut di WhatsApp
              </a>
              <button type="button" aria-label="Menu lain" className="grid size-9 place-items-center rounded-full text-ink-700 hover:bg-black/5">
                <MoreVertical size={18} />
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
              <div className="mx-auto flex max-w-2xl flex-col gap-2">
                <p className="mx-auto rounded-md bg-white/80 px-3 py-1 text-[10px] text-ink-500 shadow-sm">{tanggal(aktif.waktu)}</p>

                {thread.length === 0 && (
                  <p className="mx-auto mt-6 rounded-md bg-white/80 px-3 py-1.5 text-[11px] text-ink-500">
                    Transcript tidak tersimpan — hanya ringkasan terakhir.
                  </p>
                )}

                {thread.map((m, i) => {
                  const keluar = m.role === "assistant";
                  return (
                    <div key={i} className={`flex ${keluar ? "justify-start" : "justify-end"}`}>
                      <div
                        className={`max-w-[78%] rounded-lg px-3 py-2 text-[13px] leading-relaxed shadow-sm ${
                          keluar ? "rounded-tl-none bg-white text-ink-950" : "rounded-tr-none bg-[#d9fdd3] text-ink-950"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{m.content}</p>
                        <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-ink-400">
                          {jam(m.ts ?? aktif.waktu)}
                          {keluar ? <Check size={12} /> : <CheckCheck size={12} className="text-[#53bdeb]" />}
                        </span>
                      </div>
                    </div>
                  );
                })}

                <p className="mx-auto mt-3 max-w-[42ch] text-center text-[10px] leading-relaxed text-ink-500">
                  <Sparkles size={10} className="mr-1 inline" aria-hidden />
                  Balasan bot otomatis. Membalas dari sini belum mengirim ke pengunjung — lanjutkan lewat WhatsApp.
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                kirim();
              }}
              className="flex shrink-0 items-end gap-2 bg-[#f0f2f5] px-3 py-2.5"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Catatan balasan (belum terkirim)"
                aria-label="Catatan balasan"
                className="h-10 min-w-0 flex-1 rounded-lg bg-white px-3.5 text-sm text-ink-950 outline-none placeholder:text-ink-400"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Tambah catatan"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition-opacity disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
