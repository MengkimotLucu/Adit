"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site, wa } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Halo, saya Rian dari sales XL Home Bandung. Mau pasang di alamat mana? Saya cek dulu jalur fiber-nya sudah masuk atau belum.",
};

const QUICK = ["Cek coverage alamat saya", "Beda paket 250 dan 300?", "Biaya pasangnya berapa?"];

const IkonWA = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-5.9-5.2c-.4-.7-.7-1.5-.5-2.2.1-.5.6-1.2 1-1.4.3-.1.7-.1.9.1l1 1.7c.1.3 0 .5-.2.7l-.5.6c-.1.2-.2.3 0 .6a8 8 0 0 0 3 2.8c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.7 1c.3.1.4.5.2 1.2Z" />
  </svg>
);

function Kanal({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm font-medium text-ink-900 transition-colors hover:bg-paper-2"
    >
      <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-white" aria-hidden>
        <IkonWA />
      </span>
      {label}
    </a>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [buka, setBuka] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const convo = useRef(
    typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()),
  );

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, open, busy]);

  const send = useCallback(
    async (text: string) => {
      const clean = text.trim().slice(0, 800);
      if (!clean || busy) return;
      const next = [...msgs, { role: "user" as const, content: clean }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ conversationId: convo.current, messages: next }),
        });
        const data = (await res.json()) as { reply?: string };
        setMsgs((m) => [
          ...m,
          {
            role: "assistant",
            content:
              data.reply ??
              "Asisten sedang sibuk. Chat WhatsApp kami, dibalas langsung oleh tim.",
          },
        ]);
      } catch {
        setMsgs((m) => [
          ...m,
          {
            role: "assistant",
            content: "Koneksi terputus. Chat WhatsApp kami, dibalas langsung oleh tim.",
          },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs],
  );

  const tutup = () => {
    setBuka(false);
    setOpen(false);
  };

  // Fab terbuka diputar balik supaya ikon "+" jadi "×". Rotasi di wrapper flex terpisah
  // agar tidak bentrok dengan hover translate.
  const putar = buka || open ? "rotate-45" : "rotate-0";

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Konsultasi pemasangan XL Home"
          className="flex max-h-[80dvh] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-ink-950/10 bg-white shadow-2xl shadow-ink-950/25 sm:w-[400px]"
        >
          <header className="flex items-start justify-between gap-3 border-b border-ink-950/8 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink-950">Rian · sales XL Home</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-600">
                <span className="size-1.5 rounded-full bg-xl-teal" />
                Balas dalam satu menit
              </p>
            </div>
            <button
              type="button"
              onClick={tutup}
              className="-mt-1 -mr-1 rounded-lg p-2 text-ink-600 transition-colors hover:bg-ink-950/5"
              aria-label="Tutup chat"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user" ? "rounded-br-sm bg-ink-800 text-white" : "rounded-bl-sm bg-paper-2 text-ink-950"
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}
            {busy && (
              <p className="w-fit rounded-xl rounded-bl-sm bg-paper-2 px-3.5 py-2.5 text-sm text-ink-600">Mengetik…</p>
            )}
            {msgs.length === 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-ink-950/12 px-3 py-1.5 text-xs text-ink-700 transition-colors hover:border-ink-800 hover:text-ink-950"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2 border-t border-ink-950/8 px-3 pt-3">
            <a
              href={wa(site.wa1)}
              target="_blank"
              rel="noopener"
              className="flex-1 rounded-lg bg-xl-lime px-3 py-2.5 text-center text-xs font-semibold text-ink-950 transition-colors hover:bg-xl-lime-deep"
            >
              WhatsApp 1
            </a>
            <a
              href={wa(site.wa2)}
              target="_blank"
              rel="noopener"
              className="flex-1 rounded-lg border border-ink-950/12 px-3 py-2.5 text-center text-xs font-medium text-ink-800 transition-colors hover:border-ink-950/30"
            >
              WhatsApp 2
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-ink-950/8 p-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Tulis alamat atau pertanyaanmu"
              aria-label="Pesan"
              className="max-h-28 flex-1 resize-none rounded-lg border border-ink-950/12 bg-paper px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-ink-400 focus:border-ink-800"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-lg bg-ink-950 px-3.5 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-40"
            >
              Kirim
            </button>
          </form>
        </div>
      )}

      {buka && !open && (
        <div
          role="menu"
          aria-label="Pilih kanal"
          className="flex flex-col gap-1 rounded-2xl border border-ink-950/10 bg-white p-2 shadow-xl shadow-ink-950/15"
        >
          <Kanal href={wa(site.wa2, "Halo, mau cek coverage XL Home di Bandung.")} label="WhatsApp 2" />
          <Kanal href={wa(site.wa1, "Halo, mau cek coverage XL Home di Bandung.")} label="WhatsApp 1" />
          <button
            type="button"
            onClick={() => {
              setBuka(false);
              setOpen(true);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left text-sm font-medium text-ink-900 transition-colors hover:bg-paper-2"
          >
            <span className="grid size-9 place-items-center rounded-full bg-ink-950 text-white" aria-hidden>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5Z" />
              </svg>
            </span>
            Tanya chatbot
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (open ? tutup() : setBuka((v) => !v))}
        aria-expanded={buka || open}
        aria-label={open ? "Tutup semua chat" : buka ? "Tutup pilihan chat" : "Buka pilihan chat"}
        className="grid size-14 place-items-center rounded-full bg-ink-950 text-white shadow-xl shadow-ink-950/25"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden
          className={`transition-transform duration-300 ${putar}`}
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
