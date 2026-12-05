"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { CollectionNavigation } from "@/components/collections/CollectionNavigation";
import { CollectionScene } from "@/components/collections/CollectionScene";
import { CollectionSelector } from "@/components/collections/CollectionSelector";
import { HeroComposition } from "@/components/hero/HeroComposition";
import { COLLECTION_COUNT, getCollection } from "@/data/collections";
import { useCollectionStore } from "@/hooks/useCollection";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { useSwipe } from "@/hooks/useSwipe";
import { idlePreload } from "@/lib/preload/images";

const TransitionManager = dynamic(
  () => import("@/components/animations/TransitionManager").then((mod) => mod.TransitionManager),
  { ssr: false },
);

export function CollectionManager() {
  const stageRef = useRef<HTMLElement | null>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const index = useCollectionStore((state) => state.index);
  const collection = useCollectionStore((state) => state.collection);
  const next = useCollectionStore((state) => state.next);
  const prev = useCollectionStore((state) => state.prev);
  const closeSpotlight = useCollectionStore((state) => state.closeSpotlight);
  const spotlight = useCollectionStore((state) => state.spotlight);
  const transitioning = useCollectionStore((state) => state.transitioning);
  const introDone = useCollectionStore((state) => state.introDone);

  useKeyboardNavigation({
    onNext: next,
    onPrev: prev,
    onEscape: closeSpotlight,
    enabled: introDone,
  });

  useSwipe(dragRef, {
    onLeft: next,
    onRight: prev,
    enabled: introDone && !spotlight && !transitioning,
  });

  useEffect(() => {
    if (!introDone) return;
    const adjacent = [getCollection(index - 1), getCollection(index + 1)];
    idlePreload(adjacent.flatMap((item) => [item.model, item.bag]), 750);
  }, [index, introDone]);

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (!introDone || spotlight || transitioning) return;
      if (Math.abs(event.deltaX) < 40 && Math.abs(event.deltaY) < 40) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        if (event.deltaX > 0) next();
        else prev();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [introDone, spotlight, transitioning, next, prev]);

  return (
    <CollectionScene>
      <div
        ref={(node) => {
          stageRef.current = node;
        }}
        className="absolute inset-0"
      >
        <div ref={dragRef} className="absolute inset-0 touch-pan-y">
          <HeroComposition />
        </div>
        <TransitionManager stageRef={stageRef} />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 bg-gradient-to-t from-black/45 via-black/15 to-transparent px-4 pt-16 pb-4 md:px-8 md:pb-6">
        <div className="mb-3 h-px w-full overflow-hidden bg-white/15">
          <div
            className="progress-line h-full bg-[color:var(--stage-accent)] transition-[width] duration-500"
            style={{ width: `${((index + 1) / COLLECTION_COUNT) * 100}%` }}
          />
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="pointer-events-none hidden min-w-[140px] sm:block">
            <p className="eyebrow" style={{ color: collection.palette.accent }}>
              {collection.number} · {collection.name}
            </p>
            <p className="mt-2 text-[0.62rem] tracking-[0.24em] uppercase opacity-55" style={{ color: collection.palette.text }}>
              Drag to explore
            </p>
          </div>
          <div className="flex flex-1 justify-center">
            <CollectionSelector />
          </div>
          <div className="flex min-w-[140px] justify-end">
            <CollectionNavigation />
          </div>
        </div>
      </div>
    </CollectionScene>
  );
}
