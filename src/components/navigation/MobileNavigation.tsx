"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/", label: "Runway" },
  { href: "/#collections", label: "Collections" },
  { href: "/story", label: "Our Story" },
  { href: "/campaign", label: "Campaign" },
];

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#0c0a09]/96 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="flex h-full flex-col justify-center gap-8 px-8">
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-4xl tracking-[0.12em] text-ivory"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
