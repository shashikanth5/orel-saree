"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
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

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: finishIntro,
      });

      tl.fromTo(".intro-mark", { opacity: 0, letterSpacing: "0.55em", y: 18 }, { opacity: 1, letterSpacing: "0.42em", y: 0, duration: 0.55 })
        .fromTo(".intro-silk", { scaleX: 0, opacity: 0.2 }, { scaleX: 1, opacity: 1, duration: 0.45 }, "-=0.15")
        .fromTo(".intro-line", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.1")
        .to(root.current, { opacity: 0, duration: 0.35, delay: 0.25 });
    }, root);

    return () => ctx.revert();
  }, [finishIntro, introDone]);

  if (introDone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[70] grid place-items-center bg-[#0a0708]">
      <div className="relative px-6 text-center">
        <p className="intro-mark font-display text-4xl tracking-[0.42em] text-[#D4AF70] md:text-5xl">BAGVERSE</p>
        <div className="intro-silk mx-auto mt-6 h-px w-40 origin-left bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent" />
        <p className="intro-line mt-5 font-serif text-sm tracking-[0.28em] text-white/70 uppercase md:text-base">
          The Art of Carrying Luxury
        </p>
      </div>
    </div>
  );
}
