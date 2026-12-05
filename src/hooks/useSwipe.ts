"use client";

import { useEffect, useRef } from "react";

interface SwipeOptions {
  onLeft?: () => void;
  onRight?: () => void;
  threshold?: number;
  enabled?: boolean;
}

export function useSwipe(target: React.RefObject<HTMLElement | null>, options: SwipeOptions) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const { onLeft, onRight, threshold = 48, enabled = true } = options;

  useEffect(() => {
    const node = target.current;
    if (!node || !enabled) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      start.current = { x: event.clientX, y: event.clientY };
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) onLeft?.();
      else onRight?.();
    };

    node.addEventListener("pointerdown", onPointerDown);
    node.addEventListener("pointerup", onPointerUp);
    node.addEventListener("pointercancel", () => {
      start.current = null;
    });

    return () => {
      node.removeEventListener("pointerdown", onPointerDown);
      node.removeEventListener("pointerup", onPointerUp);
    };
  }, [target, onLeft, onRight, threshold, enabled]);
}
