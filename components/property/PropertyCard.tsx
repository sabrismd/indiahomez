"use client";

import Link from "next/link";
import { BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@astryxdesign/core/Badge";
import TiltCard from "@/components/ui/TiltCard";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import type { Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function PropertyCard({ p, index = 0 }: { p: Property; index?: number }) {
  const favs = useFavorites();
  const saved = favs.includes(p.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: EASE }}
      className="h-full"
    >
      <TiltCard max={5} className="h-full">
        <div className="card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(0,28,102,.14)]">
          <div className="relative h-[220px] overflow-hidden md:h-[230px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.img}
              alt={p.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <span className="absolute left-3.5 top-3.5 z-10">
              <Badge label={p.tag} variant={p.featured ? "orange" : "blue"} />
            </span>
            <button
              type="button"
              onClick={() => toggleFavorite(p.id)}
              aria-label={saved ? "Remove from saved" : "Save property"}
              aria-pressed={saved}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy shadow-sm transition hover:scale-110 hover:bg-white"
            >
              <motion.span key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                <Heart size={17} className={cn(saved && "fill-orange text-orange")} />
              </motion.span>
            </button>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold tracking-wide text-muted">
              <MapPin size={13} className="text-orange" /> {p.location}
            </div>
            <h3 className="mt-1.5 font-sans text-[18px] font-bold leading-snug text-ink">
              <Link href={`/properties/${p.id}`} className="transition-colors hover:text-navy">
                {p.title}
              </Link>
            </h3>
            <div className="my-3.5 flex flex-wrap gap-x-4 gap-y-2 border-y border-line py-2.5 text-[12.5px] font-semibold text-body">
              <span className="flex items-center gap-1.5"><BedDouble size={14} className="text-orange" /> {p.bhk}</span>
              <span className="flex items-center gap-1.5"><Ruler size={14} className="text-orange" /> {p.area}</span>
            </div>
            <div className="mt-auto flex items-baseline justify-between gap-2">
              <div className="font-serif text-[22px] font-semibold text-navy">
                {p.price} <small className="font-sans text-[11px] font-semibold text-muted">{p.rate}</small>
              </div>
              <span className="text-[11.5px] font-semibold text-muted">{p.status}</span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}
