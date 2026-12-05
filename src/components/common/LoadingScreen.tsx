"use client";

export function LoadingScreen({ label = "Preparing the runway" }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-ink">
      <div className="text-center">
        <p className="font-display text-3xl tracking-[0.35em] text-champagne">BAGVERSE</p>
        <p className="mt-4 eyebrow text-white/45">{label}</p>
      </div>
    </div>
  );
}
