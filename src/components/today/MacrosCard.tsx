import type { Macros } from "@/types";
import { BentoCard } from "./BentoCard";
export function MacrosCard({ macros, goals }: { macros: Macros; goals: Macros }) {
  const items: [string, keyof Macros][] = [["Proteína", "protein"], ["Carbs", "carbs"], ["Grasas", "fat"]];
  return (
    <BentoCard>
      <p className="text-sm text-muted-foreground">Macros</p>
      <div className="mt-4 space-y-3">
        {items.map(([l, k]) => (
          <div key={k}>
            <div className="flex justify-between text-xs"><span>{l}</span><span className="tabular-nums text-muted-foreground">{macros[k]}/{goals[k]}g</span></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (macros[k] / goals[k]) * 100)}%` }} /></div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
