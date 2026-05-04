"use client";

import { useState, useEffect, useCallback } from "react";

const KEY = "recipefix-saved";
export const FREE_LIMIT = 5;

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function persist(ids: Set<string>) {
  localStorage.setItem(KEY, JSON.stringify([...ids]));
}

export function useSaved() {
  const [saved, setSaved] = useState<Set<string>>(new Set());

  useEffect(() => {
    setSaved(load());
  }, []);

  // Returns true if toggled, false if blocked by free limit
  const toggle = useCallback((id: string): boolean => {
    const isRemoving = saved.has(id);
    if (!isRemoving && saved.size >= FREE_LIMIT) return false;
    const next = new Set(saved);
    isRemoving ? next.delete(id) : next.add(id);
    persist(next);
    setSaved(next);
    return true;
  }, [saved]);

  return { saved, toggle, isAtLimit: saved.size >= FREE_LIMIT };
}
