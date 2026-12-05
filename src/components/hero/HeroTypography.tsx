"use client";

import { forwardRef } from "react";
import type { Collection } from "@/types/collection";

export const HeroTypography = forwardRef<
  HTMLDivElement,
  { collection: Collection; onExplore: () => void }
>(function HeroTypography({ collection, onExplore }, ref) {
  return (
    <div ref={ref} className="relative z-20 max-w-xl">
      <p className="eyebrow" style={{ color: collection.palette.accent }}>
        Collection {collection.number}
      </p>
      <p
        className="mt-2 font-serif text-base tracking-[0.2em] uppercase md:text-lg"
        style={{ color: collection.palette.muted }}
      >
        {collection.name}
      </p>
      <h1
        className="mt-3 font-display text-[clamp(2rem,4.6vw,4.6rem)] leading-[0.94] tracking-[0.04em]"
        style={{ color: collection.palette.text }}
      >
        {collection.headline}
      </h1>
      <p
        className="mt-4 max-w-md text-sm leading-relaxed md:mt-5 md:text-[0.95rem]"
        style={{ color: collection.palette.muted }}
      >
        {collection.description}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
        <button
          type="button"
          onClick={onExplore}
          className="border px-5 py-2.5 eyebrow transition hover:bg-white/10 md:px-6 md:py-3"
          style={{ borderColor: collection.palette.accent, color: collection.palette.text }}
        >
          Explore Collection
        </button>
        <p className="hidden eyebrow text-[0.58rem] md:block" style={{ color: collection.palette.muted }}>
          {collection.atmosphere}
        </p>
      </div>
    </div>
  );
});
