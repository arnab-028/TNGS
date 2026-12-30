export type CurrencyCode = "INR" | "USD" | "EUR";

export type StyleThemeId = "noir" | "editorial" | "cyber" | "studio";

export type StyleWorld =
  | "Streetwear"
  | "Quiet Luxury"
  | "Techwear"
  | "Avant-Garde"
  | "Tailored Minimal"
  | "Archive Utility";

export type Category =
  | "All"
  | "Outerwear"
  | "Hoodies & Knits"
  | "Tops & Shirts"
  | "Trousers"
  | "Capsules";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, "All">;
  styleWorld: StyleWorld;
  drop: string;
  priceINR: number;
  compareAtINR?: number;
  badge?: "NEW DROP" | "LIMITED" | "BESTSELLER" | "ARCHIVE" | "ESSENTIAL";
  images: string[];
  colors: ProductColor[];
  sizes: Size[];
  fit: "Boxy Oversized" | "Relaxed Tailored" | "Architectural Wide" | "Articulated Regular";
  fabricGsm: string;
  composition: string;
  origin: string;
  care: string[];
  description: string;
  details: string[];
  rating: number;
  reviewsCount: number;
  stockLeft: number;
  inLookbook?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  color: string;
  colorHex: string;
  size: Size;
  priceINR: number;
  quantity: number;
  styleWorld: StyleWorld;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  season: string;
  styleWorld: StyleWorld;
  location: string;
  image: string;
  description: string;
  hotspots: LookbookHotspot[];
}
