import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LookbookHotspots } from "@/components/LookbookHotspots";
import { LOOKBOOKS } from "@/data/products";

export default function LookbookPage() {
  return (
    <div>
      <section className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 py-12 sm:py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--fg-muted)]">
            Visual Monograph · AW26
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl font-bold tracking-tight">
            Interactive Lookbook
          </h1>
          <p className="mt-3 max-w-xl text-sm text-[var(--fg-muted)] leading-relaxed">
            Three editorial chapters photographed across concrete pavilions, travertine courtyards, and underground corridors. Tap any coordinate pin to shop directly from the frame.
          </p>
        </div>
      </section>

      <LookbookHotspots fullPage />

      {/* Editorial Contact Sheet */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 py-12 sm:py-16 border-t border-[var(--border)]">
        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--fg-muted)]">
          Campaign Contact Sheet
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LOOKBOOKS.map((lb, idx) => (
            <div
              key={lb.id}
              className="tngs-card overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#111]">
                <img
                  src={lb.image}
                  alt={lb.title}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                    Chapter 0{idx + 1} · {lb.season}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">{lb.title}</h3>
                  <p className="mt-1.5 text-xs text-[var(--fg-muted)]">
                    {lb.description}
                  </p>
                </div>
                <Link
                  href={`/collections?style=${encodeURIComponent(lb.styleWorld)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] hover:underline"
                >
                  Shop {lb.styleWorld} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
