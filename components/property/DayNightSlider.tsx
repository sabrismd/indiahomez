"use client";

import { useState } from "react";
import { Moon, Sun, Sunset } from "lucide-react";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** "Pick your hour" — drag from afternoon to night over a property photo. */
export default function DayNightSlider({ img, alt }: { img: string; alt: string }) {
  const [t, setT] = useState(18); // 0 afternoon .. 100 night
  const day = t / 100;
  const sunset = Math.sin(clamp01(day * 1.12) * Math.PI) * 0.6;
  const night = clamp01((day - 0.52) / 0.48) ** 1.5 * 0.78;
  const label = day < 0.34 ? "Afternoon" : day < 0.68 ? "Golden Hour" : "Night Falls";
  const sunLeft = 6 + day * 86;

  return (
    <div className="relative h-[300px] overflow-hidden rounded-[var(--radius-card)] md:h-[380px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-150"
        style={{ filter: `brightness(${1 - night * 0.38}) saturate(${1 + sunset * 0.35})` }}
        loading="lazy"
      />
      {/* Golden-hour wash */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,150,40,.32),rgba(254,102,1,.18)_45%,rgba(0,28,102,.25))]"
        style={{ opacity: sunset }}
      />
      {/* Nightfall */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,38,.9),rgba(0,28,102,.45)_60%,rgba(4,10,38,.65))]"
        style={{ opacity: night }}
      />
      {/* Travelling sun glow */}
      <div
        aria-hidden
        className="absolute top-[10%] h-28 w-28 -translate-x-1/2 rounded-full bg-orange/70 blur-2xl transition-[left] duration-150"
        style={{ left: `${sunLeft}%`, opacity: 0.25 + sunset }}
      />

      <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-full bg-navy/65 px-5 py-3 text-white backdrop-blur-md md:inset-x-8">
        <Sun size={17} className="shrink-0 text-[#ffb37d]" />
        <input
          type="range"
          min={0}
          max={100}
          value={t}
          onChange={(e) => setT(+e.target.value)}
          aria-label="Time of day from afternoon to night"
          className="w-full cursor-pointer"
          style={{ accentColor: "#FE6601" }}
        />
        <Sunset size={17} className="hidden shrink-0 text-orange sm:block" />
        <Moon size={17} className="shrink-0 text-[#9db8ff]" />
        <span className="hidden w-28 shrink-0 text-right text-[12px] font-bold uppercase tracking-wider sm:block">
          {label}
        </span>
      </div>
    </div>
  );
}
