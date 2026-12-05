"use client";

import Link from "next/link";

const links = [
  { href: "/", label: "Runway" },
  { href: "/#collections", label: "Collections" },
  { href: "/story", label: "Our Story" },
  { href: "/campaign", label: "Campaign" },
];

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0c0a09]/96 backdrop-blur-md">
      <div className="flex h-full flex-col justify-center gap-8 px-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="font-display text-4xl tracking-[0.12em] text-ivory"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
