"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Selector } from "@astryxdesign/core/Selector";
import Magnetic from "@/components/ui/Magnetic";

const TYPES = ["Apartments", "Plots", "Villas"];
const CITIES = ["Chennai", "Coimbatore"];
const BUDGETS = ["1 BHK", "2 BHK", "3 BHK", "4 BHK", "Plot"];

function Field({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <div className="px-2 py-2 md:px-3">
      <span className="field-label">{label}</span>
      <Selector
        label={label}
        isLabelHidden
        variant="ghost"
        size="md"
        width="100%"
        options={options}
        value={value || undefined}
        onChange={(v) => onChange(v ?? "")}
        placeholder={placeholder}
      />
    </div>
  );
}

export default function SearchBar() {
  const router = useRouter();
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (city) params.set("city", city);
    if (budget) params.set("bhk", budget);
    router.push(`/properties${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={submit}
      className="grid w-full max-w-[960px] grid-cols-1 gap-1 rounded-2xl bg-white p-2 text-ink shadow-[0_18px_50px_rgba(0,28,102,.25)] sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-center"
      role="search"
      aria-label="Property search"
    >
      <div className="lg:border-r lg:border-line">
        <Field label="Property Type" value={type} onChange={setType} options={TYPES} placeholder="Select type" />
      </div>
      <div className="border-t border-line lg:border-t-0 lg:border-r">
        <Field label="City" value={city} onChange={setCity} options={CITIES} placeholder="Select city" />
      </div>
      <div className="border-t border-line lg:border-t-0">
        <Field label="Budget / BHK" value={budget} onChange={setBudget} options={BUDGETS} placeholder="Any BHK" />
      </div>
      <Magnetic strength={0.15}>
        <button type="submit" className="btn btn-accent m-1.5 w-full lg:w-auto">
          <Search size={17} /> Search
        </button>
      </Magnetic>
    </form>
  );
}
