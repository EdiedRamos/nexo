import { mockPantry, mockRecipes } from "@/mocks/pantry";
import type { Meal, PantryItem, Recipe } from "@/types";

export const pantryRepository = {
  getItems: async (): Promise<PantryItem[]> => mockPantry.map((item) => ({ ...item })),
};

/** Puente preparado para Gemini Flash; devuelve recetas de ejemplo por ahora. */
export const recipeService = {
  generate: async (meal: Meal, _pantry: PantryItem[]): Promise<Recipe> => {
    const recipe = mockRecipes.find((item) => item.meal === meal) ?? mockRecipes[0];
    if (!recipe) throw new Error("No hay recetas de ejemplo disponibles");
    return { ...recipe, ingredients: [...recipe.ingredients], steps: [...recipe.steps] };
  },
};
