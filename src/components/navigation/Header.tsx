"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";

export function Header({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const light = tone === "light";

  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between px-5 pt-5 md:px-8 md:pt-7">
        <Link
          href="/"
          className={cn(
            "pointer-events-auto font-display text-[1.35rem] tracking-[0.42em] md:text-[1.55rem]",
            light ? "text-white" : "text-ink",
          )}
        >
          BAGVERSE
        </Link>
        <nav className="pointer-events-auto hidden items-center gap-8 md:flex" aria-label="Primary">
          {[
            { href: "/#collections", label: "Collections" },
            { href: "/story", label: "Our Story" },
            { href: "/campaign", label: "Campaign" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("eyebrow transition-opacity hover:opacity-100", light ? "text-white/70 hover:text-white" : "text-ink/70")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className={cn("pointer-events-auto p-2 md:hidden", light ? "text-white" : "text-ink")}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <MobileNavigation open={open} onClose={() => setOpen(false)} />
    </>
  );
}
