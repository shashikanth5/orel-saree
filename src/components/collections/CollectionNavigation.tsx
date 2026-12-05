"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCollectionStore } from "@/hooks/useCollection";
import { COLLECTION_COUNT } from "@/data/collections";

export function CollectionNavigation() {
  const collection = useCollectionStore((state) => state.collection);
  const index = useCollectionStore((state) => state.index);
  const next = useCollectionStore((state) => state.next);
  const prev = useCollectionStore((state) => state.prev);
  const transitioning = useCollectionStore((state) => state.transitioning);
  const spotlight = useCollectionStore((state) => state.spotlight);

  return (
    <div className="pointer-events-auto flex items-center gap-3">
      <button
        type="button"
        aria-label="Previous collection"
        disabled={transitioning || spotlight}
        onClick={prev}
        className="grid h-10 w-10 place-items-center border border-white/20 text-white/85 transition hover:border-white/50 disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>
      <p className="min-w-[4.5rem] text-center eyebrow" style={{ color: collection.palette.muted }}>
        {String(index + 1).padStart(2, "0")} / {String(COLLECTION_COUNT).padStart(2, "0")}
      </p>
      <button
        type="button"
        aria-label="Next collection"
        disabled={transitioning || spotlight}
        onClick={next}
        className="grid h-10 w-10 place-items-center border border-white/20 text-white/85 transition hover:border-white/50 disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
