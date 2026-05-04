"use client";

import { useState } from "react";
import { Recipe } from "@/data/recipes";
import RecipeCard from "./RecipeCard";
import FilterBar from "./FilterBar";
import { useSaved } from "@/hooks/useSaved";
import UpgradeModal from "./UpgradeModal";

export default function RecipeFeed({ recipes }: { recipes: Recipe[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [showUpgrade, setShowUpgrade] = useState(false);
  const { saved, toggle } = useSaved();

  function handleToggle(id: string) {
    const ok = toggle(id);
    if (!ok) setShowUpgrade(true);
  }

  const q = query.trim().toLowerCase();

  const filtered = recipes
    .filter((r) =>
      activeCategory === "All"
        ? true
        : activeCategory === "Saved"
        ? saved.has(r.id)
        : r.tags.includes(activeCategory)
    )
    .filter((r) =>
      q === ""
        ? true
        : r.name.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q)) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q))
    );

  return (
    <div>
      {/* Filter + search row */}
      <div className="grid grid-cols-2 gap-4 items-start">
        <FilterBar active={activeCategory} onChange={setActiveCategory} />
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "#a8c5b0" }}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7 7 0 1116.65 16.65z" />
          </svg>
          <input
            type="text"
            placeholder="Search recipes, ingredients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full text-sm text-white placeholder-white/40 border border-white/20 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
            style={{ backgroundColor: "#2d5a3d" }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="text-4xl mb-3">{activeCategory === "Saved" ? "🔖" : "🍽️"}</span>
          <p className="text-green-200 font-medium">
            {activeCategory === "Saved"
              ? "No saved recipes yet — bookmark any recipe to save it."
              : q
              ? `No recipes matching "${query}".`
              : `No recipes in "${activeCategory}" yet.`}
          </p>
          <button
            onClick={() => { setQuery(""); setActiveCategory("All"); }}
            className="mt-4 text-sm text-orange-400 hover:underline"
          >
            Show all recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 mt-6 items-start">
          <div className="flex flex-col gap-3">
            {filtered.filter((_, i) => i % 3 === 0).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} isSaved={saved.has(recipe.id)} onToggleSaved={handleToggle} />
            ))}
          </div>
          <div className="flex flex-col gap-3 mt-10">
            {filtered.filter((_, i) => i % 3 === 1).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} isSaved={saved.has(recipe.id)} onToggleSaved={handleToggle} />
            ))}
          </div>
          <div className="flex flex-col gap-3 mt-5">
            {filtered.filter((_, i) => i % 3 === 2).map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} isSaved={saved.has(recipe.id)} onToggleSaved={handleToggle} />
            ))}
          </div>
        </div>
      )}

      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
}
