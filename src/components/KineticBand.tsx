"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Palette } from "lucide-react";
import { useStore } from "@/context/store-context";
import { STYLE_THEMES } from "@/data/themes";

export function KineticBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useStore();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)] py-12 sm:py-16"
    >
      {/* Opposing Scroll-Linked Kinetic Typography */}
      <div className="space-y-2 select-none pointer-events-none">
        <motion.div style={{ x: xLeft }} className="flex whitespace-nowrap gap-10">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.03em] text-[var(--fg)]"
            >
              STREETWEAR <span className="opacity-25">/</span> QUIET LUXURY{" "}
              <span className="opacity-25">/</span> TECHWEAR{" "}
              <span className="opacity-25">/</span>
            </span>
          ))}
        </motion.div>

        <motion.div style={{ x: xRight }} className="flex whitespace-nowrap gap-10">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.03em] text-transparent"
              style={{ WebkitTextStroke: "1px var(--fg)", opacity: 0.45 }}
            >
              AVANT-GARDE <span className="opacity-40">·</span> TAILORED MINIMAL{" "}
              <span className="opacity-40">·</span> ARCHIVE UTILITY{" "}
              <span className="opacity-40">·</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Inline Live Style Switcher Strip */}
      <div className="mx-auto mt-10 max-w-[1440px] px-4 sm:px-8">
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center bg-[var(--accent)] text-[var(--accent-fg)]"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <Palette className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                Try Live Website Aesthetics
              </p>
              <p className="text-sm font-semibold">
                Tap any style below to transform typography, colors & geometry
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STYLE_THEMES.map((t) => {
              const active = theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`flex items-center gap-2 border px-3.5 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] hover:border-[var(--border-strong)]"
                  }`}
                  style={{ borderRadius: "var(--radius-btn)" }}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-black/20"
                    style={{ backgroundColor: t.swatches[2] }}
                  />
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
