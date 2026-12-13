"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string };

/**
 * Carousel kartu promo XL HOME: scroll-snap (geser manual HP) + autoplay desktop
 * yang berhenti setelah interaksi pertama. Reduced-motion → autoplay mati.
 * ponytail: tanpa library. Tambah library kalau butuh fade cross-fade.
 */
export default function PromoCarousel({ slides }: { slides: Slide[] }) {
  const [aktif, setAktif] = useState(0);
  const bekas = useRef<HTMLDivElement>(null);
  const interaksi = useRef(false);

  // Geser pakai mouse di desktop: drag gambar jadi dragstart, bukan geser kartu.
  const drag = useRef<{ x: number; left: number } | null>(null);
  const gerak = (e: React.PointerEvent) => {
    if (!drag.current || !bekas.current) return;
    bekas.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };

  // Scroll horizontal langsung — scrollIntoView memindah halaman & jalan lewat Lenis, bikin macet.
  const ke = useCallback((i: number) => {
    const box = bekas.current;
    const el = box?.children[i] as HTMLElement | undefined;
    if (box && el) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hanyaSentuh = window.matchMedia("(pointer: coarse)").matches;
    if (kurangiGerak || hanyaSentuh) return;
    const t = setInterval(() => {
      setAktif((i) => {
        const n = (i + 1) % slides.length;
        ke(n);
        return n;
      });
    }, 6000);
    return () => clearInterval(t);
  }, [slides.length, ke]);

  // Sinkron titik navigasi dengan posisi scroll (swipe manual).
  useEffect(() => {
    const box = bekas.current;
    if (!box) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setAktif(Number((e.target as HTMLElement).dataset.i));
      },
      { root: box, threshold: 0.6 },
    );
    Array.from(box.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Promo dan penghargaan XL HOME">
      <div
        ref={bekas}
        data-lenis-prevent
        onPointerDown={(e) => {
          interaksi.current = true;
          if (e.pointerType !== "touch" && bekas.current) drag.current = { x: e.clientX, left: bekas.current.scrollLeft };
        }}
        onPointerMove={gerak}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
        onDragStart={(e) => e.preventDefault()}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:snap-none"
      >
        {slides.map((s, i) => (
          <figure
            key={s.src}
            data-i={i}
            aria-hidden={i !== aktif}
            className="w-[min(78vw,320px)] shrink-0 snap-center overflow-hidden rounded-2xl border border-ink-950/10 bg-white shadow-sm"
          >
            <div className="aspect-square bg-ink-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                alt={s.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
                className="size-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-[12.5px] leading-snug text-ink-500">{s.alt}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Pilih promo">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === aktif}
            aria-label={`Promo ${i + 1}`}
            onClick={() => {
              interaksi.current = true;
              ke(i);
            }}
            className={`size-2 rounded-full transition-colors ${i === aktif ? "bg-xl-teal" : "bg-ink-950/20 hover:bg-ink-950/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
