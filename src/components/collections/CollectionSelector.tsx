"use client";

import Image from "next/image";
import { collections } from "@/data/collections";
import { useCollectionStore } from "@/hooks/useCollection";
import { cn } from "@/lib/cn";

export function CollectionSelector() {
  const index = useCollectionStore((state) => state.index);
  const setIndex = useCollectionStore((state) => state.setIndex);
  const transitioning = useCollectionStore((state) => state.transitioning);
  const spotlight = useCollectionStore((state) => state.spotlight);
  const collection = useCollectionStore((state) => state.collection);

  return (
    <div className="pointer-events-auto flex items-end gap-2 md:gap-3" role="tablist" aria-label="Collections">
      {collections.map((item, itemIndex) => {
        const active = itemIndex === index;
        const nearby = Math.abs(itemIndex - index) <= 1;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={item.name}
            disabled={transitioning || spotlight}
            onClick={() => setIndex(itemIndex, itemIndex > index ? 1 : -1)}
            className={cn(
              "relative overflow-hidden border transition duration-300",
              active
                ? "h-14 w-14 border-[color:var(--stage-accent)] md:h-16 md:w-16"
                : "h-11 w-11 border-white/15 opacity-70 hover:opacity-100 md:h-12 md:w-12",
            )}
            style={active ? { boxShadow: `0 0 0 1px ${collection.palette.accent}` } : undefined}
          >
            <Image
              src={item.thumb}
              alt=""
              fill
              sizes="64px"
              quality={45}
              priority={active}
              loading={nearby ? "eager" : "lazy"}
              className="object-cover"
            />
          </button>
        );
      })}
    </div>
  );
}
