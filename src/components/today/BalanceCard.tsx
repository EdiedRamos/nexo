import { Flame, Target, Utensils } from "lucide-react";
import { BentoCard } from "./BentoCard";
import { Ring } from "./Ring";
const fmt = (n: number) => n.toLocaleString("en-US");
export function BalanceCard({ goal, food, exercise, available }: { goal: number; food: number; exercise: number; available: number }) {
  const rows = [{ icon: Target, label: "Meta", v: goal }, { icon: Utensils, label: "Comida", v: food }, { icon: Flame, label: "Ejercicio", v: exercise }];
  return (
    <BentoCard>
      <p className="text-sm text-muted-foreground">Tu Balance Diario</p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <ul className="min-w-0 space-y-4">
          {rows.map(({ icon: I, label, v }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted"><I className="size-4 text-muted-foreground" /></span>
              <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-lg font-semibold tabular-nums">{fmt(v)}</p></div>
            </li>
          ))}
        </ul>
        <Ring value={available} max={goal + exercise}>
          <span className="text-3xl font-bold tabular-nums">{fmt(available)}</span>
          <span className="text-xs text-muted-foreground">kcal disponibles</span>
        </Ring>
      </div>
    </BentoCard>
  );
}
