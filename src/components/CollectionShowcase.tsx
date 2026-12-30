"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, SlidersHorizontal, LayoutGrid, Grid3x3 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Category, StyleWorld } from "@/types";
import { ProductCard } from "./ProductCard";

const CATEGORIES: Category[] = [
  "All",
  "Outerwear",
  "Hoodies & Knits",
  "Trousers",
  "Tops & Shirts",
  "Capsules",
];

const STYLES: ("All" | StyleWorld)[] = [
  "All",
  "Streetwear",
  "Quiet Luxury",
  "Techwear",
  "Avant-Garde",
  "Tailored Minimal",
  "Archive Utility",
];

interface Props {
  initialStyle?: "All" | StyleWorld;
  fullArchive?: boolean;
}

export function CollectionShowcase({
  initialStyle = "All",
  fullArchive = false,
}: Props) {
  const [category, setCategory] = useState<Category>("All");
  const [styleFilter, setStyleFilter] = useState<"All" | StyleWorld>(initialStyle);
  const [sort, setSort] = useState<"featured" | "low" | "high" | "rating">("featured");
  const [compact, setCompact] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const styleOk = styleFilter === "All" || p.styleWorld === styleFilter;
      return catOk && styleOk;
    });
    if (sort === "low") list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    if (sort === "high") list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return fullArchive ? list : list.slice(0, 8);
  }, [category, styleFilter, sort, fullArchive]);

  return (
    <section
      id="archive"
      className={`mx-auto max-w-[1440px] px-4 sm:px-8 ${
        fullArchive ? "py-10 sm:py-16" : "py-16 sm:py-24"
      }`}
    >
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--fg-muted)]">
            {fullArchive ? "Complete Seasonal Catalog" : "Curated Release · AW26"}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {fullArchive ? "The TNGS Archive" : "Featured Pieces"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Sort */}
          <div className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2 text-xs" style={{ borderRadius: "var(--radius-btn)" }}>
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              aria-label="Sort products"
              className="bg-transparent text-xs outline-none cursor-pointer"
            >
              <option value="featured" className="bg-[#111] text-white">Featured</option>
              <option value="low" className="bg-[#111] text-white">Price: Low → High</option>
              <option value="high" className="bg-[#111] text-white">Price: High → Low</option>
              <option value="rating" className="bg-[#111] text-white">Top Rated</option>
            </select>
          </div>

          {/* Grid density toggle */}
          <div
            className="hidden sm:inline-flex border border-[var(--border)] bg-[var(--bg-elevated)] p-0.5"
            style={{ borderRadius: "var(--radius-btn)" }}
          >
            <button
              onClick={() => setCompact(false)}
              aria-label="Standard grid"
              className={`p-1.5 transition-colors ${
                !compact
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "text-[var(--fg-muted)]"
              }`}
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setCompact(true)}
              aria-label="Compact grid"
              className={`p-1.5 transition-colors ${
                compact
                  ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "text-[var(--fg-muted)]"
              }`}
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <Grid3x3 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs with animated spring pill */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`relative shrink-0 border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                active
                  ? "border-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
              style={{ borderRadius: "var(--radius-pill)" }}
            >
              {active && (
                <motion.span
                  layoutId="cat-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 bg-[var(--accent)]"
                  style={{ borderRadius: "var(--radius-pill)" }}
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Style World Filter Pills */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] pr-1">
          Style:
        </span>
        {STYLES.map((st) => {
          const active = styleFilter === st;
          return (
            <button
              key={st}
              onClick={() => setStyleFilter(st)}
              className={`shrink-0 border-b px-2 py-1 text-[11px] transition-colors ${
                active
                  ? "border-[var(--accent)] text-[var(--fg)] font-semibold"
                  : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div
          className="border border-dashed border-[var(--border-strong)] py-20 text-center space-y-3"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <p className="font-display text-xl font-semibold">
            No garments match this filter combination.
          </p>
          <button
            onClick={() => {
              setCategory("All");
              setStyleFilter("All");
            }}
            className="tngs-btn-outline px-5 py-2 text-xs uppercase tracking-[0.16em]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className={`grid gap-x-4 sm:gap-x-6 gap-y-10 ${
            compact
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                compact={compact}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {!fullArchive && (
        <div className="mt-14 flex justify-center">
          <Link
            href="/collections"
            className="tngs-btn-outline inline-flex items-center gap-2.5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <span>View Full Archive ({PRODUCTS.length} Pieces)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </section>
  );
}
