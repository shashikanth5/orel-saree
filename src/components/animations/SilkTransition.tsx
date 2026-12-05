"use client";

import { forwardRef } from "react";

export const SilkTransition = forwardRef<HTMLDivElement, { fabric: string; accent: string }>(
  function SilkTransition({ fabric, accent }, ref) {
    return (
      <div
        ref={ref}
        className="pointer-events-none absolute inset-y-0 left-0 z-40 w-[140%] -translate-x-[110%] opacity-0"
        aria-hidden
      >
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            clipPath: "polygon(8% 0, 100% 0, 92% 100%, 0 100%)",
            background: `
              linear-gradient(105deg, ${accent}33 0%, transparent 35%, ${accent}22 70%, transparent 100%),
              linear-gradient(90deg, #1a1012 0%, #2a181c 40%, #1a1012 100%)
            `,
          }}
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `url(${fabric})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "saturate(0.85) brightness(0.85)",
            }}
          />
          <div
            className="absolute inset-0 mix-blend-soft-light"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}55, transparent)` }}
          />
        </div>
      </div>
    );
  },
);
