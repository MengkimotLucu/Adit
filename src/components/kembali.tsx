import Link from "next/link";

/** Tombol kembali ke beranda. Satu komponen supaya semua halaman konsisten. */
export default function Kembali({ label = "Beranda", gelap = false }: { label?: string; gelap?: boolean }) {
  return (
    <Link
      href="/"
      className={`mb-8 inline-flex items-center gap-1.5 text-sm transition-colors ${
        gelap ? "text-white/60 hover:text-white" : "text-ink-500 hover:text-ink-950"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      {label}
    </Link>
  );
}
