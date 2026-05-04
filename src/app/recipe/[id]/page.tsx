import { notFound } from "next/navigation";
import { getRecipeById, recipes } from "@/data/recipes";
import RecipeDetail from "@/components/RecipeDetail";

export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) notFound();

  return <RecipeDetail recipe={recipe} />;
}
