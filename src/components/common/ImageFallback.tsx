"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

interface ImageFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  loading?: "eager" | "lazy";
  style?: React.CSSProperties;
}

export function ImageFallback({
  src,
  alt,
  className,
  fill,
  width,
  height,
  sizes,
  priority,
  quality = 70,
  loading,
  style,
}: ImageFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn("grid place-items-center bg-black/20 text-[10px] tracking-[0.2em] uppercase text-white/50", className)}
        style={style}
        aria-hidden
      >
        Image unavailable
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      quality={quality}
      loading={priority ? undefined : loading ?? "lazy"}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}
