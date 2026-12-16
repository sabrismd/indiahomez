"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export default function SaveButton({ id, block = false }: { id: number; block?: boolean }) {
  const favs = useFavorites();
  const saved = favs.includes(id);
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(id)}
      aria-pressed={saved}
      className={cn("btn btn-outline !py-3 !text-[13px]", block && "w-full")}
    >
      <motion.span key={String(saved)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 14 }}>
        <Heart size={15} className={cn(saved && "fill-orange text-orange")} />
      </motion.span>
      {saved ? "Saved" : "Save Property"}
    </button>
  );
}
