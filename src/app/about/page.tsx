import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FabricLabSection } from "@/components/FabricLabSection";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[#080808] text-[#F4F1EA]">
        <img
          src="/brand/tngs-header-bg.jpeg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.26em] text-white/65">
                About TNGS Clothing
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.94] tracking-tight">
                Form Without Compromise.
              </h1>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Born in India with a global architectural eye, TNGS Clothing merges heavy-gauge street silhouettes, quiet luxury tailoring, and weatherproof technical engineering inside one evolving wardrobe system.
              </p>
            </div>
            <div className="h-24 w-24 sm:h-32 sm:w-32 shrink-0">
              <img
                src="/brand/tngs-logo.jpeg"
                alt="TNGS Crest"
                className="h-full w-full object-contain invert mix-blend-screen"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 py-14 border-b border-[var(--border)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: "420+", label: "GSM Loopback Cotton" },
            { num: "06", label: "Distinct Style Worlds" },
            { num: "150", label: "Pieces Per Limited Run" },
            { num: "45+", label: "Countries Shipped To" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="tngs-card p-6 space-y-1"
            >
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--accent)]">
                {stat.num}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio Pillars */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Architecture First",
              body: "Every jacket, hoodie, and trouser is drafted from structural geometry before ornament — ensuring shoulders hold, pleats move cleanly, and layers lock together seamlessly.",
            },
            {
              step: "02",
              title: "Small-Batch Integrity",
              body: "We never overproduce. Each capsule is numbered and stitched inside partner ateliers across Mumbai, New Delhi, Tiruppur, and Bengaluru with transparent mill provenance.",
            },
            {
              step: "03",
              title: "Multi-Style Freedom",
              body: "Your wardrobe shouldn't lock you into one lane. Wear Brutalist Streetwear on Monday, Quiet Luxury on Thursday, and seam-taped Techwear when the monsoon arrives.",
            },
          ].map((item) => (
            <div key={item.step} className="tngs-card p-7 space-y-4">
              <span className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)]">
                {item.step} /
              </span>
              <h2 className="font-display text-2xl font-bold">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FabricLabSection />

      {/* CTA */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 pb-16 text-center">
        <Link
          href="/collections"
          className="tngs-btn-primary inline-flex items-center gap-2.5 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em]"
        >
          Explore the Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
