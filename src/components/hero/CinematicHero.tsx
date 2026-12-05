"use client";

import dynamic from "next/dynamic";
import { IntroAnimation } from "@/components/animations/IntroAnimation";
import { CollectionManager } from "@/components/collections/CollectionManager";
import { Header } from "@/components/navigation/Header";

const HandbagSpotlight = dynamic(
  () => import("@/components/handbags/HandbagSpotlight").then((mod) => mod.HandbagSpotlight),
  { ssr: false },
);

export function CinematicHero() {
  return (
    <main className="runway-lock relative h-[100dvh] w-full overflow-hidden">
      <IntroAnimation />
      <Header tone="light" />
      <CollectionManager />
      <HandbagSpotlight />
    </main>
  );
}
