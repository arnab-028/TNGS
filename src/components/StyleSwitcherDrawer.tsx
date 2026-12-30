"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Sparkles } from "lucide-react";
import { useStore } from "@/context/store-context";
import { STYLE_THEMES } from "@/data/themes";

export function StyleSwitcherDrawer() {
  const { theme, setTheme, isStyleOpen, setStyleOpen } = useStore();

  return (
    <AnimatePresence>
      {isStyleOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStyleOpen(false)}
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
                <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                  <Sparkles className="h-3 w-3" /> Live Aesthetic Engine
                </p>
                <h2 className="font-display text-xl font-bold tracking-[0.06em] uppercase">
                  Design Styles
                </h2>
              </div>
              <button
                onClick={() => setStyleOpen(false)}
                aria-label="Close style studio"
                className="flex h-9 w-9 items-center justify-center border border-[var(--border)] hover:border-[var(--border-strong)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                Switch TNGS Clothing between 4 complete visual identities — updating palette, typography pairing, border geometry, logo treatment, and grid texture in real time.
              </p>

              {STYLE_THEMES.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    className={`group relative w-full border p-4 text-left transition-all ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
                    }`}
                    style={{ borderRadius: "var(--radius-card)" }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                          {item.code} · {item.tagline}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold tracking-wide">
                          {item.name}
                        </h3>
                      </div>
                      <span
                        className={`flex h-7 w-7 items-center justify-center border transition-colors ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                            : "border-[var(--border)] text-transparent"
                        }`}
                        style={{ borderRadius: "var(--radius-pill)" }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-[var(--fg-muted)]">{item.mood}</p>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {item.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-6 w-8 border border-black/20"
                            style={{
                              backgroundColor: hex,
                              borderRadius: "var(--radius-btn)",
                            }}
                          />
                        ))}
                      </div>
                      <div className="text-right text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                        <div>{item.fontLabel}</div>
                        <div>{item.radiusLabel}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
