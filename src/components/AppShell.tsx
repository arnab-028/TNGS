"use client";

import React from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { useStore } from "@/context/store-context";
import { Preloader } from "./Preloader";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { WishlistDrawer } from "./WishlistDrawer";
import { SearchOverlay } from "./SearchOverlay";
import { StyleSwitcherDrawer } from "./StyleSwitcherDrawer";
import { QuickViewModal } from "./QuickViewModal";
import { SizeAdvisorModal } from "./SizeAdvisorModal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const { toasts } = useStore();

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      {/* Subtle architectural grid & grain */}
      <div className="pointer-events-none fixed inset-0 z-0 tngs-grid-bg" />
      <div className="pointer-events-none fixed inset-0 z-[1] tngs-grain" />

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-[var(--accent)]"
      />

      <Preloader />
      <Navbar />

      <main className="relative z-10 flex-1">{children}</main>

      <Footer />

      {/* Global Interactive Overlays */}
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <StyleSwitcherDrawer />
      <QuickViewModal />
      <SizeAdvisorModal />

      {/* Toast Stack */}
      <div className="pointer-events-none fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-[95] flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex items-center gap-3 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 shadow-2xl backdrop-blur-xl"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                  {toast.text}
                </p>
                {toast.sub && (
                  <p className="text-[11px] text-[var(--fg-muted)]">{toast.sub}</p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
