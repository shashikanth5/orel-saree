"use client";

import { useEffect, useState } from "react";
import { IntroAnimation } from "@/components/animations/IntroAnimation";
import { CollectionManager } from "@/components/collections/CollectionManager";
import { HandbagSpotlight } from "@/components/handbags/HandbagSpotlight";
import { Header } from "@/components/navigation/Header";
import { LoadingScreen } from "@/components/common/LoadingScreen";
import { collections } from "@/data/collections";
import { preloadImages } from "@/lib/preload/images";

export function CinematicHero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const first = collections[0];
    void preloadImages([first.model, first.bag, first.fabric]).finally(() => setReady(true));
  }, []);

  if (!ready) return <LoadingScreen />;

  return (
    <main className="runway-lock relative h-[100dvh] w-full overflow-hidden">
      <IntroAnimation />
      <Header tone="light" />
      <CollectionManager />
      <HandbagSpotlight />
    </main>
  );
}
