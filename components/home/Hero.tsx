"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, Moon, Sun, Sunset } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import Counter from "@/components/ui/Counter";
import SearchBar from "@/components/home/SearchBar";
import Magnetic from "@/components/ui/Magnetic";
import Link from "next/link";

const META = [
  { count: 1200, suffix: "+", label: "Verified Listings" },
  { count: 8, suffix: "+", label: "Prime Cities" },
  { count: 15, suffix: "K+", label: "Happy Families" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [hour, setHour] = useState(18); // 0 afternoon → 100 night
  const day = hour / 100;
  const sunsetOpacity = Math.sin(Math.min(day * 1.12, 1) * Math.PI) * 0.5;
  const nightOpacity = Math.pow(Math.max(0, Math.min(1, (day - 0.52) / 0.48)), 1.5) * 0.72;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy pt-[74px] text-white"
    >
      {/* Background plate with slow parallax */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,150,40,.28),rgba(254,102,1,.14)_45%,rgba(0,28,102,.22))]"
        style={{ opacity: sunsetOpacity }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,10,38,.92),rgba(0,28,102,.5)_55%,rgba(4,10,38,.7))]"
        style={{ opacity: nightOpacity }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_15%,rgba(254,102,1,.22),transparent_55%)]"
      />
      {/* Ambient orbs */}
      <div aria-hidden className="animate-float absolute -left-24 top-[18%] h-[380px] w-[380px] rounded-full bg-orange/15 blur-[80px]" />
      <div aria-hidden className="animate-float absolute -right-28 bottom-[-10%] h-[460px] w-[460px] rounded-full bg-navy-500/40 blur-[90px] [animation-delay:-3s]" />

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="container-x relative z-10 py-16 md:py-24"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#ffd9bf]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-orange" />
            <span className="absolute inset-0 rounded-full bg-orange [animation:pulse-ring_2.2s_ease-out_infinite]" />
          </span>
          Verified · Trusted · Premium
        </motion.div>

        <SplitText as="h1" className="max-w-[860px] text-balance font-serif text-[clamp(42px,7vw,76px)] font-semibold leading-[1.02] tracking-[-0.02em] text-white">
          Find your <em className="italic text-orange">dream home</em> in the heart of India.
        </SplitText>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-[560px] text-[16px] leading-relaxed text-white/80 md:text-[18px]"
        >
          Discover handpicked, verified residential properties — apartments, plots and villas
          across India&apos;s most sought-after locations. Buy, sell or rent with confidence.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9"
        >
          <SearchBar />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-11 flex flex-wrap gap-x-12 gap-y-6"
        >
          {META.map((m) => (
            <div key={m.label} className="flex flex-col">
              <b className="font-serif text-[32px] font-semibold leading-none text-white md:text-[36px]">
                <Counter to={m.count} suffix={m.suffix} />
              </b>
              <span className="mt-1.5 text-[12.5px] text-white/65">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Day → night slider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 right-5 z-10 hidden items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-white backdrop-blur-md md:flex lg:right-8"
      >
        <Sun size={16} className="shrink-0 text-[#ffb37d]" />
        <input
          type="range"
          min={0}
          max={100}
          value={hour}
          onChange={(e) => setHour(+e.target.value)}
          aria-label="Time of day — afternoon to night"
          className="w-32 cursor-pointer lg:w-40"
          style={{ accentColor: "#FE6601" }}
        />
        <Sunset size={16} className="shrink-0 text-orange" />
        <Moon size={16} className="shrink-0 text-[#9db8ff]" />
        <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 xl:block">
          Pick your hour
        </span>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 md:flex"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </motion.div>

      {/* Explore CTA on the right edge */}
      <Magnetic className="absolute bottom-24 right-8 z-10 hidden xl:block" strength={0.3}>
        <Link
          href="/properties"
          className="group flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-white/25 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-orange hover:bg-orange hover:text-white"
        >
          Explore
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Magnetic>
    </section>
  );
}
