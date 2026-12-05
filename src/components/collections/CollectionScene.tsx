"use client";

import { useCollectionStore } from "@/hooks/useCollection";

export function CollectionScene({ children }: { children: React.ReactNode }) {
  const collection = useCollectionStore((state) => state.collection);

  return (
    <section
      className="bagverse-stage relative h-[100dvh] w-full overflow-hidden"
      style={{
        ["--stage-primary" as string]: collection.palette.primary,
        ["--stage-secondary" as string]: collection.palette.secondary,
        ["--stage-accent" as string]: collection.palette.accent,
        ["--stage-text" as string]: collection.palette.text,
        ["--stage-muted" as string]: collection.palette.muted,
        ["--stage-floor" as string]: collection.palette.floor,
        ["--stage-glow" as string]: collection.palette.glow,
        background: `
          radial-gradient(ellipse 70% 55% at 70% 35%, ${collection.palette.glow}, transparent 60%),
          linear-gradient(160deg, ${collection.palette.secondary} 0%, ${collection.palette.primary} 48%, ${collection.palette.floor} 100%)
        `,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, ${collection.palette.accent}22, transparent 45%),
            radial-gradient(circle at 80% 70%, ${collection.palette.secondary}55, transparent 50%)
          `,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] opacity-80"
        style={{
          background: `linear-gradient(to top, ${collection.palette.floor}, transparent)`,
        }}
        aria-hidden
      />
      <p
        className="pointer-events-none absolute top-[18%] right-[-2%] hidden select-none font-display text-[18vw] leading-none tracking-[-0.04em] opacity-[0.06] md:block"
        style={{ color: collection.palette.text }}
        aria-hidden
      >
        {collection.number}
      </p>
      {children}
    </section>
  );
}
