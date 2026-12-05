"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SilkTransition } from "@/components/animations/SilkTransition";
import { useCollectionStore } from "@/hooks/useCollection";

export function TransitionManager({ stageRef }: { stageRef: React.RefObject<HTMLElement | null> }) {
  const silkRef = useRef<HTMLDivElement>(null);
  const running = useRef(false);
  const transitioning = useCollectionStore((state) => state.transitioning);
  const direction = useCollectionStore((state) => state.direction);
  const collection = useCollectionStore((state) => state.collection);
  const silkReady = useRef(false);

  useEffect(() => {
    if (!transitioning || silkReady.current) return;
    const img = new Image();
    img.decoding = "async";
    img.src = `/_next/image?url=${encodeURIComponent(collection.fabric)}&w=1080&q=60`;
    silkReady.current = true;
  }, [transitioning, collection.fabric]);

  useEffect(() => {
    if (!transitioning || running.current || !stageRef.current) return;

    const { requestIndex, commitPending, setTransitioning } = useCollectionStore.getState();
    if (requestIndex == null) return;

    const stage = stageRef.current;
    const copy = stage.querySelector('[data-layer="copy"]');
    const model = stage.querySelector('[data-layer="model"]');
    const bag = stage.querySelector('[data-layer="bag"]');
    const targets = [copy, model, bag].filter(Boolean);
    const silk = silkRef.current;
    const outgoing = direction;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      commitPending();
      setTransitioning(false);
      return;
    }

    running.current = true;

    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        running.current = false;
        gsap.set(targets, { clearProps: "transform,opacity" });
        setTransitioning(false);
      },
      onInterrupt: () => {
        running.current = false;
        gsap.set(targets, { clearProps: "transform,opacity" });
        setTransitioning(false);
      },
    });

    tl.to(model, { xPercent: outgoing * -30, opacity: 0.1, duration: 0.34 }, 0)
      .to(bag, { xPercent: outgoing * -38, opacity: 0, duration: 0.3 }, 0.06)
      .to(copy, { xPercent: outgoing * -14, opacity: 0, duration: 0.28 }, 0.04);

    if (silk) {
      tl.set(silk, { autoAlpha: 1, xPercent: outgoing > 0 ? -110 : 110 }, 0.16)
        .to(silk, { xPercent: 0, duration: 0.28, ease: "power2.in" }, 0.16)
        .add(() => {
          commitPending();
          gsap.set(targets, { xPercent: outgoing * 36, opacity: 0 });
        })
        .to(silk, { xPercent: outgoing > 0 ? 110 : -110, duration: 0.32, ease: "power2.out" }, "+=0.02")
        .set(silk, { autoAlpha: 0 });
    } else {
      tl.add(() => {
        commitPending();
        gsap.set(targets, { xPercent: outgoing * 36, opacity: 0 });
      }, 0.4);
    }

    tl.to(model, { xPercent: 0, opacity: 1, duration: 0.48 }, "-=0.12")
      .to(bag, { xPercent: 0, opacity: 1, duration: 0.42 }, "-=0.34")
      .to(copy, { xPercent: 0, opacity: 1, duration: 0.4 }, "-=0.3");

    return () => {
      // Do not kill mid-flight on React re-renders caused by commitPending.
      // Only clear the guard if this effect instance is discarded while idle.
      if (!running.current) {
        tl.kill();
      }
    };
  }, [transitioning, direction, stageRef]);

  return <SilkTransition ref={silkRef} fabric={collection.fabric} accent={collection.palette.accent} />;
}
