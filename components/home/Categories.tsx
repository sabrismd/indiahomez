"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";

const CATS = [
  { label: "Apartments", sub: "Modern Flats", href: "/properties?type=Apartments", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" },
  { label: "Plots", sub: "Land & Plots", href: "/properties?type=Plots", img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80" },
  { label: "Villas", sub: "Independent Homes", href: "/properties?type=Villas", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80" },
  { label: "All Properties", sub: "Explore Everything", href: "/properties", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
];

export default function Categories() {
  return (
    <section id="categories" className="section">
      <div className="container-x">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <Reveal>
            <span className="eyebrow eyebrow-center justify-center">Browse by Type</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title">Find the property that feels like home</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-sub mx-auto">
              From modern apartments to spacious plots and elegant villas — a curated collection
              for every lifestyle.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATS.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07}>
              <Link href={c.href} className="group relative block h-[250px] overflow-hidden rounded-[var(--radius-card)] bg-navy-050">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/25 to-transparent" />
                <motion.span
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-orange text-white"
                  initial={false}
                  whileHover={{ rotate: -45 }}
                >
                  <ArrowRight size={16} className="-rotate-45" />
                </motion.span>
                <span className="absolute bottom-5 left-5 z-10 text-white">
                  <b className="block font-serif text-[23px] font-semibold leading-tight">{c.label}</b>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-white/70">{c.sub}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
