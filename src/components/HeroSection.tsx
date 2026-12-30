"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Palette, Sparkles } from "lucide-react";
import { useStore } from "@/context/store-context";
import { StyleThemeId } from "@/types";

interface HeroSlide {
  id: string;
  code: string;
  label: string;
  eyebrow: string;
  headline: [string, string];
  description: string;
  image: string;
  ctaHref: string;
  ctaText: string;
  suggestedTheme: StyleThemeId;
  stats: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "monolith",
    code: "01",
    label: "MONOLITH",
    eyebrow: "AW26 FLAGSHIP CAPSULE · LIMITED BATCH",
    headline: ["WEAR THE", "ARCHITECTURE."],
    description:
      "Heavyweight 420GSM loopback cotton, 620GSM Italian wool overcoats, and razor-sharp silhouettes engineered for modern Indian streets & global galleries.",
    image: "/images/hero-campaign.jpg",
    ctaHref: "/collections?style=Streetwear",
    ctaText: "Explore Drop 04",
    suggestedTheme: "noir",
    stats: "620 GSM MELTON · 150 PCS",
  },
  {
    id: "atelier",
    code: "02",
    label: "ATELIER",
    eyebrow: "QUIET LUXURY · EDITION II",
    headline: ["SILENCE IN", "EVERY DRAPE."],
    description:
      "Zero loud logos. Pure virgin wool, extra-fine RWS merino, and unhurried double-pleated tailoring cut in warm alabaster and espresso tones.",
    image: "/images/editorial-quiet-luxury.jpg",
    ctaHref: "/collections?style=Quiet%20Luxury",
    ctaText: "Shop Atelier",
    suggestedTheme: "editorial",
    stats: "RWS MERINO · HAND-FINISHED",
  },
  {
    id: "utility",
    code: "03",
    label: "UTILITY",
    eyebrow: "TECHNICAL PROTOCOL · 3-LAYER",
    headline: ["BUILT FOR", "STORM & CITY."],
    description:
      "20,000mm seam-taped ripstop shells, magnetic Fidlock cargo storage, and articulated mobility stripped down to matte obsidian form.",
    image: "/images/lookbook-scene.jpg",
    ctaHref: "/collections?style=Techwear",
    ctaText: "Shop Utility",
    suggestedTheme: "cyber",
    stats: "20,000MM SHELL · DWR COATED",
  },
];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { setStyleOpen, setTheme } = useStore();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[activeIdx];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[calc(100svh-104px)] lg:h-[calc(100svh-100px)] lg:min-h-[620px] w-full overflow-hidden border-b border-[var(--border)] bg-[#080808] text-[#F4F1EA]"
    >
      {/* Background Parallax Image */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.label}
            initial={{ opacity: 0.2, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        {/* Editorial Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/32" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/28 to-transparent" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: textY, opacity: opacityFade }}
        className="relative z-10 mx-auto flex min-h-[calc(100svh-104px)] lg:h-full max-w-[1440px] flex-col justify-between px-4 sm:px-8 pt-6 sm:pt-8 pb-24 lg:pb-8"
      >
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 border border-white/25 bg-black/35 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.24em] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>{slide.eyebrow}</span>
          </div>

          <button
            onClick={() => setStyleOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 border border-white/25 bg-black/35 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors hover:bg-white hover:text-black"
          >
            <Palette className="h-3.5 w-3.5" />
            <span>Switch Site Style (4 Modes)</span>
          </button>
        </div>

        {/* Center / Bottom Hero Headline */}
        <div className="my-auto pt-8 sm:pt-10 pb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-4xl space-y-5"
            >
              <h1 className="font-display text-[clamp(2.5rem,6.8vw,6.2rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-white">
                {slide.headline.map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.5 }}
                className="max-w-xl text-sm sm:text-base leading-relaxed text-white/80"
              >
                {slide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.5 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2.5 bg-white px-6 sm:px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  style={{ borderRadius: "var(--radius-btn)" }}
                >
                  <span>{slide.ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  onClick={() => setTheme(slide.suggestedTheme)}
                  className="inline-flex items-center gap-2 border border-white/40 bg-black/30 px-5 sm:px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-colors hover:bg-white/15"
                  style={{ borderRadius: "var(--radius-btn)" }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Apply {slide.suggestedTheme.toUpperCase()} Style</span>
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Slide Switcher & Scroll Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-white/18 pt-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full sm:w-auto">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`group relative pb-2 text-left transition-opacity ${
                    active ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <p className="text-[10px] tracking-[0.2em] text-white/70">
                    {s.code} /
                  </p>
                  <p className="font-display text-xs sm:text-sm font-bold tracking-[0.14em] text-white">
                    {s.label}
                  </p>
                  <div className="mt-2 h-[2px] w-full bg-white/20 overflow-hidden">
                    {active && (
                      <motion.div
                        key={`prog-${activeIdx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6.5, ease: "linear" }}
                        className="h-full bg-white"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-white/70">
            <span>{slide.stats}</span>
            <a
              href="#style-worlds"
              className="inline-flex items-center gap-1.5 text-white hover:opacity-75 transition-opacity"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
