"use client";

import { useEffect } from "react";

type DL = { dataLayer?: Record<string, unknown>[]; gtag?: (...a: unknown[]) => void };

/** Satu pendengar untuk semua klik WhatsApp dan submit form. Tidak perlu ubah tiap tombol. */
export default function TrackKlik() {
  useEffect(() => {
    const kirim = (event: string, data: Record<string, string>) => {
      const w = window as unknown as DL;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event, ...data });
      w.gtag?.("event", event, data);
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (!/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) return;
      kirim("wa_click", { link_text: (a.textContent ?? "").trim().slice(0, 60), page_path: window.location.pathname });
    };

    const onSubmit = (e: Event) => {
      const form = (e.target as HTMLElement | null)?.closest?.("form");
      if (!form) return;
      kirim("form_submit", { form_id: form.getAttribute("name") ?? "cek-coverage", page_path: window.location.pathname });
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
