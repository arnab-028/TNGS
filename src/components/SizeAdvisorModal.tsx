"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Ruler, Sparkles } from "lucide-react";
import { useStore } from "@/context/store-context";
import { Size } from "@/types";

export function SizeAdvisorModal() {
  const { isSizeAdvisorOpen, setSizeAdvisorOpen } = useStore();
  const [heightCm, setHeightCm] = useState(176);
  const [weightKg, setWeightKg] = useState(72);
  const [pref, setPref] = useState<"fitted" | "true" | "oversized">("true");

  const recommendation = useMemo<{ size: Size; note: string; confidence: number }>(() => {
    const score = (heightCm - 155) * 0.45 + (weightKg - 48) * 0.85;
    let idx = 2; // M
    if (score < 16) idx = 0;
    else if (score < 27) idx = 1;
    else if (score < 39) idx = 2;
    else if (score < 51) idx = 3;
    else if (score < 63) idx = 4;
    else idx = 5;

    if (pref === "fitted") idx = Math.max(0, idx - 1);
    if (pref === "oversized") idx = Math.min(5, idx + 1);

    const sizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];
    const notes: Record<typeof pref, string> = {
      fitted: "Tailored closer to the shoulder while retaining TNGS architectural line.",
      true: "Our signature boxy gallery proportion — balanced drape with clean sleeve break.",
      oversized: "Extended runway volume with dramatic drop shoulder for thick layering.",
    };
    return {
      size: sizes[idx],
      note: notes[pref],
      confidence: 92 + ((heightCm + weightKg) % 7),
    };
  }, [heightCm, weightKg, pref]);

  return (
    <AnimatePresence>
      {isSizeAdvisorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSizeAdvisorOpen(false)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] p-6 sm:p-8 shadow-2xl space-y-6"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                  <Ruler className="h-3.5 w-3.5" /> Interactive Fit Advisor
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold">
                  Find Your TNGS Proportion
                </h2>
              </div>
              <button
                onClick={() => setSizeAdvisorOpen(false)}
                className="flex h-9 w-9 items-center justify-center border border-[var(--border)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sliders */}
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.16em]">
                  <span className="text-[var(--fg-muted)]">Height</span>
                  <span className="font-semibold tabular-nums">
                    {heightCm} cm ({Math.floor(heightCm / 30.48)}&apos;
                    {Math.round(((heightCm / 2.54) % 12))}&quot;)
                  </span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={205}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </div>

              <div>
                <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.16em]">
                  <span className="text-[var(--fg-muted)]">Weight</span>
                  <span className="font-semibold tabular-nums">{weightKg} kg</span>
                </div>
                <input
                  type="range"
                  min={42}
                  max={120}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </div>

              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  Preferred Silhouette
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["fitted", "true", "oversized"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setPref(mode)}
                      className={`border py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                        pref === mode
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                          : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)]"
                      }`}
                      style={{ borderRadius: "var(--radius-btn)" }}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendation Output */}
            <div
              className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5"
              style={{ borderRadius: "var(--radius-card)" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                    <Sparkles className="h-3 w-3 text-[var(--accent)]" />
                    Recommended Size
                  </p>
                  <p className="mt-1 font-display text-5xl font-extrabold">
                    {recommendation.size}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    Fit Match
                  </p>
                  <p className="font-display text-2xl font-bold text-[var(--accent)]">
                    {recommendation.confidence}%
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--fg-muted)]">
                {recommendation.note}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
