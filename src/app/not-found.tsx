import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100dvh] place-items-center bg-ink px-6 text-center text-ivory">
      <div>
        <p className="font-display text-5xl tracking-[0.3em] text-champagne">404</p>
        <p className="mt-4 text-white/60">This world is not on the runway.</p>
        <Link href="/" className="mt-8 inline-block border border-white/25 px-5 py-3 eyebrow">
          Return to BAGVERSE
        </Link>
      </div>
    </main>
  );
}
