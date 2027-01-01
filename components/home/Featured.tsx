import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROPERTIES } from "@/lib/properties";
import PropertyCard from "@/components/property/PropertyCard";
import Reveal from "@/components/ui/Reveal";

export default function Featured() {
  const items = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  return (
    <section className="section section-soft">
      <div className="container-x">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Reveal>
              <span className="eyebrow">Featured Residences</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title">Handpicked premium properties</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="section-sub">
                A selection of our most sought-after listings, curated for quality, location, and value.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link href="/properties" className="btn btn-outline">
              View All Properties <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((p, i) => (
            <div key={p.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <PropertyCard p={p} index={i} />
            </div>
          ))}
        </div>
        <p className="mt-1 text-center text-[11.5px] font-semibold uppercase tracking-[0.18em] text-muted sm:hidden">
          Swipe to explore
        </p>
      </div>
    </section>
  );
}
