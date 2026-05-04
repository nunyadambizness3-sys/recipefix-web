"use client";

import { Ingredient } from "@/data/recipes";

interface Props {
  ingredient: Ingredient;
  active: boolean;
  onClick: (id: string) => void;
}

export default function IngredientPill({ ingredient, active, onClick }: Props) {
  return (
    <button
      onClick={() => onClick(ingredient.id)}
      className={`inline-flex items-center gap-1 mx-0.5 px-2.5 py-0.5 rounded-full text-sm font-medium border transition-all duration-150 cursor-pointer align-baseline
        ${
          active
            ? "bg-orange-500 border-orange-500 text-white shadow-md scale-105"
            : "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 hover:border-orange-300"
        }`}
      aria-pressed={active}
    >
      <span className="font-semibold">{ingredient.quantity}</span>
      <span className="opacity-75">{ingredient.unit}</span>
      <span>{ingredient.name}</span>
    </button>
  );
}
