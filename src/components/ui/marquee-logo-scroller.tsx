import React from "react";
import { cn } from "@/lib/utils";

interface Logo {
  src: string;
  alt: string;
  gradient: { from: string; via: string; to: string };
}

interface MarqueeLogoScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
  logos: Logo[];
  speed?: "normal" | "slow" | "fast";
}

/**
 * Marquee logo berjalan: salinan kedua menempel tepat di belakang salinan pertama,
 * jadi setelah logo terakhir langsung logo pertama lagi tanpa jeda (loop infinite).
 * Kartu persegi kecil (size-28/32) supaya logo terbaca penuh, tidak melebar.
 * ponytail: animasi CSS ditanam di sini supaya tak perlu ubah globals.css.
 */
const MarqueeLogoScroller = React.forwardRef<HTMLDivElement, MarqueeLogoScrollerProps>(
  ({ logos, speed = "slow", className, ...props }, ref) => {
    const animationDuration = { normal: "40s", slow: "26s", fast: "18s" }[speed];

    return (
      <>
        <style>{`
          @keyframes marquee {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(-50%, 0, 0); }
          }
        `}</style>

        <div
          ref={ref}
          className={cn("w-full overflow-hidden", className)}
          style={{ maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)" }}
          {...props}
        >
          <div
            className="flex w-max items-center gap-4 hover:[animation-play-state:paused]"
            style={{ animation: `marquee ${animationDuration} linear infinite` }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                aria-hidden={index >= logos.length}
                className="group relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-ink-950/8 bg-white p-3 sm:size-28 sm:p-4"
              >
                <div
                  style={{ "--from": logo.gradient.from, "--via": logo.gradient.via, "--to": logo.gradient.to } as React.CSSProperties}
                  className="absolute inset-0 scale-150 bg-gradient-to-br from-[var(--from)] via-[var(--via)] to-[var(--to)] opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.alt} loading="lazy" className="relative h-full w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </>
    );
  },
);

MarqueeLogoScroller.displayName = "MarqueeLogoScroller";

export { MarqueeLogoScroller };
export type { Logo, MarqueeLogoScrollerProps };
