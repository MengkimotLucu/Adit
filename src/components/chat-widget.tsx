"use client";

import { useState } from "react";
import { site, wa } from "@/lib/site";

const PESAN = "Halo, mau cek coverage XL Home di Bandung.";

const IkonWa = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1a12 12 0 0 1-5.9-5.2c-.4-.7-.7-1.5-.5-2.2.1-.5.6-1.2 1-1.4.3-.1.7-.1.9.1l1 1.7c.1.3 0 .5-.2.7l-.5.6c-.1.2-.2.3 0 .6a8 8 0 0 0 3 2.8c.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.7 1c.3.1.4.5.2 1.2Z" />
  </svg>
);

/**
 * Satu tombol toggle melayang. Klik = keluar 3 ikon: WhatsApp 1, WhatsApp 2
 * (keduanya langsung ke wa.me), dan chatbot. Klik lagi (X) = tertutup semua.
 */
export default function ChatWidget() {
  const [buka, setBuka] = useState(false);
  const [chat, setChat] = useState(false);

  const wa1 = wa(site.wa1, PESAN);
  const wa2 = wa(site.wa2, PESAN);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-5 sm:bottom-5">
      <div
        className={`flex flex-col items-end gap-2.5 transition-all duration-200 ${
          buka ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <a
          href={wa1}
          target="_blank"
          rel="noopener"
          tabIndex={buka ? 0 : -1}
          aria-label="Chat WhatsApp 1"
          title="WhatsApp 1"
          className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-ink-950/20 transition-transform hover:-translate-y-0.5"
        >
          <IkonWa />
        </a>
        <a
          href={wa2}
          target="_blank"
          rel="noopener"
          tabIndex={buka ? 0 : -1}
          aria-label="Chat WhatsApp 2"
          title="WhatsApp 2"
          className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-ink-950/20 transition-transform hover:-translate-y-0.5"
        >
          <IkonWa />
        </a>
        <button
          type="button"
          tabIndex={buka ? 0 : -1}
          onClick={() => {
            setBuka(false);
            setChat(true);
          }}
          aria-label="Buka chat di situs"
          title="Chat konsultasi"
          className="grid size-12 place-items-center rounded-full bg-ink-950 text-white shadow-lg shadow-ink-950/20 transition-transform hover:-translate-y-0.5"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.6-4.9A8.4 8.4 0 1 1 21 11.5Z" />
          </svg>
        </button>
      </div>

      <button
        type="button"
        onClick={() => (chat ? setChat(false) : setBuka((v) => !v))}
        aria-expanded={buka || chat}
        aria-label={buka || chat ? "Tutup semua chat" : "Buka pilihan chat"}
        className={`grid size-14 place-items-center rounded-full text-white shadow-xl shadow-ink-950/25 transition-colors hover:-translate-y-0.5 active:scale-95 ${
          buka || chat ? "bg-ink-800" : "bg-ink-950"
        }`}
      >
        {buka || chat ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 20.5l1.6-4.9A8.4 8.4 0 1 1 21 11.5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
