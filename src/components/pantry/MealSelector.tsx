import type { Meal } from "@/types";
import { cn } from "@/lib/utils";

const meals: Meal[] = ["Desayuno", "Almuerzo", "Cena", "Snack"];

export function MealSelector({ value, onChange }: { value: Meal; onChange: (meal: Meal) => void }) {
  return (
    <div aria-label="Tipo de comida" className="flex gap-1 rounded-full border border-border bg-card p-1.5">
      {meals.map((meal) => (
        <button key={meal} type="button" aria-pressed={value === meal} onClick={() => onChange(meal)} className={cn("flex-1 rounded-full px-2 py-2.5 text-xs font-semibold transition-colors", value === meal ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>{meal}</button>
      ))}
    </div>
  );
}
