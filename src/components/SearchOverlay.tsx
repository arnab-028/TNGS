"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/store-context";
import { PRODUCTS } from "@/data/products";

const QUICK_TAGS = [
  "Hoodie",
  "Techwear",
  "Quiet Luxury",
  "Overcoat",
  "Merino",
  "Wide Trouser",
  "Selvedge",
];

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, format } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.styleWorld.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabricGsm.toLowerCase().includes(q) ||
        p.drop.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[92] flex items-start justify-center bg-black/70 px-4 pt-16 sm:pt-24 backdrop-blur-md"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4">
              <Search className="h-5 w-5 text-[var(--fg-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search garments, fabrics, styles (e.g. Techwear, 420GSM, Merino)..."
                className="flex-1 bg-transparent text-sm sm:text-base outline-none placeholder:text-[var(--fg-muted)]"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick tags */}
            <div className="flex flex-wrap gap-2 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3">
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="border border-[var(--border)] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
                  style={{ borderRadius: "var(--radius-pill)" }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-3 sm:p-4">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-[var(--fg-muted)]">
                  No garments matched &ldquo;{query}&rdquo;. Try another style or category.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group flex items-center gap-3.5 border border-transparent p-2 transition-colors hover:border-[var(--border)] hover:bg-[var(--bg-elevated)]"
                      style={{ borderRadius: "var(--radius-card)" }}
                    >
                      <div
                        className="h-16 w-14 shrink-0 overflow-hidden bg-[var(--bg-subtle)]"
                        style={{ borderRadius: "var(--radius-card)" }}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                          {product.styleWorld}
                        </p>
                        <p className="truncate text-sm font-semibold">{product.name}</p>
                        <p className="text-xs font-medium tabular-nums text-[var(--fg-muted)]">
                          {format(product.priceINR)}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fg-muted)] opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
