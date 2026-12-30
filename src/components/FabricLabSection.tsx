"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";
import { FABRIC_LAB } from "@/data/products";

export function FabricLabSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const fabric = FABRIC_LAB[activeIdx];

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-8 py-16 sm:py-24">
      <div
        className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-10 lg:p-12"
        style={{ borderRadius: "var(--radius-card)" }}
      >
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--fg-muted)]">
              <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
              Material Telemetry Lab
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Engineered From Yarn Up.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--fg-muted)]">
            Every silhouette begins at the mill. Explore our four proprietary and heritage fabrics across drops.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Selector List */}
          <div className="lg:col-span-5 space-y-2">
            {FABRIC_LAB.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full flex items-center justify-between border px-4 py-4 text-left transition-all ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--border-strong)]"
                  }`}
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-75">
                      {item.code} · {item.tag}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-[var(--fg)]">
                      {item.name}
                    </p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[var(--accent)]">
                    {item.metric}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Readout */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8" style={{ borderRadius: "var(--radius-card)" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={fabric.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                      {fabric.origin}
                    </p>
                    <h3 className="font-display text-2xl sm:text-4xl font-bold mt-1">
                      {fabric.name}
                    </h3>
                  </div>
                  <span
                    className="border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em]"
                    style={{ borderRadius: "var(--radius-btn)" }}
                  >
                    {fabric.metric}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {fabric.summary}
                </p>

                <p className="text-xs uppercase tracking-[0.18em] text-[var(--fg)]">
                  Composition:{" "}
                  <span className="text-[var(--fg-muted)]">{fabric.composition}</span>
                </p>

                <div className="space-y-4 pt-2">
                  {fabric.metrics.map((m) => (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex justify-between text-[11px] uppercase tracking-[0.18em]">
                        <span className="text-[var(--fg-muted)]">{m.label}</span>
                        <span className="font-semibold tabular-nums">{m.value}/100</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden bg-[var(--border)]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${m.value}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full bg-[var(--accent)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
