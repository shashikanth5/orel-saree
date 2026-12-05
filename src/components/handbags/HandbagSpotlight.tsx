"use client";

import { X } from "lucide-react";
import { HandbagDetails } from "@/components/handbags/HandbagDetails";
import { ImageFallback } from "@/components/common/ImageFallback";
import { useCollectionStore } from "@/hooks/useCollection";
import { cn } from "@/lib/cn";

export function HandbagSpotlight() {
  const spotlight = useCollectionStore((state) => state.spotlight);
  const collection = useCollectionStore((state) => state.collection);
  const closeSpotlight = useCollectionStore((state) => state.closeSpotlight);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] grid place-items-center bg-black/72 backdrop-blur-[2px] transition-opacity duration-300",
        spotlight ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!spotlight}
    >
      {spotlight && (
        <div className="relative mx-auto w-[min(92vw,760px)] px-4">
          <button
            type="button"
            onClick={closeSpotlight}
            className="absolute top-0 right-0 z-10 inline-flex items-center gap-2 px-3 py-2 eyebrow text-white/80"
            aria-label="Back to collection"
          >
            <X size={16} /> Close
          </button>
          <div className="relative mx-auto aspect-square max-w-[520px]">
            <div className="absolute inset-[12%] rounded-full blur-3xl" style={{ background: collection.palette.glow }} />
            <ImageFallback
              src={collection.bag}
              alt={`${collection.name} spotlight`}
              fill
              sizes="520px"
              quality={75}
              priority
              className="object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
            />
            <HandbagDetails details={collection.details} color={collection.palette.accent} />
          </div>
          <div className="mt-6 text-center">
            <p className="eyebrow" style={{ color: collection.palette.accent }}>
              {collection.number} / {collection.name}
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-[0.08em] text-white md:text-4xl">Material Study</h2>
          </div>
        </div>
      )}
    </div>
  );
}
