"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-ink px-6 text-center text-ivory">
      <div>
        <p className="font-display text-4xl tracking-[0.12em]">Something interrupted the show</p>
        <button type="button" onClick={reset} className="mt-8 border border-champagne/40 px-5 py-3 eyebrow text-champagne">
          Try again
        </button>
      </div>
    </main>
  );
}
