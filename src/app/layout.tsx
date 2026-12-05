import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bagverse.example"),
  title: {
    default: "BAGVERSE — More Than a Bag. A Statement.",
    template: "%s · BAGVERSE",
  },
  description: "THE ART OF CARRYING LUXURY. An interactive luxury handbag fashion campaign.",
  openGraph: {
    title: "BAGVERSE — More Than a Bag. A Statement.",
    description: "THE ART OF CARRYING LUXURY.",
    images: ["/assets/bags/crimson-muse.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#490D1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${cormorant.variable} ${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-ink text-ivory" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
