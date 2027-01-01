"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, LayoutGrid } from "lucide-react";
import { priceNum, type Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

type UnitStatus = "available" | "hold" | "sold";

type Unit = {
  id: string;
  floor?: number;
  label: string;
  status: UnitStatus;
  priceLabel: string;
  detail: string;
};

/** Deterministic pseudo-random so inventory is stable per property. */
function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function formatCr(crEquiv: number): string {
  if (crEquiv >= 1) return `₹${crEquiv.toFixed(2)} Cr`;
  return `₹${Math.round(crEquiv * 100)} Lac`;
}

const STATUS_META: Record<UnitStatus, { label: string; classes: string; dot: string }> = {
  available: { label: "Available", classes: "bg-navy text-white hover:bg-navy-600", dot: "bg-emerald-500" },
  hold: { label: "On Hold", classes: "bg-orange/80 text-white hover:bg-orange", dot: "bg-orange" },
  sold: { label: "Sold", classes: "bg-line/70 text-muted/70", dot: "bg-muted/50" },
};

function statusFor(seed: number): UnitStatus {
  const r = seeded(seed);
  return r < 0.46 ? "available" : r < 0.72 ? "hold" : "sold";
}

function ApartmentTower({ p }: { p: Property }) {
  const base = priceNum(p.price);
  const bhkNum = p.bhk.match(/(\d)/)?.[1] ?? "2";
  const floors = Array.from({ length: 13 }, (_, i) => 14 - i); // 14 → 2
  const units = ["A", "B", "C", "D"];

  const allUnits = useMemo<Unit[]>(() => {
    const out: Unit[] = [];
    floors.forEach((floor) => {
      units.forEach((u, ui) => {
        const status = statusFor(p.id * 1000 + floor * 37 + ui * 11);
        const factor = (1 + (floor - 2) * 0.015) * [1.06, 1.0, 0.97, 1.03][ui];
        out.push({
          id: `${floor}${u}`,
          floor,
          label: `Unit ${floor}${u}`,
          status,
          priceLabel: formatCr(base * factor),
          detail: `${bhkNum} BHK · ${p.area} · ${["East", "West", "North", "South"][ui]} facing`,
        });
      });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.id]);

  const [selectedId, setSelectedId] = useState<string>(
    allUnits.find((u) => u.status === "available")?.id ?? allUnits[0].id
  );
  const selected = allUnits.find((u) => u.id === selectedId) ?? allUnits[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <div className="rounded-[var(--radius-card)] border border-line bg-soft p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-navy">
          <Building2 size={15} className="text-orange" /> Pick a floor — tap a home
        </div>
        <div className="grid gap-1.5">
          {floors.map((floor) => (
            <div key={floor} className="flex items-center gap-1.5">
              <span className="w-7 shrink-0 text-right text-[11px] font-bold text-muted">{floor}F</span>
              {units.map((u) => {
                const unit = allUnits.find((x) => x.id === `${floor}${u}`)!;
                const meta = STATUS_META[unit.status];
                return (
                  <button
                    key={unit.id}
                    onClick={() => setSelectedId(unit.id)}
                    disabled={unit.status === "sold"}
                    aria-label={`${unit.label}, ${meta.label}`}
                    className={cn(
                      "h-8 flex-1 rounded-[4px] text-[12px] font-bold transition",
                      meta.classes,
                      unit.id === selectedId && "ring-2 ring-orange ring-offset-1",
                      unit.status === "sold" && "cursor-not-allowed line-through"
                    )}
                  >
                    {u}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <Legend />
      </div>
      <UnitDetail unit={selected} p={p} heading="Home details" />
    </div>
  );
}

function PlotMap({ p }: { p: Property }) {
  const base = priceNum(p.price);
  const cols = 8;
  const rows = 4;
  const plots = useMemo<Unit[]>(() => {
    const out: Unit[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const n = r * cols + c + 1;
        const status = statusFor(p.id * 777 + n * 13);
        out.push({
          id: `P-${n}`,
          label: `Plot ${n}`,
          status,
          priceLabel: formatCr(base * (0.92 + seeded(n * 3 + p.id) * 0.22)),
          detail: `${p.area} · ${n % 2 === 0 ? "East" : "West"} facing · ${30 + (n % 5) * 10} ft road`,
        });
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.id]);

  const [selectedId, setSelectedId] = useState<string>(
    plots.find((u) => u.status === "available")?.id ?? plots[0].id
  );
  const selected = plots.find((u) => u.id === selectedId) ?? plots[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="rounded-[var(--radius-card)] border border-line bg-soft p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-navy">
          <LayoutGrid size={15} className="text-orange" /> Community layout — tap a plot
        </div>
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {plots.map((plot) => {
            const meta = STATUS_META[plot.status];
            return (
              <button
                key={plot.id}
                onClick={() => setSelectedId(plot.id)}
                disabled={plot.status === "sold"}
                aria-label={`${plot.label}, ${meta.label}`}
                className={cn(
                  "flex aspect-[4/3] items-center justify-center rounded-[4px] text-[11px] font-bold transition sm:text-[12px]",
                  meta.classes,
                  plot.id === selectedId && "ring-2 ring-orange ring-offset-1",
                  plot.status === "sold" && "cursor-not-allowed line-through"
                )}
              >
                {plot.id.replace("P-", "")}
              </button>
            );
          })}
        </div>
        <div aria-hidden className="relative my-3 h-px bg-line">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-soft px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
            40 ft main road
          </span>
        </div>
        <Legend />
      </div>
      <UnitDetail unit={selected} p={p} heading="Plot details" />
    </div>
  );
}

function Legend() {
  return (
    <div className="mt-4 flex flex-wrap gap-4 text-[11.5px] font-semibold text-muted">
      {(Object.keys(STATUS_META) as UnitStatus[]).map((s) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className={cn("h-2.5 w-2.5 rounded-full", STATUS_META[s].dot)} />
          {STATUS_META[s].label}
        </span>
      ))}
    </div>
  );
}

function UnitDetail({ unit, p, heading }: { unit: Unit; p: Property; heading: string }) {
  const meta = STATUS_META[unit.status];
  return (
    <div className="card flex flex-col p-6 sm:p-7">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange">{heading}</span>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-serif text-[26px] font-semibold">{unit.label}</h3>
        <span className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-muted">
          <span className={cn("h-2 w-2 rounded-full", meta.dot)} /> {meta.label}
        </span>
      </div>
      <p className="mt-1.5 text-[14px] text-muted">{unit.detail}</p>
      <div className="mt-5 border-t border-line pt-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted">Indicative price</span>
        <div className="font-serif text-[30px] font-semibold leading-tight text-navy">{unit.priceLabel}</div>
        <span className="text-[12px] text-muted"> at {p.rate} · {p.title}</span>
      </div>
      <div className="mt-auto pt-6">
        {unit.status === "sold" ? (
          <p className="rounded-lg bg-soft p-4 text-[13px] font-semibold text-muted">
            This home is sold. Similar available homes are highlighted in navy — pick one to enquire.
          </p>
        ) : (
          <Link href="/contact" className="btn btn-accent w-full">
            Enquire About This {unit.floor ? "Home" : "Plot"} <ArrowRight size={16} />
          </Link>
        )}
        <p className="mt-3 text-center text-[11.5px] text-muted">
          Availability shown is indicative — please confirm with our team.
        </p>
      </div>
    </div>
  );
}

export default function InventoryExplorer({ p }: { p: Property }) {
  if (p.type === "Plots") return <PlotMap p={p} />;
  if (p.type === "Apartments") return <ApartmentTower p={p} />;
  return (
    <div className="card grid gap-4 p-7 sm:grid-cols-3">
      {[
        { title: "Ground Floor", text: "Living, dining & kitchen with garden utility" },
        { title: "First Floor", text: "Family lounge and guest bedroom" },
        { title: "Terrace Level", text: "Master suite with private sit-out" },
      ].map((f) => (
        <div key={f.title} className="rounded-lg bg-soft p-5">
          <h3 className="mb-1.5 font-serif text-[18px]">{f.title}</h3>
          <p className="text-[13px] text-muted">{f.text}</p>
        </div>
      ))}
    </div>
  );
}
