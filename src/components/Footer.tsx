"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Globe, Mail, MapPin } from "lucide-react";
import { useStore } from "@/context/store-context";
import { STYLE_THEMES, CURRENCIES } from "@/data/themes";
import { CurrencyCode } from "@/types";

export function Footer() {
  const { theme, setTheme, currency, setCurrency, pushToast } = useStore();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setJoined(true);
    setEmail("");
    pushToast("Welcome to the TNGS Archive", "Early drop access unlocked");
  };

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-16 pb-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-[var(--border)]">
          {/* Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/brand/tngs-logo.jpeg"
                alt="TNGS Crest"
                className="tngs-logo-mark h-10 w-10 object-contain"
              />
              <div>
                <p className="font-display text-xl font-bold tracking-[0.14em]">
                  TNGS CLOTHING
                </p>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--fg-muted)]">
                  Architectural Apparel House
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
              Private drop alerts, numbered archive releases, and invitations to
              our Mumbai & New Delhi studio previews.
            </p>
            <form onSubmit={handleJoin} className="flex max-w-md items-stretch">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email for private access"
                className="flex-1 border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-xs sm:text-sm outline-none transition-colors focus:border-[var(--accent)]"
                style={{
                  borderTopLeftRadius: "var(--radius-btn)",
                  borderBottomLeftRadius: "var(--radius-btn)",
                }}
              />
              <button
                type="submit"
                className="tngs-btn-primary inline-flex items-center gap-2 px-5 text-xs font-semibold uppercase tracking-[0.18em]"
                style={{
                  borderTopLeftRadius: 0,
                  borderBottomLeftRadius: 0,
                }}
              >
                {joined ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
            <p className="text-[11px] text-[var(--fg-muted)]">
              Zero spam. Only capsule launches & studio journals.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-3">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--fg-muted)]">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Flagship", href: "/" },
                  { label: "All Collections", href: "/collections" },
                  { label: "Shop Lookbook", href: "/lookbook" },
                  { label: "Atelier & Craft", href: "/about" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--fg-muted)]">
                Style Worlds
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  "Streetwear",
                  "Quiet Luxury",
                  "Techwear",
                  "Avant-Garde",
                  "Tailored Minimal",
                  "Archive Utility",
                ].map((style) => (
                  <li key={style}>
                    <Link
                      href={`/collections?style=${encodeURIComponent(style)}`}
                      className="text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      {style}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--fg-muted)]">
                Live Theme DNA
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`flex items-center gap-2 border px-2.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-all ${
                      theme === t.id
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                        : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)]"
                    }`}
                    style={{ borderRadius: "var(--radius-btn)" }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: t.swatches[2] }}
                    />
                    {t.name}
                  </button>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-2 py-1 text-[10px] border transition-colors ${
                      currency === c
                        ? "border-[var(--accent)] text-[var(--fg)]"
                        : "border-[var(--border)] text-[var(--fg-muted)]"
                    }`}
                    style={{ borderRadius: "var(--radius-btn)" }}
                  >
                    {CURRENCIES[c].label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 text-xs text-[var(--fg-muted)]">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Mumbai · New Delhi · Worldwide
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              studio@tngsclothing.com
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              Ships to 45+ countries
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
              @tngsclothing
            </a>
            <span>© {new Date().getFullYear()} TNGS Clothing</span>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="select-none overflow-hidden pt-2 pb-16 lg:pb-0">
          <p className="font-display text-center text-[22vw] font-extrabold leading-[0.82] tracking-[-0.04em] text-[var(--fg)] opacity-[0.06]">
            TNGS
          </p>
        </div>
      </div>
    </footer>
  );
}
