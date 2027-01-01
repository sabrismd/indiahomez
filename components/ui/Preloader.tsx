"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SITE } from "@/lib/site";

/** Vinara-style logo preloader: brand mark + progress sweep, then the page lifts away. */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setGone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setDone(true), 1050);
    // Hard fallback: never trap the page behind the preloader, even if
    // animation frames are throttled (background tab, battery saver).
    const hard = setTimeout(() => {
      setGone(true);
      document.body.style.overflow = "";
    }, 2100);
    return () => {
      clearTimeout(t);
      clearTimeout(hard);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (gone) return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading IndiaHomez"
      animate={{ y: done ? "-100%" : "0%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (done) setGone(true);
      }}
      className="fixed inset-0 z-[400] flex flex-col items-center justify-center bg-navy"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(254,102,1,.16),transparent_55%)]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${SITE.basePath}/images/logo-mark.png`} alt="IndiaHomez" className="h-24 w-auto brightness-0 invert md:h-28" />
        <div className="mt-7 h-[3px] w-44 overflow-hidden rounded-full bg-white/15">
          <motion.div
            className="h-full bg-gradient-to-r from-orange to-[#ffb37d]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <span className="mt-4 text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">
          Premium Living
        </span>
      </motion.div>
    </motion.div>
  );
}
