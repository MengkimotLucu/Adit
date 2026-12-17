"use client";

import { useEffect } from "react";

// Logout otomatis saat tak ada aktivitas. Client-only: cukup untuk sesi admin
// internal; Supabase tetap jadi jaring kalau JS dimatikan.
// ponytail: server-side idle butuh heartbeat + last_activity; tambah kalau admin >1.
const MENIT = Number(process.env.NEXT_PUBLIC_ADMIN_IDLE_MENIT) || 15;

export default function IdleLogout({ keluar }: { keluar: () => Promise<void> }) {
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const reset = () => {
      clearTimeout(t);
      t = setTimeout(() => void keluar(), MENIT * 60_000);
    };
    const ev = ["mousemove", "mousedown", "keydown", "scroll", "touchstart"] as const;
    ev.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      clearTimeout(t);
      ev.forEach((e) => window.removeEventListener(e, reset));
    };
  }, [keluar]);
  return null;
}
