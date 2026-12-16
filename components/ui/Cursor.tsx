"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** Custom cursor: dot + trailing ring that grows over interactive elements. */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30 });
  const ry = useSpring(y, { stiffness: 350, damping: 30 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setHovering(!!t.closest("a, button, [role=button], input, select, textarea, label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[250] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[249] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/60"
        style={{ x: rx, y: ry }}
        animate={{ width: hovering ? 56 : 30, height: hovering ? 56 : 30, opacity: hovering ? 0.9 : 0.5 }}
        transition={{ duration: 0.25 }}
      />
    </>
  );
}
