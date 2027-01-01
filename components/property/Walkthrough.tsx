"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export type Room = { name: string; img: string };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Drag-to-pan "walk through" viewer — the room fills the frame, drag to look around. */
export default function Walkthrough({ rooms, title }: { rooms: Room[]; title: string }) {
  const [roomIdx, setRoomIdx] = useState(0);
  const [pos, setPos] = useState(0.5);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startPos: number } | null>(null);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { startX: e.clientX, startPos: pos };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const w = boxRef.current?.clientWidth ?? 800;
    setPos(clamp01(drag.current.startPos - ((e.clientX - drag.current.startX) / w) * 1.7));
  };
  const end = () => {
    drag.current = null;
  };

  const room = rooms[roomIdx] ?? rooms[0];
  if (!room) return null;

  return (
    <div>
      <div
        ref={boxRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
        className="relative h-[340px] touch-pan-y cursor-grab select-none overflow-hidden rounded-[var(--radius-card)] active:cursor-grabbing md:h-[440px]"
        role="img"
        aria-label={`${title} — ${room.name}. Drag to look around.`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={room.img}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.img}
              alt={`${title} — ${room.name}`}
              draggable={false}
              className="h-full w-[180%] max-w-none object-cover will-change-transform"
              style={{ transform: `translateX(${-pos * 44.44}%)` }}
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-navy/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
          <MoveHorizontal size={13} className="text-orange" /> Drag to look around
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-bold text-navy">
          {room.name}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {rooms.map((r, i) => (
          <button
            key={r.name}
            onClick={() => setRoomIdx(i)}
            className={cn(
              "rounded-full border px-4 py-2 text-[12.5px] font-semibold transition",
              i === roomIdx
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-body hover:border-navy hover:text-navy"
            )}
          >
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
