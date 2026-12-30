import { CurrencyCode, StyleThemeId, StyleWorld } from "@/types";

export interface StyleThemeConfig {
  id: StyleThemeId;
  name: string;
  code: string;
  tagline: string;
  mood: string;
  swatches: [string, string, string];
  fontLabel: string;
  radiusLabel: string;
}

export const STYLE_THEMES: StyleThemeConfig[] = [
  {
    id: "noir",
    name: "NOIR",
    code: "SYS-01",
    tagline: "Brutalist Monochrome",
    mood: "Obsidian black, chalk ivory, razor-sharp 0px geometry.",
    swatches: ["#080808", "#F4F1EA", "#D4D0C8"],
    fontLabel: "Syne / Inter",
    radiusLabel: "0px Sharp",
  },
  {
    id: "editorial",
    name: "EDITORIAL",
    code: "SYS-02",
    tagline: "Warm Atelier Gallery",
    mood: "Parchment linen, espresso ink, terracotta tailoring accent.",
    swatches: ["#F3EEE5", "#191512", "#B85535"],
    fontLabel: "Instrument Serif / Inter",
    radiusLabel: "2px Soft",
  },
  {
    id: "cyber",
    name: "CYBER",
    code: "SYS-03",
    tagline: "Technical Utility Grid",
    mood: "Deep carbon slate, matrix hairlines, volt acid telemetry.",
    swatches: ["#070C0E", "#E6F4F1", "#C6FF3E"],
    fontLabel: "Space Grotesk / Mono",
    radiusLabel: "4px Spec",
  },
  {
    id: "studio",
    name: "STUDIO",
    code: "SYS-04",
    tagline: "Scandi Minimalist",
    mood: "Pure gallery white, jet graphite, electric cobalt pulse.",
    swatches: ["#FFFFFF", "#0F1115", "#1D4ED8"],
    fontLabel: "Space Grotesk / Inter",
    radiusLabel: "14px Fluid",
  },
];

export interface StyleWorldMeta {
  id: StyleWorld;
  number: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  pieceCount: number;
  recommendedTheme: StyleThemeId;
}

export const STYLE_WORLDS: StyleWorldMeta[] = [
  {
    id: "Streetwear",
    number: "01",
    subtitle: "Heavyweight Boxy Silhouettes",
    description: "420GSM loopback cotton, dropped shoulders, pigment-washed monochrome drape engineered for presence.",
    image: "/images/prod-hoodie.jpg",
    tag: "DROP 04",
    pieceCount: 2,
    recommendedTheme: "noir",
  },
  {
    id: "Quiet Luxury",
    number: "02",
    subtitle: "Unstructured Atelier Tailoring",
    description: "Zero-logo restraint. Fine merino, brushed virgin wool, and fluid double-pleated movement in warm bone tones.",
    image: "/images/editorial-quiet-luxury.jpg",
    tag: "ATELIER",
    pieceCount: 2,
    recommendedTheme: "editorial",
  },
  {
    id: "Techwear",
    number: "03",
    subtitle: "Weather-Sealed Urban Armor",
    description: "3-layer breathable ripstop membranes, taped internal seams, and articulated gusset engineering.",
    image: "/images/prod-shell-jacket.jpg",
    tag: "MODULAR",
    pieceCount: 2,
    recommendedTheme: "cyber",
  },
  {
    id: "Avant-Garde",
    number: "04",
    subtitle: "Sculptural Asymmetric Forms",
    description: "Cropped architectural proportions, draped harness layers, and experimental tonal layering pieces.",
    image: "/images/prod-bomber.jpg",
    tag: "RUNWAY",
    pieceCount: 1,
    recommendedTheme: "noir",
  },
  {
    id: "Tailored Minimal",
    number: "05",
    subtitle: "Precision Everyday Uniform",
    description: "Japanese cotton poplin overshirts and crisp trousers built on clean Scandinavian proportions.",
    image: "/images/prod-trousers.jpg",
    tag: "CORE",
    pieceCount: 2,
    recommendedTheme: "studio",
  },
  {
    id: "Archive Utility",
    number: "06",
    subtitle: "Raw Indigo & Workwear Codes",
    description: "14oz unwashed Japanese selvedge denim and brushed twill bombers finished with custom matte hardware.",
    image: "/images/lookbook-scene.jpg",
    tag: "ARCHIVE",
    pieceCount: 1,
    recommendedTheme: "editorial",
  },
];

export const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number; label: string }> = {
  INR: { symbol: "₹", rate: 1, label: "INR ₹" },
  USD: { symbol: "$", rate: 0.012, label: "USD $" },
  EUR: { symbol: "€", rate: 0.011, label: "EUR €" },
};

export function formatPrice(priceINR: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  if (currency === "INR") {
    return `₹${priceINR.toLocaleString("en-IN")}`;
  }
  const converted = Math.round(priceINR * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
}
