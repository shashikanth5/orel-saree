import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/navigation/Header";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function StoryPage() {
  return (
    <main className="min-h-[100dvh] overflow-y-auto bg-[#140b0e] text-ivory">
      <Header tone="light" />
      <div className="mx-auto max-w-4xl px-6 pt-28 pb-24 md:px-8">
        <p className="eyebrow text-champagne">Our Story</p>
        <h1 className="mt-4 font-display text-5xl tracking-[0.06em] md:text-6xl">More than a bag.</h1>
        <p className="mt-4 font-serif text-2xl italic text-white/70">A statement.</p>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-white/70 md:text-lg">
          <p>
            BAGVERSE is a cinematic house of handbags — six worlds, six muses, six statements. Each collection is
            composed as a fashion film still: one model, one matching bag, one carefully lit environment.
          </p>
          <p>
            We believe luxury is not noise. It is proportion, silence, leather grain, and the confidence of a silhouette
            that does not need to shout.
          </p>
          <p>
            This campaign — <span className="text-champagne">The Art of Carrying Luxury</span> — invites you to move
            through the runway horizontally, as if walking a private showroom of worlds.
          </p>
        </div>
        <Link href="/" className="mt-12 inline-block border border-champagne/50 px-6 py-3 eyebrow text-champagne">
          Enter the runway
        </Link>
      </div>
    </main>
  );
}
