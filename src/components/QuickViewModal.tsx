"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Heart,
  Ruler,
  ShoppingBag,
  Star,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { Size } from "@/types";

export function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    setCartOpen,
    toggleWishlist,
    isWishlisted,
    setSizeAdvisorOpen,
    format,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<Size>("M");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes("M") ? "M" : product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setImgIndex(0);
    }
  }, [product]);

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 z-[92] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto md:grid-cols-2 border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <button
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur hover:border-[var(--border-strong)]"
            style={{ borderRadius: "var(--radius-pill)" }}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Image Gallery */}
          <div className="relative bg-[var(--bg-subtle)]">
            <img
              src={product.images[imgIndex]}
              alt={product.name}
              className="h-[340px] md:h-full w-full object-cover"
            />
            {product.badge && (
              <span
                className="absolute left-4 top-4 bg-[var(--accent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent-fg)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                {product.badge}
              </span>
            )}
            {product.images.length > 1 && (
              <div className="absolute bottom-4 left-4 flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setImgIndex(idx)}
                    className={`h-12 w-10 overflow-hidden border transition-all ${
                      imgIndex === idx
                        ? "border-[var(--accent)] scale-105"
                        : "border-white/30 opacity-70"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8 space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] pr-8">
                <span>{product.styleWorld}</span>
                <span>{product.fabricGsm}</span>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">{product.subtitle}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xl font-bold tabular-nums">
                  {format(product.priceINR)}
                </span>
                {product.compareAtINR && (
                  <span className="text-sm text-[var(--fg-muted)] line-through tabular-nums">
                    {format(product.compareAtINR)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                  <Star className="h-3.5 w-3.5 fill-current text-[var(--accent)]" />
                  {product.rating} ({product.reviewsCount})
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {product.description}
              </p>

              {/* Color Swatches */}
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Color: <span className="text-[var(--fg)] font-medium">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`flex items-center gap-2 border px-2.5 py-1.5 text-[11px] transition-all ${
                        selectedColor === c.name
                          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                          : "border-[var(--border)]"
                      }`}
                      style={{ borderRadius: "var(--radius-btn)" }}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Picker */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    Select Size · {product.fit}
                  </span>
                  <button
                    onClick={() => setSizeAdvisorOpen(true)}
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    <Ruler className="h-3 w-3" /> Fit Finder
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`border py-2 text-xs font-medium transition-all ${
                        selectedSize === size
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                          : "border-[var(--border)] hover:border-[var(--border-strong)]"
                      }`}
                      style={{ borderRadius: "var(--radius-btn)" }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    addToCart(product, selectedSize, selectedColor);
                    setQuickViewProduct(null);
                    setCartOpen(true);
                  }}
                  className="tngs-btn-primary flex-1 inline-flex items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`tngs-btn-outline flex h-[46px] w-[46px] items-center justify-center ${
                    wishlisted ? "border-[var(--accent)] text-[var(--accent)]" : ""
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Only {product.stockLeft} left in batch
                </span>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center gap-1 font-medium text-[var(--fg)] hover:underline"
                >
                  Full Specs
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
