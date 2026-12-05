"use client";

import { forwardRef } from "react";
import { ImageFallback } from "@/components/common/ImageFallback";
import type { Collection } from "@/types/collection";

export const ModelPresentation = forwardRef<HTMLDivElement, { collection: Collection; dimmed?: boolean }>(
  function ModelPresentation({ collection, dimmed }, ref) {
    return (
      <div
        ref={ref}
        className="relative mx-auto h-full w-full max-w-[520px]"
        style={{ opacity: dimmed ? 0.28 : 1, transition: "opacity 0.45s ease" }}
      >
        <div className="relative h-full min-h-[42vh] w-full overflow-hidden lg:min-h-0">
          <ImageFallback
            src={collection.model}
            alt={`${collection.name} campaign model`}
            fill
            priority
            quality={68}
            sizes="(max-width: 1024px) 70vw, 420px"
            className="object-contain object-bottom"
          />
        </div>
        <div className="contact-shadow" />
      </div>
    );
  },
);
