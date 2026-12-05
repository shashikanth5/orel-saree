"use client";

import { forwardRef } from "react";
import { ImageFallback } from "@/components/common/ImageFallback";

export const SilkTransition = forwardRef<HTMLDivElement, { fabric: string; accent: string }>(
  function SilkTransition({ fabric, accent }, ref) {
    return (
      <div
        ref={ref}
        className="pointer-events-none absolute inset-y-0 left-0 z-40 w-[140%] -translate-x-[110%] opacity-0"
        aria-hidden
      >
        <div className="relative h-full w-full overflow-hidden" style={{ clipPath: "polygon(8% 0, 100% 0, 92% 100%, 0 100%)" }}>
          <ImageFallback src={fabric} alt="" fill sizes="100vw" className="object-cover opacity-90" />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}55, transparent)` }}
          />
        </div>
      </div>
    );
  },
);
