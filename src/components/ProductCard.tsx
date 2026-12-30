"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Eye, Plus } from "lucide-react";
import { Product, Size } from "@/types";
import { useStore } from "@/context/store-context";

interface ProductCardProps {
  product: Product;
  index?: number;
  compact?: boolean;
}

export function ProductCard({ product, index = 0, compact = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct, format } =
    useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const wishlisted = isWishlisted(product.id);

  const secondaryImg = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent, size: Size) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, selectedColor);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col"
    >
      {/* Image Frame */}
      <div
        className="tngs-card relative aspect-[3/4] w-full overflow-hidden bg-[var(--bg-subtle)]"
      >
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              hovered && product.images.length > 1
                ? "opacity-0 scale-105"
                : "opacity-100 scale-100 group-hover:scale-105"
            }`}
          />
          {product.images.length > 1 && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                hovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-start justify-between">
          {product.badge ? (
            <span
              className="bg-[var(--accent)] px-2.5 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-fg)]"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              {product.badge}
            </span>
          ) : (
            <span />
          )}

          <div className="pointer-events-auto flex flex-col gap-1.5">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product);
              }}
              aria-label="Save to wishlist"
              className={`flex h-8 w-8 items-center justify-center border backdrop-blur-md transition-all ${
                wishlisted
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-white/40 bg-black/60 text-white hover:bg-black/85"
              }`}
              style={{ borderRadius: "var(--radius-pill)" }}
            >
              <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                setQuickViewProduct(product);
              }}
              aria-label="Quick view"
              className="flex h-8 w-8 items-center justify-center border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all hover:bg-black/75 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
              style={{ borderRadius: "var(--radius-pill)" }}
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Hover Quick-Add Size Bar */}
        {!compact && (
          <div
            className={`absolute inset-x-2.5 bottom-2.5 border border-white/20 bg-black/72 p-2 backdrop-blur-xl transition-all duration-300 ${
              hovered
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0 pointer-events-none"
            }`}
            style={{ borderRadius: "var(--radius-btn)" }}
          >
            <p className="mb-1.5 flex items-center justify-center gap-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/80">
              <Plus className="h-2.5 w-2.5" /> Quick Add Size
            </p>
            <div className="flex flex-wrap justify-center gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={(e) => handleQuickAdd(e, size)}
                  className="min-w-[30px] border border-white/25 px-1.5 py-1 text-[10px] font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="mt-3.5 flex flex-col gap-1.5 px-0.5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
          <span>{product.styleWorld}</span>
          <span>{product.fabricGsm}</span>
        </div>

        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="text-sm sm:text-[15px] font-semibold leading-snug hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
          <div className="text-right shrink-0">
            <span className="text-sm font-bold tabular-nums">
              {format(product.priceINR)}
            </span>
            {product.compareAtINR && (
              <span className="block text-[10px] text-[var(--fg-muted)] line-through tabular-nums">
                {format(product.compareAtINR)}
              </span>
            )}
          </div>
        </div>

        <p className="text-xs text-[var(--fg-muted)] line-clamp-1">{product.subtitle}</p>

        {/* Color Swatches */}
        <div className="mt-1 flex items-center gap-1.5">
          {product.colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedColor(c.name)}
              title={c.name}
              aria-label={`Select color ${c.name}`}
              className={`h-3.5 w-3.5 rounded-full border transition-transform ${
                selectedColor === c.name
                  ? "scale-125 border-[var(--accent)] ring-1 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--bg)]"
                  : "border-black/25 opacity-80 hover:opacity-100"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="ml-1 text-[10px] text-[var(--fg-muted)]">{selectedColor}</span>
        </div>
      </div>
    </motion.article>
  );
}
