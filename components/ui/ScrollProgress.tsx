"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin brand progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[300] h-[3px] origin-left bg-gradient-to-r from-orange to-[#ffb37d]"
      style={{ scaleX }}
    />
  );
}
