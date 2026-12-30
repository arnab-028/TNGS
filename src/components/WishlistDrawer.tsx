"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/store-context";
import { PRODUCTS } from "@/data/products";

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
    format,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[90] flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
              <div>
                <h2 className="font-display text-lg font-bold tracking-[0.08em] uppercase">
                  Saved Archive ({savedProducts.length})
                </h2>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  Curated Pieces
                </p>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center border border-[var(--border)] hover:border-[var(--border-strong)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-3">
                  <p className="font-display text-xl font-semibold">No saved pieces yet</p>
                  <p className="max-w-xs text-sm text-[var(--fg-muted)]">
                    Tap the heart icon on any garment to curate your personal TNGS wardrobe archive.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {savedProducts.map((product) => (
                    <li
                      key={product.id}
                      className="flex gap-4 border-b border-[var(--border)] pb-5"
                    >
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="h-28 w-22 shrink-0 overflow-hidden bg-[var(--bg-subtle)]"
                        style={{ borderRadius: "var(--radius-card)" }}
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                              {product.styleWorld}
                            </p>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setWishlistOpen(false)}
                              className="text-sm font-semibold hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 text-xs font-medium tabular-nums">
                              {format(product.priceINR)}
                            </p>
                          </div>
                          <button
                            onClick={() => toggleWishlist(product)}
                            aria-label="Remove from wishlist"
                            className="p-1 text-[var(--fg-muted)] hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            addToCart(product, product.sizes[Math.min(1, product.sizes.length - 1)]);
                            setWishlistOpen(false);
                            setCartOpen(true);
                          }}
                          className="tngs-btn-primary mt-3 inline-flex w-fit items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em]"
                        >
                          <ShoppingBag className="h-3 w-3" />
                          Move to Bag
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
