export type CollectionId =
  | "crimson-muse"
  | "emerald-envy"
  | "ivory-grace"
  | "midnight-icon"
  | "rose-affair"
  | "golden-heritage";

export type ParticleKind = "petal" | "leaf" | "pearl" | "metal" | "ribbon" | "feather";

export interface CollectionPalette {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
  floor: string;
  glow: string;
}

export interface ParticleConfig {
  id: string;
  kind: ParticleKind;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  speed: number;
  delay: number;
  opacity: number;
  depth: "back" | "fore";
  drift: number;
}

export interface DetailCallout {
  label: string;
  x: number;
  y: number;
}

export interface Collection {
  id: CollectionId;
  number: string;
  name: string;
  headline: string;
  description: string;
  palette: CollectionPalette;
  model: string;
  bag: string;
  fabric: string;
  thumb: string;
  atmosphere: string;
  particles: ParticleConfig[];
  details: DetailCallout[];
}
