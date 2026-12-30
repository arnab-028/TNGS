"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Ruler, Clock, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/store-context";

export function BentoEditorial() {
  const { setSizeAdvisorOpen } = useStore();
  const [countdown, setCountdown] = useState({ d: 6, h: 14, m: 32, s: 18 });

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown((prev) => {
        let { d, h, m, s } = prev;
        s -= 1;
        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 23;
          d = Math.max(0, d - 1);
        }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-8 py-16 sm:py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Big Editorial Tile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="group relative md:col-span-7 min-h-[380px] sm:min-h-[460px] overflow-hidden border border-[var(--border)] bg-[#111]"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <img
            src="/images/editorial-quiet-luxury.jpg"
            alt="Atelier Edition II"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-transparent" />
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 text-white space-y-3">
            <span className="inline-block border border-white/30 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur">
              Atelier Campaign
            </span>
            <h3 className="font-display text-3xl sm:text-5xl font-bold leading-none">
              Soft Power Tailoring.
            </h3>
            <p className="max-w-md text-xs sm:text-sm text-white/80">
              Unstructured virgin wool silhouettes and brushed cashmere blends cut for all-day movement without stiffness.
            </p>
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 pt-2 text-xs font-bold uppercase tracking-[0.2em] underline underline-offset-4 hover:opacity-80"
            >
              Open Interactive Lookbook <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* Right Stack */}
        <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
          {/* Next Drop Countdown Card */}
          <div
            className="relative flex-1 overflow-hidden border border-[var(--border)] bg-[var(--accent)] text-[var(--accent-fg)] p-6 sm:p-8 flex flex-col justify-between"
            style={{ borderRadius: "var(--radius-card)" }}
          >
            <img
              src="/brand/tngs-header-bg.jpeg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-12 mix-blend-overlay"
            />
            <div className="relative z-10 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> Drop 05 Preview
              </span>
              <span>Limited 120 Sets</span>
            </div>

            <div className="relative z-10 my-6">
              <p className="font-display text-2xl sm:text-3xl font-bold">
                MONSOON SHELL II
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                {[
                  { label: "DAYS", val: countdown.d },
                  { label: "HRS", val: countdown.h },
                  { label: "MIN", val: countdown.m },
                  { label: "SEC", val: countdown.s },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="border border-current/25 py-2.5 bg-black/10"
                    style={{ borderRadius: "var(--radius-btn)" }}
                  >
                    <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none">
                      {String(unit.val).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[9px] tracking-[0.2em] opacity-75">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/collections"
              className="relative z-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] underline underline-offset-4"
            >
              Browse Live Drop <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Interactive Fit Finder Card */}
          <button
            onClick={() => setSizeAdvisorOpen(true)}
            className="tngs-card group flex flex-col justify-between p-6 sm:p-8 text-left"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                <Ruler className="h-3.5 w-3.5 text-[var(--accent)]" />
                Precision Fit Advisor
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
            <div className="mt-5">
              <h3 className="font-display text-2xl font-bold">
                Unsure about oversized drape?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                Launch our interactive proportion calculator to find your exact TNGS size in 5 seconds.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--fg)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
              Free 14-day studio size exchange
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
