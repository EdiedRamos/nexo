import { Check, ChefHat, Clock3, Flame, Sparkles } from "lucide-react";
import type { Recipe } from "@/types";
import { BentoCard } from "@/components/today/BentoCard";

export function RecipeCard({ recipe, registered, onRegister }: { recipe: Recipe; registered: boolean; onRegister: () => void }) {
  return (
    <BentoCard className="overflow-hidden p-0">
      <div className="relative h-52 overflow-hidden">
        <img src={recipe.imageUrl} alt={recipe.title} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-md"><Sparkles className="size-3.5" /> Receta IA · ejemplo</div>
        <div className="absolute bottom-4 left-4 flex gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold tabular-nums text-primary-foreground"><Flame className="size-3.5" /> {recipe.kcal} kcal</span>
          <span className="flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1.5 text-xs font-semibold tabular-nums backdrop-blur-md"><Clock3 className="size-3.5" /> {recipe.minutes} min</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start gap-3">
          <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground"><ChefHat className="size-4" /></span>
          <div><h2 className="text-xl font-bold leading-tight">{recipe.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{recipe.description}</p></div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-chip p-3 text-center">
          {[["Proteína", recipe.macros.protein], ["Carbs", recipe.macros.carbs], ["Grasas", recipe.macros.fat]].map(([label, value]) => <div key={label}><p className="text-lg font-bold tabular-nums">{value} g</p><p className="text-[11px] text-muted-foreground">{label}</p></div>)}
        </div>
        <div className="mt-5"><h3 className="text-sm font-semibold">Ingredientes</h3><ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">{recipe.ingredients.map((ingredient) => <li key={ingredient} className="flex items-start gap-2 text-xs text-muted-foreground"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />{ingredient}</li>)}</ul></div>
        <div className="mt-5"><h3 className="text-sm font-semibold">Preparación</h3><ol className="mt-3 space-y-3">{recipe.steps.map((step, index) => <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold tabular-nums text-foreground">{index + 1}</span>{step}</li>)}</ol></div>
        <button type="button" disabled={registered} onClick={onRegister} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground disabled:bg-success disabled:text-background">
          {registered ? <><Check className="size-4" /> Registrada en tu diario</> : "Ya la preparé (Registrar en diario)"}
        </button>
      </div>
    </BentoCard>
  );
}
