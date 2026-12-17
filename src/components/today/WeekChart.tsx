import type { WeekDay } from "@/types";
import { BentoCard } from "./BentoCard";
export function WeekChart({ days }: { days: WeekDay[] }) {
  return (
    <BentoCard>
      <div className="flex items-baseline justify-between"><p className="text-sm text-muted-foreground">Consistencia semanal</p><p className="text-xs text-muted-foreground">Esta semana</p></div>
      <div className="mt-5 flex h-32 items-end justify-between gap-2">
        {days.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            <div className={`w-3 rounded-full ${d.active ? "bg-primary" : "bg-muted"}`} style={{ height: `${d.value}%` }} />
            <span className={`text-xs ${d.active ? "text-foreground" : "text-muted-foreground"}`}>{d.label}</span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
