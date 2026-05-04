"use client";

import { useState, useEffect, useCallback } from "react";

const KEY = "recipefix-munchies";

function load(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function save(ids: Set<string>) {
  localStorage.setItem(KEY, JSON.stringify([...ids]));
}

export function useMunchies() {
  const [munchies, setMunchies] = useState<Set<string>>(new Set());

  useEffect(() => {
    setMunchies(load());
  }, []);

  const toggle = useCallback((id: string) => {
    setMunchies((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      save(next);
      return next;
    });
  }, []);

  const has = useCallback((id: string) => munchies.has(id), [munchies]);

  return { munchies, toggle, has };
}
