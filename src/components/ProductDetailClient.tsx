"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Ruler,
  ShoppingBag,
  Star,
  Truck,
  ShieldCheck,
  RefreshCcw,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { Product, Size } from "@/types";
import { useStore } from "@/context/store-context";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const {
    addToCart,
    setCartOpen,
    toggleWishlist,
    isWishlisted,
    setSizeAdvisorOpen,
    format,
  } = useStore();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState<Size>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [openAccordion, setOpenAccordion] = useState<string>("details");
  const wishlisted = isWishlisted(product.id);

  const accordions = [
    {
      id: "details",
      title: "Garment Architecture & Details",
      content: (
        <ul className="space-y-1.5 text-xs text-[var(--fg-muted)] list-disc pl-4">
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "fabric",
      title: "Fabric & Origin",
      content: (
        <div className="space-y-1.5 text-xs text-[var(--fg-muted)]">
          <p>
            <strong className="text-[var(--fg)]">Weight:</strong> {product.fabricGsm}
          </p>
          <p>
            <strong className="text-[var(--fg)]">Composition:</strong>{" "}
            {product.composition}
          </p>
          <p>
            <strong className="text-[var(--fg)]">Origin:</strong> {product.origin}
          </p>
        </div>
      ),
    },
    {
      id: "care",
      title: "Care & Longevity",
      content: (
        <ul className="space-y-1.5 text-xs text-[var(--fg-muted)] list-disc pl-4">
          {product.care.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 py-8 sm:py-14">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center justify-between text-xs text-[var(--fg-muted)]">
        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Archive
        </Link>
        <span className="uppercase tracking-[0.18em]">
          {product.styleWorld} / {product.drop}
        </span>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Images */}
        <div className="lg:col-span-7 space-y-3">
          <div
            className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)]"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={imgIdx}
                src={product.images[imgIdx]}
                alt={product.name}
                initial={{ opacity: 0.3, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.4 }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            {product.badge && (
              <span
                className="absolute left-4 top-4 bg-[var(--accent)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-fg)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                {product.badge}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-[3/4] overflow-hidden border transition-all ${
                    imgIdx === i
                      ? "border-[var(--accent)] opacity-100"
                      : "border-[var(--border)] opacity-60 hover:opacity-100"
                  }`}
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Purchase Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                <span>{product.category}</span>
                <span>{product.fabricGsm}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.02]">
                {product.name}
              </h1>
              <p className="text-sm text-[var(--fg-muted)]">{product.subtitle}</p>
            </div>

            <div className="flex items-center gap-4 border-y border-[var(--border)] py-4">
              <span className="text-2xl font-bold tabular-nums">
                {format(product.priceINR)}
              </span>
              {product.compareAtINR && (
                <span className="text-sm text-[var(--fg-muted)] line-through tabular-nums">
                  {format(product.compareAtINR)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1 text-xs">
                <Star className="h-3.5 w-3.5 fill-current text-[var(--accent)]" />
                <strong>{product.rating}</strong>
                <span className="text-[var(--fg-muted)]">
                  ({product.reviewsCount} reviews)
                </span>
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              {product.description}
            </p>

            {/* Color Picker */}
            <div className="space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                Colorway: <strong className="text-[var(--fg)]">{selectedColor}</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`flex items-center gap-2 border px-3 py-2 text-xs transition-all ${
                      selectedColor === c.name
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold"
                        : "border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                    style={{ borderRadius: "var(--radius-btn)" }}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Size · {product.fit}
                </span>
                <button
                  onClick={() => setSizeAdvisorOpen(true)}
                  className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-[var(--accent)]"
                >
                  <Ruler className="h-3.5 w-3.5" /> Interactive Fit Finder
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border py-3 text-xs font-semibold transition-all ${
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

            {/* CTA */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  addToCart(product, selectedSize, selectedColor);
                  setCartOpen(true);
                }}
                className="tngs-btn-primary flex-1 inline-flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-[0.2em]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag — {format(product.priceINR)}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`tngs-btn-outline flex h-[50px] w-[50px] items-center justify-center ${
                  wishlisted ? "border-[var(--accent)] text-[var(--accent)]" : ""
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Reassurance */}
            <div
              className="grid grid-cols-3 gap-2 border border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-center text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <div className="flex flex-col items-center gap-1">
                <Truck className="h-4 w-4 text-[var(--fg)]" />
                <span>Free over ₹7.5k</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RefreshCcw className="h-4 w-4 text-[var(--fg)]" />
                <span>14-day exchange</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-[var(--fg)]" />
                <span>{product.stockLeft} left in run</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                      className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-[var(--border)] pt-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
              Pair With
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold">
              Complete the Silhouette
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item, i) => (
            <ProductCard key={item.id} product={item} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
