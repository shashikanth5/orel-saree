"use client";

import { forwardRef, useEffect, useRef } from "react";
import { ImageFallback } from "@/components/common/ImageFallback";
import { cn } from "@/lib/cn";
import type { Collection } from "@/types/collection";

export const HandbagPresentation = forwardRef<
  HTMLButtonElement,
  { collection: Collection; onOpen: () => void; className?: string }
>(function HandbagPresentation({ collection, onOpen, className }, ref) {
  const parallax = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = parallax.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 14;
        const y = (event.clientY / window.innerHeight - 0.5) * 10;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, [collection.id]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Inspect ${collection.name} handbag`}
      className={cn("group relative mx-auto block w-[58%] max-w-[340px] md:w-full md:max-w-[380px]", className)}
    >
      <div ref={parallax} className="bag-float relative aspect-square w-full will-change-transform">
        <div
          className="absolute inset-[8%] rounded-[28%] opacity-70 blur-2xl"
          style={{ background: `radial-gradient(circle, ${collection.palette.glow}, transparent 70%)` }}
        />
        <ImageFallback
          src={collection.bag}
          alt={`${collection.name} handbag`}
          fill
          priority
          quality={68}
          sizes="(max-width: 768px) 45vw, 360px"
          className="object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.45)] transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <span className="mt-3 block text-center eyebrow opacity-55" style={{ color: collection.palette.text }}>
        Click to inspect
      </span>
    </button>
  );
});
