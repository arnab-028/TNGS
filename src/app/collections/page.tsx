"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CollectionShowcase } from "@/components/CollectionShowcase";
import { StyleWorld } from "@/types";
import { STYLE_WORLDS } from "@/data/themes";

function CollectionsContent() {
  const params = useSearchParams();
  const rawStyle = params.get("style");
  const validStyle = STYLE_WORLDS.some((w) => w.id === rawStyle)
    ? (rawStyle as StyleWorld)
    : "All";

  return (
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 py-12 sm:py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--fg-muted)]">
            TNGS / Full Seasonal Index
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-bold tracking-tight">
            {validStyle === "All" ? "All Collections" : `${validStyle} Capsule`}
          </h1>
          <p className="mt-3 max-w-xl text-sm text-[var(--fg-muted)] leading-relaxed">
            Browse every numbered release across brutalist streetwear, quiet luxury, weather-sealed techwear, avant-garde layering, and heritage selvedge.
          </p>
        </div>
      </section>
      <CollectionShowcase initialStyle={validStyle} fullArchive />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 py-20 text-sm text-[var(--fg-muted)]">
          Loading archive...
        </div>
      }
    >
      <CollectionsContent />
    </Suspense>
  );
}
