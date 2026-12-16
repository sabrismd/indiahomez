import type { Metadata } from "next";
import { Suspense } from "react";
import PropertyExplorer from "@/components/property/PropertyExplorer";

export const metadata: Metadata = {
  title: "Browse Properties — Apartments, Plots & Villas",
  description: "Browse verified residential properties across India. Filter apartments, plots, and villas by city, budget, and configuration.",
};

export default function PropertiesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] pb-20 pt-[150px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(254,102,1,.18),transparent_50%)]" />
        <div className="container-x relative z-10">
          <div className="mb-4 text-[13px] tracking-wide text-white/60">Home / Properties</div>
          <h1 className="font-serif text-[clamp(34px,5vw,54px)] font-semibold text-white">Browse Premium Properties</h1>
          <p className="mt-3.5 max-w-[560px] text-white/75">
            Explore verified residential listings across India&apos;s prime locations. Filter by type, city, and budget to find your ideal home.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Suspense fallback={<div className="py-20 text-center text-muted">Loading properties…</div>}>
            <PropertyExplorer />
          </Suspense>
        </div>
      </section>
    </>
  );
}
