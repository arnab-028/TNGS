"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ShoppingBag, ArrowUpRight, MapPin } from "lucide-react";
import { LOOKBOOKS, PRODUCTS } from "@/data/products";
import { useStore } from "@/context/store-context";

export function LookbookHotspots({ fullPage = false }: { fullPage?: boolean }) {
  const [lookIdx, setLookIdx] = useState(0);
  const look = LOOKBOOKS[lookIdx];
  const [activePinId, setActivePinId] = useState<string>(look.hotspots[0].id);
  const { addToCart, setCartOpen, format } = useStore();

  const handleSelectLook = (idx: number) => {
    setLookIdx(idx);
    setActivePinId(LOOKBOOKS[idx].hotspots[0].id);
  };

  const activeHotspot =
    look.hotspots.find((h) => h.id === activePinId) || look.hotspots[0];
  const activeProduct = PRODUCTS.find((p) => p.id === activeHotspot.productId);

  return (
    <section className={`mx-auto max-w-[1440px] px-4 sm:px-8 ${fullPage ? "py-10 sm:py-16" : "py-16 sm:py-24"}`}>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--fg-muted)]">
            Interactive Editorial · Shop The Look
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {look.title}
          </h2>
        </div>

        {/* Look Tabs */}
        <div className="flex flex-wrap gap-2">
          {LOOKBOOKS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleSelectLook(idx)}
              className={`relative border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                lookIdx === idx
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                  : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              0{idx + 1} · {item.styleWorld}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Canvas */}
        <div
          className="relative lg:col-span-8 aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden border border-[var(--border)] bg-[#111]"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={look.id}
              src={look.image}
              alt={look.title}
              initial={{ opacity: 0.25, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.6 }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

          {/* Coordinate Pins */}
          {look.hotspots.map((pin) => {
            const isActive = pin.id === activeHotspot.id;
            return (
              <button
                key={pin.id}
                onClick={() => setActivePinId(pin.id)}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                aria-label={`Inspect ${pin.label}`}
              >
                <span
                  className={`absolute inset-0 -m-2 rounded-full border border-white/70 ${
                    isActive ? "animate-ping" : "opacity-0 group-hover:opacity-60"
                  }`}
                />
                <span
                  className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? "scale-110 border-white bg-[var(--accent)] text-[var(--accent-fg)] shadow-xl"
                      : "border-white/80 bg-black/55 text-white backdrop-blur-md hover:scale-105"
                  }`}
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isActive ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            );
          })}

          {/* Bottom Scene Caption */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-[10px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-1.5 bg-black/50 px-3 py-1.5 backdrop-blur-md">
              <MapPin className="h-3 w-3" /> {look.location}
            </span>
            <span className="hidden sm:inline bg-black/50 px-3 py-1.5 backdrop-blur-md">
              Tap pins to shop garment
            </span>
          </div>
        </div>

        {/* Active Garment Inspector */}
        <div
          className="lg:col-span-4 flex flex-col justify-between border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
              <span>{look.season}</span>
              <span>{look.hotspots.length} Pieces Tagged</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
              {look.description}
            </p>

            {/* Garment List Selector */}
            <div className="flex gap-1.5 flex-wrap">
              {look.hotspots.map((pin, idx) => (
                <button
                  key={pin.id}
                  onClick={() => setActivePinId(pin.id)}
                  className={`border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    pin.id === activeHotspot.id
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)] font-semibold"
                      : "border-[var(--border)] text-[var(--fg-muted)]"
                  }`}
                  style={{ borderRadius: "var(--radius-btn)" }}
                >
                  0{idx + 1} · {pin.label.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {activeProduct && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-6 space-y-4 border-t border-[var(--border)] pt-5"
              >
                <div className="flex gap-4">
                  <Link
                    href={`/product/${activeProduct.slug}`}
                    className="h-28 w-22 shrink-0 overflow-hidden bg-[var(--bg-subtle)]"
                    style={{ borderRadius: "var(--radius-card)" }}
                  >
                    <img
                      src={activeProduct.images[0]}
                      alt={activeProduct.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      {activeProduct.fabricGsm}
                    </p>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {activeProduct.name}
                    </h3>
                    <p className="text-xs text-[var(--fg-muted)] line-clamp-2">
                      {activeProduct.subtitle}
                    </p>
                    <p className="pt-1 text-base font-bold tabular-nums">
                      {format(activeProduct.priceINR)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(
                        activeProduct,
                        activeProduct.sizes.includes("M")
                          ? "M"
                          : activeProduct.sizes[0]
                      );
                      setCartOpen(true);
                    }}
                    className="tngs-btn-primary flex-1 inline-flex items-center justify-center gap-2 py-3 text-[11px] font-bold uppercase tracking-[0.16em]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Bag
                  </button>
                  <Link
                    href={`/product/${activeProduct.slug}`}
                    className="tngs-btn-outline inline-flex items-center justify-center px-3.5"
                    title="View details"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
