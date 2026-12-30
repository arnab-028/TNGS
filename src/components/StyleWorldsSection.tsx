"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { STYLE_WORLDS } from "@/data/themes";
import { useStore } from "@/context/store-context";

export function StyleWorldsSection() {
  const [activeId, setActiveId] = useState(STYLE_WORLDS[0].id);
  const { setTheme, theme } = useStore();

  return (
    <section
      id="style-worlds"
      className="mx-auto max-w-[1440px] px-4 sm:px-8 py-16 sm:py-24"
    >
      {/* Header */}
      <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--fg-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            Six Distinct Disciplines
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight">
            One House.
            <br />
            Different Styles.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
          Every TNGS capsule speaks its own sartorial dialect — from brutalist 420GSM streetwear to serene quiet luxury and weatherproof technical shells. Hover to expand, click to explore or preview its matching theme.
        </p>
      </div>

      {/* Desktop Interactive Expanding Accordion Strip */}
      <div className="hidden lg:flex h-[540px] gap-3">
        {STYLE_WORLDS.map((world) => {
          const isActive = activeId === world.id;
          return (
            <motion.div
              key={world.id}
              onMouseEnter={() => setActiveId(world.id)}
              onClick={() => setActiveId(world.id)}
              animate={{ flex: isActive ? 3.2 : 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative cursor-pointer overflow-hidden border border-[var(--border)] bg-[#111]"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <img
                src={world.image}
                alt={world.id}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-black/90 via-black/35 to-black/15"
                    : "bg-black/58 group-hover:bg-black/45"
                }`}
              />

              {/* Top Index */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-[11px] font-semibold tracking-[0.22em]">
                  {world.number}
                </span>
                {isActive && (
                  <span className="border border-white/30 bg-black/40 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] backdrop-blur">
                    {world.tag}
                  </span>
                )}
              </div>

              {/* Collapsed Vertical Title */}
              {!isActive && (
                <div className="absolute inset-x-0 bottom-8 flex justify-center">
                  <span
                    className="font-display text-sm font-bold uppercase tracking-[0.26em] text-white/90"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {world.id}
                  </span>
                </div>
              )}

              {/* Expanded Content */}
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, duration: 0.35 }}
                  className="absolute inset-x-6 bottom-6 text-white space-y-3"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">
                    {world.subtitle}
                  </p>
                  <h3 className="font-display text-4xl font-bold leading-none">
                    {world.id}
                  </h3>
                  <p className="max-w-md text-xs leading-relaxed text-white/80">
                    {world.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={`/collections?style=${encodeURIComponent(world.id)}`}
                      className="inline-flex items-center gap-2 bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-90"
                      style={{ borderRadius: "var(--radius-btn)" }}
                    >
                      <span>Shop {world.id}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTheme(world.recommendedTheme);
                      }}
                      className="inline-flex items-center gap-1.5 border border-white/35 bg-black/35 px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur hover:bg-white/20"
                      style={{ borderRadius: "var(--radius-btn)" }}
                    >
                      {theme === world.recommendedTheme
                        ? `Theme Active: ${world.recommendedTheme.toUpperCase()}`
                        : `Preview ${world.recommendedTheme.toUpperCase()} Theme`}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile / Tablet Responsive Swipeable Grid */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory lg:hidden">
        {STYLE_WORLDS.map((world) => (
          <Link
            key={world.id}
            href={`/collections?style=${encodeURIComponent(world.id)}`}
            className="relative h-[400px] w-[80vw] sm:w-[320px] shrink-0 snap-start overflow-hidden border border-[var(--border)] bg-[#111]"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <img
              src={world.image}
              alt={world.id}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute top-4 left-4 right-4 flex justify-between text-white text-[10px] tracking-[0.2em]">
              <span>{world.number}</span>
              <span className="border border-white/30 bg-black/40 px-2 py-0.5 uppercase">
                {world.tag}
              </span>
            </div>
            <div className="absolute inset-x-5 bottom-5 text-white space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/75">
                {world.subtitle}
              </p>
              <h3 className="font-display text-2xl font-bold">{world.id}</h3>
              <p className="text-xs text-white/75 line-clamp-2">{world.description}</p>
              <span className="inline-flex items-center gap-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.16em] underline underline-offset-4">
                Explore <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
