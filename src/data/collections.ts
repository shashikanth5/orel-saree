import type { Collection, ParticleConfig } from "@/types/collection";

function particles(
  kind: ParticleConfig["kind"],
  depth: ParticleConfig["depth"],
  seeds: Array<[number, number, number, number, number, number, number]>,
): ParticleConfig[] {
  return seeds.map(([x, y, scale, rotate, speed, delay, opacity], index) => ({
    id: `${kind}-${depth}-${index}`,
    kind,
    x,
    y,
    scale,
    rotate,
    speed,
    delay,
    opacity,
    depth,
    drift: (index % 2 === 0 ? 1 : -1) * (8 + (index % 5) * 3),
  }));
}

export const collections: Collection[] = [
  {
    id: "crimson-muse",
    number: "01",
    name: "Crimson Muse",
    headline: "THE POWER OF RED",
    description: "Bold in presence. Timeless in character.",
    palette: {
      primary: "#490D1C",
      secondary: "#8B2338",
      accent: "#D4AF70",
      text: "#FFF4E8",
      muted: "rgba(255,244,232,0.62)",
      floor: "#2A0810",
      glow: "rgba(139,35,56,0.45)",
    },
    model: "/assets/models/crimson-model.jpg",
    bag: "/assets/bags/crimson-muse.jpg",
    fabric: "/assets/fabrics/burgundy-satin.jpg",
    thumb: "/assets/bags/crimson-muse.jpg",
    atmosphere: "Dark burgundy luxury fashion studio",
    particles: [
      ...particles("petal", "back", [
        [8, 18, 0.7, -12, 18, 0.1, 0.35],
        [22, 62, 0.9, 18, 22, 0.4, 0.28],
        [78, 24, 0.6, 8, 16, 0.2, 0.32],
        [88, 70, 0.8, -20, 20, 0.55, 0.25],
      ]),
      ...particles("metal", "fore", [
        [12, 78, 0.45, 30, 10, 0.3, 0.5],
        [70, 14, 0.4, -15, 12, 0.6, 0.4],
      ]),
      ...particles("ribbon", "fore", [
        [84, 48, 1.1, 25, 8, 0.2, 0.35],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 22, y: 28 },
      { label: "CRAFTED METAL HARDWARE", x: 68, y: 36 },
      { label: "PRECISION STITCHING", x: 30, y: 62 },
      { label: "TIMELESS STRUCTURE", x: 72, y: 70 },
    ],
  },
  {
    id: "emerald-envy",
    number: "02",
    name: "Emerald Envy",
    headline: "GREEN IS THE NEW ICON",
    description: "An expression of elegance inspired by nature.",
    palette: {
      primary: "#063B2C",
      secondary: "#38765B",
      accent: "#D4AF70",
      text: "#F3FFF8",
      muted: "rgba(243,255,248,0.62)",
      floor: "#04261C",
      glow: "rgba(56,118,91,0.4)",
    },
    model: "/assets/models/emerald-model.jpg",
    bag: "/assets/bags/emerald-envy.jpg",
    fabric: "/assets/fabrics/emerald-silk.jpg",
    thumb: "/assets/bags/emerald-envy.jpg",
    atmosphere: "Botanical luxury fashion studio",
    particles: [
      ...particles("leaf", "back", [
        [10, 22, 0.8, -25, 14, 0.15, 0.35],
        [26, 68, 1, 18, 18, 0.35, 0.3],
        [82, 20, 0.7, 12, 12, 0.25, 0.32],
        [90, 64, 0.9, -10, 16, 0.5, 0.28],
      ]),
      ...particles("petal", "fore", [
        [16, 44, 0.5, 20, 10, 0.4, 0.4],
        [74, 78, 0.55, -18, 11, 0.2, 0.35],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 24, y: 30 },
      { label: "CRAFTED METAL HARDWARE", x: 70, y: 34 },
      { label: "PRECISION STITCHING", x: 28, y: 64 },
      { label: "TIMELESS STRUCTURE", x: 74, y: 72 },
    ],
  },
  {
    id: "ivory-grace",
    number: "03",
    name: "Ivory Grace",
    headline: "ELEGANCE IN ITS PUREST FORM",
    description: "Understated beauty. Unforgettable presence.",
    palette: {
      primary: "#C8B69B",
      secondary: "#F5EBDD",
      accent: "#B8955C",
      text: "#3A2E24",
      muted: "rgba(58,46,36,0.58)",
      floor: "#E8DCC8",
      glow: "rgba(255,249,240,0.55)",
    },
    model: "/assets/models/ivory-model.jpg",
    bag: "/assets/bags/ivory-grace.jpg",
    fabric: "/assets/fabrics/ivory-satin.jpg",
    thumb: "/assets/bags/ivory-grace.jpg",
    atmosphere: "Minimal ivory studio with warm light",
    particles: [
      ...particles("pearl", "back", [
        [14, 26, 0.35, 0, 8, 0.2, 0.45],
        [24, 70, 0.3, 0, 9, 0.45, 0.4],
        [80, 22, 0.32, 0, 7, 0.1, 0.42],
        [88, 66, 0.28, 0, 8, 0.55, 0.38],
      ]),
      ...particles("feather", "fore", [
        [12, 48, 0.9, -30, 10, 0.3, 0.3],
        [78, 42, 0.85, 22, 11, 0.5, 0.28],
      ]),
      ...particles("petal", "fore", [
        [70, 78, 0.55, 12, 12, 0.25, 0.35],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 22, y: 28 },
      { label: "CRAFTED METAL HARDWARE", x: 68, y: 36 },
      { label: "PRECISION STITCHING", x: 30, y: 62 },
      { label: "TIMELESS STRUCTURE", x: 72, y: 70 },
    ],
  },
  {
    id: "midnight-icon",
    number: "04",
    name: "Midnight Icon",
    headline: "OWN THE NIGHT",
    description: "Designed for those who command attention.",
    palette: {
      primary: "#090909",
      secondary: "#343434",
      accent: "#C5A46D",
      text: "#F4EFE4",
      muted: "rgba(244,239,228,0.58)",
      floor: "#050505",
      glow: "rgba(197,164,109,0.22)",
    },
    model: "/assets/models/midnight-model.jpg",
    bag: "/assets/bags/midnight-icon.jpg",
    fabric: "/assets/fabrics/black-silk.jpg",
    thumb: "/assets/bags/midnight-icon.jpg",
    atmosphere: "Dramatic black luxury fashion studio",
    particles: [
      ...particles("metal", "back", [
        [10, 30, 0.5, 40, 8, 0.2, 0.4],
        [86, 24, 0.45, -25, 9, 0.4, 0.35],
        [20, 72, 0.4, 15, 10, 0.55, 0.32],
      ]),
      ...particles("ribbon", "fore", [
        [78, 58, 1.05, 18, 7, 0.25, 0.3],
      ]),
      ...particles("metal", "fore", [
        [68, 16, 0.35, -10, 11, 0.15, 0.45],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 24, y: 30 },
      { label: "CRAFTED METAL HARDWARE", x: 70, y: 34 },
      { label: "PRECISION STITCHING", x: 28, y: 64 },
      { label: "TIMELESS STRUCTURE", x: 74, y: 72 },
    ],
  },
  {
    id: "rose-affair",
    number: "05",
    name: "Rosé Affair",
    headline: "A TOUCH OF ROMANCE",
    description: "Soft in colour. Strong in character.",
    palette: {
      primary: "#B76E79",
      secondary: "#ECA8BA",
      accent: "#C9A27A",
      text: "#3F2430",
      muted: "rgba(63,36,48,0.58)",
      floor: "#E8B8C4",
      glow: "rgba(255,232,237,0.5)",
    },
    model: "/assets/models/rose-model.jpg",
    bag: "/assets/bags/rose-affair.jpg",
    fabric: "/assets/fabrics/pink-organza.jpg",
    thumb: "/assets/bags/rose-affair.jpg",
    atmosphere: "Soft pink luxury editorial studio",
    particles: [
      ...particles("petal", "back", [
        [12, 20, 0.75, -14, 16, 0.1, 0.4],
        [28, 66, 0.95, 20, 20, 0.35, 0.32],
        [84, 26, 0.7, 8, 14, 0.25, 0.35],
        [90, 72, 0.85, -18, 18, 0.5, 0.28],
      ]),
      ...particles("pearl", "fore", [
        [18, 48, 0.3, 0, 8, 0.3, 0.45],
        [72, 18, 0.28, 0, 7, 0.45, 0.4],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 22, y: 28 },
      { label: "CRAFTED METAL HARDWARE", x: 68, y: 36 },
      { label: "PRECISION STITCHING", x: 30, y: 62 },
      { label: "TIMELESS STRUCTURE", x: 72, y: 70 },
    ],
  },
  {
    id: "golden-heritage",
    number: "06",
    name: "Golden Heritage",
    headline: "TIMELESS BY DESIGN",
    description: "Where craftsmanship meets enduring luxury.",
    palette: {
      primary: "#61351E",
      secondary: "#B77B43",
      accent: "#E7C99E",
      text: "#FFF6EA",
      muted: "rgba(255,246,234,0.62)",
      floor: "#3E2212",
      glow: "rgba(183,123,67,0.35)",
    },
    model: "/assets/models/golden-model.jpg",
    bag: "/assets/bags/golden-heritage.jpg",
    fabric: "/assets/fabrics/bronze-satin.jpg",
    thumb: "/assets/bags/golden-heritage.jpg",
    atmosphere: "Warm heritage-inspired luxury studio",
    particles: [
      ...particles("leaf", "back", [
        [10, 24, 0.75, -20, 12, 0.15, 0.35],
        [24, 70, 0.9, 16, 15, 0.4, 0.3],
        [86, 22, 0.7, 10, 11, 0.25, 0.32],
        [90, 68, 0.85, -12, 14, 0.5, 0.28],
      ]),
      ...particles("metal", "fore", [
        [16, 46, 0.4, 25, 9, 0.35, 0.45],
        [76, 42, 0.38, -18, 10, 0.2, 0.4],
      ]),
    ],
    details: [
      { label: "PREMIUM FULL-GRAIN LEATHER", x: 24, y: 30 },
      { label: "CRAFTED METAL HARDWARE", x: 70, y: 34 },
      { label: "PRECISION STITCHING", x: 28, y: 64 },
      { label: "TIMELESS STRUCTURE", x: 74, y: 72 },
    ],
  },
];

export const COLLECTION_COUNT = collections.length;

export function getCollection(index: number): Collection {
  const wrapped = ((index % COLLECTION_COUNT) + COLLECTION_COUNT) % COLLECTION_COUNT;
  return collections[wrapped];
}

export function getCollectionIndex(id: string): number {
  return Math.max(0, collections.findIndex((item) => item.id === id));
}
