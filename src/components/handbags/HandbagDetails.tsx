"use client";

import type { DetailCallout } from "@/types/collection";

export function HandbagDetails({ details, color }: { details: DetailCallout[]; color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {details.map((detail) => (
        <div
          key={detail.label}
          className="absolute max-w-[160px]"
          style={{ left: `${detail.x}%`, top: `${detail.y}%`, color }}
        >
          <div className="mb-2 h-px w-10 bg-current opacity-70" />
          <p className="eyebrow text-[0.58rem] leading-relaxed opacity-90">{detail.label}</p>
        </div>
      ))}
    </div>
  );
}
