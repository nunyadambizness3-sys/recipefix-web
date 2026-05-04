"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Recipe, Ingredient } from "@/data/recipes";
import IngredientPill from "./IngredientPill";

function parseDirection(
  text: string,
  ingredients: Ingredient[],
  activeId: string | null,
  onPillClick: (id: string) => void
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\{\{([\w-]+)\}\}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const ingredient = ingredients.find((i) => i.id === match![1]);
    if (ingredient) {
      parts.push(
        <IngredientPill
          key={key++}
          ingredient={ingredient}
          active={activeId === ingredient.id}
          onClick={onPillClick}
        />
      );
    } else {
      parts.push(match[0]);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const [activeIngredientId, setActiveIngredientId] = useState<string | null>(null);

  const handlePillClick = useCallback((id: string) => {
    setActiveIngredientId((prev) => (prev === id ? null : id));
    document.getElementById(`ing-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  return (
    <div className="min-h-screen bg-[#1a3a2a]">
      <header className="sticky top-0 z-10 px-4 py-3 flex items-center gap-3" style={{ backgroundColor: "#122a1e" }}>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm transition-colors"
          style={{ color: "#a8c5b0" }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Feed
        </Link>
        <span style={{ color: "#2d5a3d" }}>|</span>
        <span className="text-sm font-medium text-white truncate">{recipe.name}</span>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left column: image + meta + ingredients */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-md" style={{ aspectRatio: "4/3" }}>
              <Image
                src={recipe.imageUrl}
                alt={recipe.name}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white mb-2">{recipe.name}</h1>
              <div className="flex flex-wrap gap-3 text-sm" style={{ color: "#a8c5b0" }}>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                  </svg>
                  Cook: {recipe.cookTime}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H8v-2.414a2 2 0 01.586-1.414z" />
                  </svg>
                  Prep: {recipe.prepTime}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" />
                  </svg>
                  Serves {recipe.servings}
                </span>
              </div>
            </div>

            {/* Ingredients list */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-white">Ingredients</h2>
                <a
                  href={`https://www.instacart.com/store/s?k=${encodeURIComponent(recipe.name + " ingredients")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white transition-opacity hover:opacity-80"
                  style={{ backgroundColor: "#43b02a" }}
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-9-4h4" />
                  </svg>
                  Shop on Instacart
                </a>
              </div>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing) => (
                  <li
                    key={ing.id}
                    id={`ing-${ing.id}`}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
                      activeIngredientId === ing.id
                        ? "bg-orange-100 border border-orange-300 text-orange-900"
                        : "border text-white"
                    }`}
                    style={activeIngredientId === ing.id ? {} : { backgroundColor: "#2d5a3d", borderColor: "rgba(255,255,255,0.08)" }}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-semibold shrink-0">
                        {ing.quantity} {ing.unit}
                      </span>
                      <span style={{ color: "#a8c5b0" }}>{ing.name}</span>
                    </div>
                    <a
                      href={`https://www.instacart.com/store/s?k=${encodeURIComponent(ing.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full transition-opacity hover:opacity-80"
                      style={{ backgroundColor: "#43b02a", color: "white" }}
                    >
                      + Add
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: directions */}
          <div className="lg:col-span-3">
            <h2 className="text-lg font-semibold text-white mb-4">Directions</h2>
            <p className="text-xs text-green-300 mb-5 italic">
              Tap an ingredient pill in the steps to highlight it in the list.
            </p>
            <ol className="space-y-6">
              {recipe.directions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex-none w-8 h-8 rounded-full bg-orange-500 text-white text-sm font-bold flex items-center justify-center mt-0.5 shadow-sm">
                    {i + 1}
                  </span>
                  <p className="text-green-100 leading-relaxed pt-1">
                    {parseDirection(step, recipe.ingredients, activeIngredientId, handlePillClick)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
