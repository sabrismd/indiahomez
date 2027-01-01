"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, SearchX, SlidersHorizontal, X } from "lucide-react";
import { BEDROOMS, CITIES, PROPERTIES, TYPES, priceNum, type Property } from "@/lib/properties";
import PropertyCard from "@/components/property/PropertyCard";
import { cn } from "@/lib/utils";

const PER_PAGE = 6;

type Sort = "default" | "low" | "high" | "name";

function RadioGroup({
  title,
  name,
  options,
  value,
  onChange,
}: {
  title: string;
  name: string;
  options: { value: string; label: string; count?: number }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="border-b border-line py-5 last:border-none">
      <legend className="mb-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-navy">{title}</legend>
      <div className="grid gap-1">
        {options.map((o) => (
          <label key={o.value || "all"} className="flex cursor-pointer items-center gap-2.5 py-1 text-[14px] text-body">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="h-4 w-4 accent-[var(--color-navy)]"
            />
            <span className={cn(value === o.value && "font-semibold text-navy")}>{o.label}</span>
            {typeof o.count === "number" && <span className="ml-auto text-[12px] text-muted">{o.count}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function PropertyExplorer() {
  const params = useSearchParams();
  const [type, setType] = useState(params.get("type") ?? "");
  const [city, setCity] = useState(params.get("city") ?? "");
  const [bhk, setBhk] = useState(params.get("bhk") ?? "");
  const [sort, setSort] = useState<Sort>("default");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list: Property[] = PROPERTIES.slice();
    if (type) list = list.filter((p) => p.type === type);
    if (city) list = list.filter((p) => p.city === city);
    if (bhk) {
      if (bhk === "Plot") list = list.filter((p) => p.bhk === "Plot");
      else {
        const num = +bhk.split(" ")[0];
        list = list.filter((p) => {
          const m = p.bhk.match(/(\d)/);
          return m && +m[1] === num;
        });
      }
    }
    switch (sort) {
      case "low": list.sort((a, b) => priceNum(a.price) - priceNum(b.price)); break;
      case "high": list.sort((a, b) => priceNum(b.price) - priceNum(a.price)); break;
      case "name": list.sort((a, b) => a.title.localeCompare(b.title)); break;
    }
    return list;
  }, [type, city, bhk, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const items = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const reset = () => {
    setType(""); setCity(""); setBhk(""); setSort("default"); setPage(1);
  };

  const count = (pred: (p: Property) => boolean) => PROPERTIES.filter(pred).length;

  const filters = (
    <>
      <RadioGroup
        title="Property Type" name="ftype" value={type} onChange={(v) => { setType(v); setPage(1); }}
        options={[
          { value: "", label: "All" },
          ...TYPES.map((t) => ({ value: t, label: t, count: count((p) => p.type === t) })),
        ]}
      />
      <RadioGroup
        title="City" name="fcity" value={city} onChange={(v) => { setCity(v); setPage(1); }}
        options={[{ value: "", label: "All Cities" }, ...CITIES.map((c) => ({ value: c, label: c }))]}
      />
      <RadioGroup
        title="Budget / BHK" name="fbhk" value={bhk} onChange={(v) => { setBhk(v); setPage(1); }}
        options={[{ value: "", label: "Any" }, ...BEDROOMS.map((b) => ({ value: b, label: b === "Plot" ? "Plots" : b }))]}
      />
      <button type="button" onClick={reset} className="btn btn-outline mt-5 w-full !py-3 !text-[13px]">
        Clear All Filters
      </button>
    </>
  );

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[280px_1fr]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:sticky lg:top-[96px] lg:block">
        <div className="card p-6">
          <h3 className="mb-1 border-b border-line pb-4 font-sans text-[16px] font-bold text-ink">Filters</h3>
          {filters}
        </div>
      </aside>

      {/* Mobile filter trigger */}
      <div className="lg:hidden">
        <button type="button" onClick={() => setFiltersOpen(true)} className="btn btn-outline w-full">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-ink/45 backdrop-blur-sm lg:hidden"
            onClick={() => setFiltersOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 left-0 w-[86%] max-w-[340px] overflow-y-auto bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-2 flex items-center justify-between border-b border-line pb-4">
                <h3 className="font-sans text-[16px] font-bold text-ink">Filters</h3>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="p-1 text-muted hover:text-navy">
                  <X size={20} />
                </button>
              </div>
              {filters}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-[26px]">Available Properties</h2>
            <div className="text-[14px] text-muted">
              {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
            </div>
          </div>
          <label className="flex items-center gap-2.5 text-[13.5px] font-semibold text-muted">
            Sort by:
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as Sort); setPage(1); }}
              className="input !w-auto !py-2.5 !text-[13.5px] !font-semibold"
            >
              <option value="default">Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </label>
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center text-muted">
            <SearchX size={54} className="mx-auto mb-4 text-line" />
            <h3 className="mb-1.5 font-serif text-[22px] text-ink">No properties match your filters</h3>
            <p className="mb-6">Try adjusting your filters to see more results.</p>
            <button onClick={reset} className="btn btn-primary">Clear Filters</button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <PropertyCard key={p.id} p={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {totalPages > 1 && (
          <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
            <button
              onClick={() => setPage(Math.max(1, safePage - 1))}
              disabled={safePage === 1}
              className="flex h-[42px] w-[42px] items-center justify-center rounded border border-line bg-white text-ink transition hover:border-navy hover:text-navy disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={cn(
                  "h-[42px] w-[42px] rounded border text-[14px] font-semibold transition",
                  safePage === i + 1
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-ink hover:border-navy hover:text-navy"
                )}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, safePage + 1))}
              disabled={safePage === totalPages}
              className="flex h-[42px] w-[42px] items-center justify-center rounded border border-line bg-white text-ink transition hover:border-navy hover:text-navy disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
