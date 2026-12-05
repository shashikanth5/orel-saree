"use client";

import dynamic from "next/dynamic";
import { HandbagPresentation } from "@/components/handbags/HandbagPresentation";
import { HeroTypography } from "@/components/hero/HeroTypography";
import { ModelPresentation } from "@/components/models/ModelPresentation";
import { useCollectionStore } from "@/hooks/useCollection";

const ParticleSystem = dynamic(
  () => import("@/components/animations/ParticleSystem").then((mod) => mod.ParticleSystem),
  { ssr: false },
);

export function HeroComposition() {
  const collection = useCollectionStore((state) => state.collection);
  const spotlight = useCollectionStore((state) => state.spotlight);
  const openSpotlight = useCollectionStore((state) => state.openSpotlight);
  const introDone = useCollectionStore((state) => state.introDone);

  return (
    <div className="relative z-10 flex h-full w-full flex-col px-5 pb-36 pt-24 lg:block lg:px-0 lg:pb-0 lg:pt-0">
      {introDone && <ParticleSystem collection={collection} layer="back" />}

      <div
        className="relative order-1 min-h-0 flex-1 lg:absolute lg:inset-y-[8%] lg:left-[32%] lg:z-10 lg:w-[36%] lg:flex-none"
        data-layer="model"
      >
        <ModelPresentation collection={collection} dimmed={spotlight} />
      </div>

      <div
        className="order-2 mt-3 shrink-0 lg:absolute lg:top-[20%] lg:left-[5%] lg:z-20 lg:mt-0 lg:w-[30%] lg:max-w-[460px]"
        data-layer="copy"
      >
        <HeroTypography collection={collection} onExplore={openSpotlight} />
      </div>

      <div
        className="order-3 mt-4 shrink-0 self-center lg:absolute lg:top-[16%] lg:right-[4%] lg:z-20 lg:mt-0 lg:w-[28%] lg:max-w-[400px] lg:self-auto"
        data-layer="bag"
      >
        <HandbagPresentation
          collection={collection}
          onOpen={openSpotlight}
          className="w-[48vw] max-w-[220px] lg:w-full lg:max-w-none"
        />
      </div>

      {introDone && <ParticleSystem collection={collection} layer="fore" />}
    </div>
  );
}
