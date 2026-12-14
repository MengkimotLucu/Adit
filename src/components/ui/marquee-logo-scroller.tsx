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
 * Grid logo statis: rata 4 kolom desktop, 2 kolom mobile.
 * Tanpa animasi berjalan supaya setiap logo terbaca penuh.
 */
const MarqueeLogoScroller = React.forwardRef<HTMLDivElement, MarqueeLogoScrollerProps>(
  ({ logos, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5", className)}
        {...props}
      >
        {logos.map((logo, index) => (
          <div
            key={index}
            className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-ink-950/8 bg-white p-4 sm:p-5"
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
    );
  },
);

MarqueeLogoScroller.displayName = "MarqueeLogoScroller";

export { MarqueeLogoScroller };
export type { Logo, MarqueeLogoScrollerProps };
