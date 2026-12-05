import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/data/collections";
import { Header } from "@/components/navigation/Header";

export const metadata: Metadata = {
  title: "Campaign",
};

export default function CampaignPage() {
  return (
    <main className="min-h-[100dvh] overflow-y-auto bg-[#0c0a09] text-ivory">
      <Header tone="light" />
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-24 md:px-8">
        <p className="eyebrow text-champagne">Campaign</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl tracking-[0.05em] md:text-6xl">
          The Art of Carrying Luxury
        </h1>
        <p className="mt-6 max-w-2xl text-white/65">
          Six collections. Six atmospheres. Navigate the interactive runway to experience each world in full.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href="/"
              className="group relative overflow-hidden border border-white/10"
              style={{ background: `linear-gradient(160deg, ${collection.palette.secondary}, ${collection.palette.primary})` }}
            >
              <div className="aspect-[4/5] p-5">
                <p className="eyebrow" style={{ color: collection.palette.accent }}>
                  {collection.number}
                </p>
                <h2 className="mt-3 font-display text-3xl tracking-[0.06em]" style={{ color: collection.palette.text }}>
                  {collection.name}
                </h2>
                <p className="mt-3 text-sm" style={{ color: collection.palette.muted }}>
                  {collection.headline}
                </p>
                <p className="mt-8 text-xs tracking-[0.2em] uppercase opacity-70" style={{ color: collection.palette.text }}>
                  View on runway →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
