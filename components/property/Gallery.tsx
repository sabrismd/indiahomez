"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    onSelect();
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const scrollTo = useCallback((i: number) => embla?.scrollTo(i), [embla]);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-[var(--radius-card)]">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex touch-pan-y">
            {images.map((src, i) => (
              <div key={i} className="min-w-0 flex-[0_0_100%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${title} — photo ${i + 1}`}
                  className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-5 right-5 flex gap-2.5">
          <button
            onClick={() => embla?.scrollPrev()}
            aria-label="Previous photo"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy shadow transition hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => embla?.scrollNext()}
            aria-label="Next photo"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy shadow transition hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-[11px] font-bold text-white">
          {selected + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={cn(
              "shrink-0 overflow-hidden rounded-[4px] border-2 transition",
              selected === i ? "border-navy" : "border-line opacity-70 hover:opacity-100"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-12 w-16 object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
