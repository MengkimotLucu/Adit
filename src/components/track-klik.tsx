"use client";

import { useEffect } from "react";

/** Satu pendengar untuk semua klik WhatsApp dan submit form. Tidak perlu ubah tiap tombol. */
export default function TrackKlik() {
  useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (!gtag) return;

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (!/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) return;
      const teks = (a.textContent ?? "").trim().slice(0, 60);
      gtag("event", "wa_click", { link_text: teks, page_path: window.location.pathname });
    };

    const onSubmit = (e: Event) => {
      const form = (e.target as HTMLElement | null)?.closest?.("form");
      if (!form) return;
      gtag("event", "form_submit", { form_id: form.getAttribute("name") ?? "cek-coverage", page_path: window.location.pathname });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return null;
}
