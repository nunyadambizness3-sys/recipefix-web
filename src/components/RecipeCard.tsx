"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Recipe } from "@/data/recipes";

const aspectClass: Record<string, string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

interface Props {
  recipe: Recipe;
  isSaved: boolean;
  onToggleSaved: (id: string) => void;
}

export default function RecipeCard({ recipe, isSaved, onToggleSaved }: Props) {
  const [imgFailed, setImgFailed] = useState(false);
  const imgAspect = aspectClass[recipe.imageAspect ?? "wide"] ?? aspectClass.wide;

  return (
    <div className="relative group">
      <Link href={`/recipe/${recipe.id}`} className="block">
        <div className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300" style={{ backgroundColor: "#2d5a3d" }}>
          <div className={`relative overflow-hidden flex items-center justify-center ${imgAspect}`} style={{ backgroundColor: "#2d5a3d" }}>
            {imgFailed ? (
              <svg className="w-14 h-14 opacity-20" style={{ color: "#a8c5b0" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            ) : (
              <Image
                src={recipe.imageUrl}
                alt={recipe.name}
                fill
                unoptimized
                sizes="50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => setImgFailed(true)}
              />
            )}
          </div>
          <div className="p-4 pr-12">
            <h2 className="font-semibold text-white text-base leading-snug">
              {recipe.name}
            </h2>
            <div className="flex items-center gap-1 mt-2 text-sm" style={{ color: "#a8c5b0" }}>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
              </svg>
              <span>{recipe.cookTime}</span>
              <span className="mx-1">·</span>
              <span>{recipe.servings} servings</span>
            </div>
            {recipe.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {recipe.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "#1a3a2a", color: "#a8c5b0" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>

      {/* Bookmark — outside Link so clicks don't trigger navigation */}
      <button
        onClick={() => onToggleSaved(recipe.id)}
        aria-label={isSaved ? "Unsave recipe" : "Save recipe"}
        className="absolute bottom-4 right-4 z-10 w-7 h-7 flex items-center justify-center rounded-full transition-all duration-150"
        style={{ backgroundColor: isSaved ? "#f97316" : "#1a3a2a" }}
      >
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill={isSaved ? "white" : "none"} stroke={isSaved ? "white" : "#a8c5b0"} strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </button>
    </div>
  );
}
