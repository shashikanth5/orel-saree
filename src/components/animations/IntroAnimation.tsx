"use client";

import { useEffect, useRef } from "react";
import { useCollectionStore } from "@/hooks/useCollection";

export function IntroAnimation() {
  const root = useRef<HTMLDivElement>(null);
  const finishIntro = useCollectionStore((state) => state.finishIntro);
  const introDone = useCollectionStore((state) => state.introDone);

  useEffect(() => {
    if (introDone || !root.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      finishIntro();
      return;
    }

    const node = root.current;
    const frame = window.requestAnimationFrame(() => {
      node.style.opacity = "1";
    });
    const timer = window.setTimeout(() => {
      node.style.opacity = "0";
      window.setTimeout(finishIntro, 280);
    }, 1100);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [finishIntro, introDone]);

  if (introDone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[70] grid place-items-center bg-[#0a0708] transition-opacity duration-300"
      style={{ opacity: 1 }}
    >
      <div className="relative px-6 text-center">
        <p className="font-display text-4xl tracking-[0.42em] text-[#D4AF70] md:text-5xl">BAGVERSE</p>
        <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent" />
        <p className="mt-5 font-serif text-sm tracking-[0.28em] text-white/70 uppercase md:text-base">
          The Art of Carrying Luxury
        </p>
      </div>
    </div>
  );
}
