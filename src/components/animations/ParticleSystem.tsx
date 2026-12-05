"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";
import type { Collection, ParticleConfig } from "@/types/collection";

function ParticleShape({ particle, accent }: { particle: ParticleConfig; accent: string }) {
  const style = {
    left: `${particle.x}%`,
    top: `${particle.y}%`,
    opacity: particle.opacity,
    ["--drift" as string]: `${particle.drift}px`,
    ["--spin" as string]: `${particle.rotate}deg`,
    ["--duration" as string]: `${particle.speed}s`,
    ["--delay" as string]: `${particle.delay}s`,
    transform: `scale(${particle.scale})`,
  } as React.CSSProperties;

  const base = cn(
    "pointer-events-none absolute will-change-transform",
    particle.kind === "petal" || particle.kind === "leaf" ? "particle-fall" : "particle-drift",
  );

  if (particle.kind === "petal") {
    return (
      <span className={base} style={style} aria-hidden>
        <span
          className="block h-5 w-3 rounded-[60%_40%_60%_40%] blur-[0.2px]"
          style={{ background: `linear-gradient(135deg, ${accent}, transparent)` }}
        />
      </span>
    );
  }

  if (particle.kind === "leaf") {
    return (
      <span className={base} style={style} aria-hidden>
        <span
          className="block h-6 w-3 rounded-[10%_90%_10%_90%] blur-[0.2px]"
          style={{ background: `linear-gradient(160deg, ${accent}, transparent)` }}
        />
      </span>
    );
  }

  if (particle.kind === "pearl") {
    return (
      <span className={base} style={style} aria-hidden>
        <span className="block h-2.5 w-2.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.35)]" />
      </span>
    );
  }

  if (particle.kind === "metal") {
    return (
      <span className={base} style={style} aria-hidden>
        <span
          className="block h-1.5 w-8 rounded-full"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />
      </span>
    );
  }

  if (particle.kind === "feather") {
    return (
      <span className={base} style={style} aria-hidden>
        <span className="block h-10 w-2 rounded-full bg-white/25 blur-[0.5px]" />
      </span>
    );
  }

  return (
    <span className={base} style={style} aria-hidden>
      <span
        className="block h-16 w-24 rounded-[40%] opacity-80 blur-[1px]"
        style={{ background: `linear-gradient(120deg, ${accent}55, transparent)` }}
      />
    </span>
  );
}

export function ParticleSystem({ collection, layer }: { collection: Collection; layer: "back" | "fore" }) {
  const items = useMemo(
    () => collection.particles.filter((particle) => particle.depth === layer),
    [collection, layer],
  );

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", layer === "fore" ? "z-30" : "z-[5]")} aria-hidden>
      {items.map((particle) => (
        <ParticleShape key={`${collection.id}-${particle.id}`} particle={particle} accent={collection.palette.accent} />
      ))}
    </div>
  );
}
