"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Satu instance Lenis disambungkan ke ScrollTrigger. Reduced-motion: tampilkan semua, tanpa animasi.
export default function Smooth() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set("[data-reveal]", { opacity: 1, y: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    // Lenis membajak wheel/drag. Beri jalan: carousel geser, elemen [data-lenis-prevent],
    // dan scroll-di-dalam (modal/panel lebih tinggi dari layar) tetap native.
    const lenis = new Lenis({
      duration: 1.05,
      lerp: 0.11,
      gestureOrientation: "vertical",
      prevent: (node) =>
        node.hasAttribute?.("data-lenis-prevent") ||
        (node.scrollWidth > node.clientWidth && node.scrollHeight <= node.clientHeight) ||
        node.dataset.scrollPane === "true",
    });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
