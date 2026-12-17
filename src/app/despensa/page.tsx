import PantryScreen from "./PantryScreen";
import { pageMetadata } from "@/lib/metadata";
import { mockRecipes } from "@/mocks/pantry";

export const metadata = pageMetadata(
  "Despensa y recetas IA | nexo",
  "Organiza tus ingredientes y descubre recetas según tu comida del día.",
  mockRecipes.find((recipe) => recipe.meal === "Almuerzo")?.imageUrl,
);

export default function Page() {
  return <PantryScreen />;
}
