"use client";

import { useEffect } from "react";

interface KeyboardOptions {
  onNext?: () => void;
  onPrev?: () => void;
  onEscape?: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation(options: KeyboardOptions) {
  const { onNext, onPrev, onEscape, enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext?.();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev?.();
      } else if (event.key === "Escape") {
        onEscape?.();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onNext, onPrev, onEscape, enabled]);
}
