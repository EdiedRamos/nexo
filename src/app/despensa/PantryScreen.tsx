"use client";

import Link from "next/link";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { MealSelector } from "@/components/pantry/MealSelector";
import { PantryCard } from "@/components/pantry/PantryCard";
import { RecipeCard } from "@/components/pantry/RecipeCard";
import { mockPantry, mockRecipes } from "@/mocks/pantry";
import { useDiary } from "@/services/diary";
import { recipeService } from "@/services/pantry";
import type { Meal, PantryItem, Recipe } from "@/types";

const initialRecipe = mockRecipes.find((recipe) => recipe.meal === "Almuerzo") as Recipe;

export default function PantryScreen() {
  const [items, setItems] = useState<PantryItem[]>(mockPantry);
  const [input, setInput] = useState("");
  const [meal, setMeal] = useState<Meal>("Almuerzo");
  const [recipe, setRecipe] = useState<Recipe>(initialRecipe);
  const [registered, setRegistered] = useState(false);
  const [generating, setGenerating] = useState(false);
  const { logFood } = useDiary();

  const addItem = () => {
    const name = input.trim();
    if (!name) return;
    if (items.some((item) => item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      toast.info("Ese ingrediente ya está en tu despensa");
      return;
    }
    setItems((current) => [...current, { id: `p-${Date.now()}`, name }]);
    setInput("");
  };

  const generateRecipe = async (selectedMeal: Meal) => {
    setGenerating(true);
    const nextRecipe = await recipeService.generate(selectedMeal, items);
    setRecipe(nextRecipe);
    setRegistered(false);
    setGenerating(false);
  };

  const changeMeal = (nextMeal: Meal) => {
    setMeal(nextMeal);
    void generateRecipe(nextMeal);
  };

  const registerRecipe = () => {
    logFood({ name: recipe.title, grams: 1, kcal: recipe.kcal, meal: recipe.meal });
    setRegistered(true);
    toast.success(`${recipe.kcal} kcal añadidas a tu balance`);
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-32 pt-8">
      <PageHeader
        eyebrow="Cocina inteligente"
        title="Despensa & Recetas"
        description="Aprovecha lo que ya tienes en casa."
      />
      <div className="space-y-4">
        <PantryCard
          items={items}
          value={input}
          onValueChange={setInput}
          onAdd={addItem}
          onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
        />
        <section aria-label="Generador de recetas" className="space-y-3">
          <MealSelector value={meal} onChange={changeMeal} />
          <button
            type="button"
            disabled={generating || items.length === 0}
            onClick={() => void generateRecipe(meal)}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card py-3 text-sm font-semibold disabled:opacity-40"
          >
            <RefreshCw className={generating ? "size-4 animate-spin" : "size-4"} />
            {generating ? "Preparando idea…" : "Generar receta con mis ingredientes"}
          </button>
        </section>
        <RecipeCard recipe={recipe} registered={registered} onRegister={registerRecipe} />
        {registered && (
          <Link href="/" className="block text-center text-sm font-semibold text-primary">
            Ver mi balance actualizado
          </Link>
        )}
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          Las recetas son datos de ejemplo. La generación con IA se conectará después.
        </p>
      </div>
    </main>
  );
}
