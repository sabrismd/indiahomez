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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <PropertyCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
