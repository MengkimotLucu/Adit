"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site, wa } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string; hp?: string; pesan?: string };

const PESAN = "Halo, mau cek coverage XL Home di Bandung.";

const GREETING: Msg = {
  role: "assistant",
  content:
    "Halo, saya Adit dari sales XL Home Bandung. Mau pasang di alamat mana? Saya cek dulu jalur fiber-nya sudah masuk atau belum.",
};

const QUICK = ["Cek coverage alamat saya", "Beda paket 250 dan 300?", "Biaya pasangnya berapa?"];

/** Balasan arahkan ke WA = penanda kartu "lanjut di WhatsApp" muncul. */
const ADA_WA = /whatsapp/i;

const IkonWa = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-5.9-5.2c-.4-.7-.7-1.5-.5-2.2.1-.5.6-1.2 1-1.4.3-.1.7-.1.9.1l1 1.7c.1.3 0 .5-.2.7l-.5.6c-.1.2-.2.3 0 .6a8 8 0 0 0 3 2.8c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.7 1c.3.1.4.5.2 1.2Z" />
  </svg>
);

const IkonChat = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.6-4.9A8.4 8.4 0 1 1 21 11.5Z" />
  </svg>
);

const IkonX = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

/**
 * Widget chat: satu tombol bulat. WA hanya muncul di dalam panel, dan hanya
 * setelah bot tidak mampu menjawab atau pelanggan minta pasang cepat.
 */
export default function ChatWidget() {
  const [panel, setPanel] = useState(false);
  const [pesan, setPesan] = useState<Msg[]>([GREETING]);
  const [teks, setTeks] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const [idObrolan] = useState(() => (typeof crypto !== "undefined" ? crypto.randomUUID() : undefined));
  const bawah = useRef<HTMLDivElement>(null);
  const riset = useRef<AbortController | null>(null);
  const tawarkanWa = pesan.some((m) => m.role === "assistant" && ADA_WA.test(m.content));

  useEffect(() => {
    if (panel) bawah.current?.scrollIntoView({ block: "end" });
  }, [pesan, panel, sibuk]);

  const kirim = useCallback(
    async (isi: string) => {
      const t = isi.trim();
      if (!t || sibuk) return;
      setTeks("");
      const baru: Msg[] = [...pesan, { role: "user", content: t }];
      setPesan(baru);
      setSibuk(true);
      riset.current?.abort();
      const ac = new AbortController();
      riset.current = ac;
      try {
        const r = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ messages: baru, conversationId: idObrolan }),
          signal: ac.signal,
        });
        const d = await r.json();
        setPesan((m) => [...m, { role: "assistant", content: d.reply ?? "Coba kirim ulang.", ...(d.hp && { hp: d.hp, pesan: d.pesan }) }]);
      } catch {
        // Request lama yang dibatalkan saat kirim berikutnya: abaikan.
        if (ac.signal.aborted) return;
        setPesan((m) => [...m, { role: "assistant", content: "Koneksi terganggu. Coba lagi sebentar." }]);
      } finally {
        setSibuk(false);
      }
    },
    [sibuk, pesan, idObrolan],
  );

  return (
    <>
      {panel && (
        <div
          role="dialog"
          aria-label="Konsultasi pemasangan XL Home"
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[86dvh] flex-col data-lenis-prevent overflow-hidden rounded-2xl border border-ink-950/10 bg-white shadow-2xl shadow-ink-950/25 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[400px]"
        >
          <header className="flex items-start justify-between gap-3 border-b border-ink-950/8 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink-950">Adit, sales XL Home</p>
              <p className="mt-0.5 text-xs text-ink-600">Biasanya balas dalam hitungan menit</p>
            </div>
            <button
              type="button"
              onClick={() => setPanel(false)}
              aria-label="Tutup chat"
              className="grid size-8 shrink-0 place-items-center rounded-full text-ink-500 hover:bg-ink-950/5 hover:text-ink-950"
            >
              <IkonX size={16} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
            {pesan.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "assistant"
                    ? "bg-ink-950/5 text-ink-900"
                    : "ml-auto bg-ink-950 text-white"
                }`}
              >
                {m.content}
                {m.hp && (
                  <a href={`https://wa.me/${site.wa1}?text=${encodeURIComponent(m.pesan ?? PESAN)}`} target="_blank" rel="noopener" className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-2 text-center text-xs font-semibold text-white">
                    <IkonWa size={15} /> Lanjut di WhatsApp
                  </a>
                )}
              </div>
            ))}
            {sibuk && <p className="text-xs text-ink-500">Adit sedang menulis...</p>}
            {pesan.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void kirim(q)}
                    className="rounded-full border border-ink-950/15 px-3 py-1.5 text-xs text-ink-700 hover:border-ink-950/35 hover:text-ink-950"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={bawah} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void kirim(teks);
            }}
            className="flex items-end gap-2 border-t border-ink-950/8 p-3"
          >
            <input
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              placeholder="Tulis alamat atau pertanyaan"
              aria-label="Tulis pesan"
              className="min-w-0 flex-1 rounded-full border border-ink-950/15 px-4 py-2.5 text-sm text-ink-950 outline-none focus:border-ink-950/45"
            />
            <button
              type="submit"
              disabled={sibuk || !teks.trim()}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-950 text-white disabled:opacity-40"
              aria-label="Kirim"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
              </svg>
            </button>
          </form>

          {tawarkanWa && (
            <div className="border-t border-ink-950/8 px-3 py-3">
              <p className="mb-2 text-[11px] leading-relaxed text-ink-600">
                Butuh jawaban pasti atau mau langsung dipasang? Chat sales.
              </p>
              <div className="flex gap-2">
                {[site.wa1, site.wa2].map((n, i) => (
                  <a
                    key={n}
                    href={wa(n, PESAN)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-2.5 text-center text-xs font-semibold text-white hover:bg-[#1ebe5b]"
                  >
                    <IkonWa size={15} />
                    WhatsApp {i + 1}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-5 sm:bottom-5">
        {!panel && (
          <button
            type="button"
            onClick={() => setPanel(true)}
            aria-label="Cek jadwal pasang lewat WhatsApp"
            className="rounded-[1.75rem] rounded-br-lg bg-white px-4 py-2.5 text-left shadow-xl shadow-ink-950/15 transition-transform hover:-translate-y-0.5"
          >
            <span className="block text-[15px] font-extrabold leading-tight text-ink-900">Cek jadwal pasang</span>
            <span className="block text-[13px] leading-tight text-ink-500">Tanya via WhatsApp</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setPanel((v) => !v)}
          aria-expanded={panel}
          aria-label={panel ? "Tutup chat" : "Buka chat"}
          title={panel ? "Tutup" : "Chat konsultasi"}
          className={`grid size-14 shrink-0 place-items-center rounded-full text-white shadow-xl shadow-[#25D366]/40 transition-transform hover:-translate-y-0.5 active:scale-95 ${
            panel ? "bg-ink-800" : "bg-[#25D366]"
          }`}
        >
          {panel ? <IkonX size={20} /> : <span className="scale-125"><IkonWa size={26} /></span>}
        </button>
      </div>
    </>
  );
}
