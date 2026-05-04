"use client";

import { useState, useRef, useEffect } from "react";

export const CATEGORIES = [
  "All",
  "Lunch",
  "Dinner",
  "Breakfast",
  "Quick",
  "Vegetarian",
  "Italian",
  "Indian",
  "Asian",
  "Mediterranean",
  "Mexican",
  "American",
  "Middle Eastern",
  "African",
  "Caribbean",
  "South American",
  "European",
  "Dessert",
  "Spicy",
  "Soup",
  "Munchies",
  "Saved",
];

interface Props {
  active: string;
  onChange: (category: string) => void;
}

export default function FilterBar({ active, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between pl-4 pr-3 py-2 rounded-full text-sm font-medium border border-white/20 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
        style={{ backgroundColor: "#2d5a3d" }}
      >
        <span>{active}</span>
        <svg
          className={`w-4 h-4 ml-2 text-white/60 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <div
          className="absolute left-0 top-full mt-2 z-20 rounded-2xl border border-white/10 shadow-xl p-3"
          style={{ backgroundColor: "#1a3a2a", minWidth: "100%" }}
        >
          <div className="grid grid-cols-2 gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { onChange(cat); setOpen(false); }}
                className="text-left px-3 py-1.5 rounded-lg text-sm transition-colors duration-100"
                style={
                  active === cat
                    ? { backgroundColor: "#f97316", color: "white" }
                    : { color: "#a8c5b0" }
                }
                onMouseEnter={(e) => {
                  if (active !== cat) (e.currentTarget as HTMLElement).style.backgroundColor = "#2d5a3d";
                }}
                onMouseLeave={(e) => {
                  if (active !== cat) (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
