"use client";

import { useSyncExternalStore } from "react";

const KEY = "ihz_favs";
const EMPTY: number[] = [];
let cache: number[] | null = null;
const listeners = new Set<() => void>();

function read(): number[] {
  if (typeof window === "undefined") return EMPTY;
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(parsed) ? parsed.filter((n) => typeof n === "number") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = () => {
    cache = null;
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function toggleFavorite(id: number): boolean {
  const favs = read();
  const has = favs.includes(id);
  const next = has ? favs.filter((x) => x !== id) : [...favs, id];
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
  return !has;
}

export function useFavorites(): number[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
