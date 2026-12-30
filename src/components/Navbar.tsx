"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Palette,
  Sparkles,
  Ruler,
  ArrowUpRight,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { CURRENCIES, STYLE_THEMES } from "@/data/themes";
import { CurrencyCode } from "@/types";

const NAV_LINKS = [
  { href: "/", label: "Flagship" },
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "Atelier" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    theme,
    currency,
    setCurrency,
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setStyleOpen,
    setSizeAdvisorOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const activeTheme = STYLE_THEMES.find((t) => t.id === theme) || STYLE_THEMES[0];

  const cycleCurrency = () => {
    const order: CurrencyCode[] = ["INR", "USD", "EUR"];
    const next = order[(order.indexOf(currency) + 1) % order.length];
    setCurrency(next);
  };

  return (
    <>
      {/* Top Announcement Ribbon */}
      <div className="w-full overflow-hidden border-b border-[var(--border)] bg-[var(--accent)] text-[var(--accent-fg)] py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em]">
        <div className="animate-marquee flex gap-12 whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12 pr-12">
              <span>DROP 04 / MONOLITH IS LIVE</span>
              <span>·</span>
              <span>COMPLIMENTARY EXPRESS SHIPPING ABOVE ₹7,500</span>
              <span>·</span>
              <span>4 LIVE DESIGN STYLES — TAP STUDIO TO SWITCH</span>
              <span>·</span>
              <span>LIMITED ARCHIVE RUNS · CRAFTED IN INDIA</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-xl"
            : "border-b border-[var(--border)]/60 bg-[var(--bg)]/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-8">
          {/* Left: Brand Lockup */}
          <div className="flex items-center gap-6 lg:gap-10">
            <Link
              href="/"
              className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none"
            >
              <div className="relative h-8 w-8 sm:h-9 sm:w-9 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/brand/tngs-logo.jpeg"
                  alt="TNGS Logo"
                  className="tngs-logo-mark h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] uppercase">
                  TNGS
                </span>
                <span className="text-[9px] tracking-[0.34em] uppercase text-[var(--fg-muted)]">
                  CLOTHING
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 text-xs uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? "text-[var(--fg)] font-semibold"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute left-3.5 right-3.5 bottom-0.5 h-[1.5px] bg-[var(--accent)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Live Style Switcher Trigger */}
            <button
              onClick={() => setStyleOpen(true)}
              aria-label="Switch website style"
              className="hidden sm:inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg)] transition-all hover:border-[var(--border-strong)]"
              style={{ borderRadius: "var(--radius-pill)" }}
            >
              <span className="flex -space-x-1">
                {activeTheme.swatches.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </span>
              <span className="hidden md:inline">{activeTheme.name}</span>
              <Palette className="h-3 w-3 opacity-70" />
            </button>

            {/* Currency Toggle */}
            <button
              onClick={cycleCurrency}
              className="hidden md:inline-flex items-center border border-[var(--border)] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
              style={{ borderRadius: "var(--radius-btn)" }}
              title="Switch currency"
            >
              {CURRENCIES[currency].label}
            </button>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search catalog"
              className="inline-flex h-9 w-9 sm:w-auto sm:px-3 items-center justify-center gap-2 border border-transparent hover:border-[var(--border)] text-[var(--fg)] transition-colors"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <Search className="h-4 w-4" />
              <span className="hidden xl:inline text-[10px] uppercase tracking-[0.15em] text-[var(--fg-muted)]">
                Search
              </span>
              <kbd className="hidden xl:inline-block border border-[var(--border)] px-1.5 py-0.5 text-[9px] text-[var(--fg-muted)]">
                ⌘K
              </kbd>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative inline-flex h-9 w-9 items-center justify-center border border-transparent hover:border-[var(--border)] text-[var(--fg)] transition-colors"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold text-[var(--accent-fg)]">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label="Open bag"
              className="tngs-btn-primary relative inline-flex h-9 items-center gap-2 px-3 sm:px-4 text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums">({cartCount})</span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--fg)]"
              style={{ borderRadius: "var(--radius-btn)" }}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[var(--bg)] text-[var(--fg)] p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/brand/tngs-logo.jpeg"
                  alt="TNGS"
                  className="tngs-logo-mark h-8 w-8 object-contain"
                />
                <span className="font-display text-lg font-bold tracking-[0.18em]">
                  TNGS
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-8 flex flex-col gap-3">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between border-b border-[var(--border)] py-4 font-display text-4xl font-semibold tracking-tight"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-6 w-6 text-[var(--fg-muted)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[var(--border)] pt-6">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setStyleOpen(true);
                  }}
                  className="tngs-btn-outline flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.16em]"
                >
                  <Palette className="h-3.5 w-3.5" />
                  Style: {activeTheme.name}
                </button>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setSizeAdvisorOpen(true);
                  }}
                  className="tngs-btn-outline flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.16em]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Fit Finder
                </button>
              </div>
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                <button onClick={cycleCurrency} className="underline underline-offset-4">
                  Currency: {CURRENCIES[currency].label}
                </button>
                <span>AW26 ARCHIVE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Quick Dock */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <div
          className="flex items-center gap-1 border border-[var(--border-strong)] bg-[var(--bg)]/88 p-1.5 shadow-2xl backdrop-blur-xl"
          style={{ borderRadius: "9999px" }}
        >
          <button
            onClick={() => setStyleOpen(true)}
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg)]"
          >
            <Palette className="h-3.5 w-3.5" />
            <span>{activeTheme.name}</span>
          </button>
          <div className="h-4 w-[1px] bg-[var(--border)]" />
          <Link
            href="/collections"
            className="flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Shop</span>
          </Link>
          <div className="h-4 w-[1px] bg-[var(--border)]" />
          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-fg)]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{cartCount}</span>
          </button>
        </div>
      </div>
    </>
  );
}
