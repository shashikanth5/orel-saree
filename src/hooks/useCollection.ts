"use client";

import { create } from "zustand";
import { COLLECTION_COUNT, getCollection } from "@/data/collections";
import type { Collection } from "@/types/collection";

interface CollectionState {
  index: number;
  transitioning: boolean;
  spotlight: boolean;
  introDone: boolean;
  direction: 1 | -1;
  collection: Collection;
  requestIndex: number | null;
  setIndex: (index: number, direction?: 1 | -1) => void;
  next: () => void;
  prev: () => void;
  commitPending: () => void;
  setTransitioning: (value: boolean) => void;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  finishIntro: () => void;
}

function wrap(index: number) {
  return ((index % COLLECTION_COUNT) + COLLECTION_COUNT) % COLLECTION_COUNT;
}

export const useCollectionStore = create<CollectionState>((set, get) => ({
  index: 0,
  transitioning: false,
  spotlight: false,
  introDone: false,
  direction: 1,
  collection: getCollection(0),
  requestIndex: null,
  setIndex: (index, direction = 1) => {
    if (get().transitioning || get().spotlight) return;
    const next = wrap(index);
    if (next === get().index) return;
    set({
      requestIndex: next,
      direction,
      transitioning: true,
    });
  },
  next: () => get().setIndex(get().index + 1, 1),
  prev: () => get().setIndex(get().index - 1, -1),
  commitPending: () => {
    const pending = get().requestIndex;
    if (pending == null) return;
    set({
      index: pending,
      collection: getCollection(pending),
      requestIndex: null,
    });
  },
  setTransitioning: (transitioning) => set({ transitioning }),
  openSpotlight: () => {
    if (get().transitioning) return;
    set({ spotlight: true });
  },
  closeSpotlight: () => set({ spotlight: false }),
  finishIntro: () => set({ introDone: true }),
}));

export function useCollection() {
  return useCollectionStore();
}
