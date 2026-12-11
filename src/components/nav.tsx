"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site, wa } from "@/lib/site";

const NAV = [
  { href: "/harga", label: "Harga" },
  { href: "/coverage", label: "Area" },
  { href: "/wilayah", label: "Wilayah" },
  { href: "/faq", label: "FAQ" },
  { href: "/tentang", label: "Sales" },
] as const;

export default function Nav() {
  const [kecil, setKecil] = useState(false);
  const path = usePathname();
  const router = useRouter();
  // Menu mobile tertutup saat rute berganti tanpa setState di dalam effect.
  const [bukaUntuk, setBukaUntuk] = useState<string | null>(null);
  const buka = bukaUntuk === path;

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setKecil(window.scrollY > 20);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    for (const href of new Set([...NAV.map((n) => n.href), "/"])) router.prefetch(href);
  }, [router]);

  return (
    <header
      data-nav
      data-kecil={kecil ? "true" : "false"}
      className={`sticky top-0 z-40 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${kecil ? "px-3 pt-2" : "px-0 pt-0"}`}
    >
      <div
        className={`mx-auto flex w-full items-center gap-(--nav-gap) px-(--nav-px) transition-[background-color,border-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          kecil
            ? "max-w-[52rem] rounded-full border border-ink-950/8 bg-paper/85 shadow-[0_8px_30px_-12px_rgba(15,42,85,0.25)] backdrop-blur-xl"
            : "max-w-6xl rounded-none border border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 py-(--nav-py)" aria-label="XL Home Bandung">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/xl-home.svg"
            alt="XL Home"
            className="h-(--nav-logo) w-auto transition-[height] duration-500"
            width={248}
            height={72}
          />
          <span className="h-4 w-px bg-ink-950/15" aria-hidden />
          <span className="text-(length:--nav-label) font-medium text-ink-700 transition-[font-size] duration-500">
            Bandung
          </span>
        </Link>

        <nav className="hidden items-center gap-(--nav-gap) md:flex" aria-label="Navigasi utama">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path === n.href ? "page" : undefined}
              className="text-sm text-ink-700 transition-colors hover:text-ink-950 aria-[current=page]:font-semibold aria-[current=page]:text-ink-950"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={wa(site.wa1, "Halo, mau cek coverage XL Home di Bandung.")}
          target="_blank"
          rel="noopener"
          className="ml-auto hidden shrink-0 items-center rounded-lg bg-ink-950 px-(--nav-btn-x) py-(--nav-btn-y) text-(length:--nav-btn-font) font-semibold text-white transition-[padding,font-size,background-color] duration-500 hover:bg-ink-800 sm:flex"
        >
          WhatsApp
        </a>

        <button
          type="button"
          onClick={() => setBukaUntuk(buka ? null : path)}
          aria-expanded={buka}
          aria-label={buka ? "Tutup menu" : "Buka menu"}
          className="ml-auto grid size-10 shrink-0 place-items-center rounded-lg text-ink-950 sm:ml-0 md:hidden"
        >
          {buka ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {buka && (
        <nav className="border-t border-ink-950/8 bg-paper px-5 py-3 md:hidden" aria-label="Navigasi mobile">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setBukaUntuk(null)}
              aria-current={path === n.href ? "page" : undefined}
              className="block rounded-lg px-2 py-3 text-sm text-ink-800 hover:bg-ink-950/5 aria-[current=page]:font-semibold aria-[current=page]:text-ink-950"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={wa(site.wa1, "Halo, mau cek coverage XL Home di Bandung.")}
            target="_blank"
            rel="noopener"
            className="mt-2 block rounded-lg bg-ink-950 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
