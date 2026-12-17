import { Check, Flame } from "lucide-react";
import type { CalendarDay } from "@/types";
import { BentoCard } from "@/components/today/BentoCard";
import { cn } from "@/lib/utils";

const weekLabels = ["L", "M", "X", "J", "V", "S", "D"];

export function StreakCard({ days }: { days: CalendarDay[] }) {
  const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => days.slice(index * 7, index * 7 + 7));
  return (
    <BentoCard>
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-sm text-muted-foreground">Racha mensual</p><h2 className="mt-1 text-3xl font-extrabold tabular-nums">28 <span className="text-lg">días de racha</span></h2><p className="mt-1 text-xs text-success">16 nov — 13 dic · tu mejor racha</p></div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-success/15 text-success"><Flame className="size-5" /></span>
      </div>
      <div className="mt-6 flex items-center justify-between text-xs font-semibold"><span>Diciembre 2026</span><span className="text-muted-foreground">13 días activos este mes</span></div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-muted-foreground">{weekLabels.map((label) => <span key={label}>{label}</span>)}</div>
      <div className="mt-2 space-y-2">
        {weeks.map((week, weekIndex) => {
          const hasActivity = week.some((day) => day.status !== "upcoming");
          return <div key={weekIndex} className={cn("grid grid-cols-7 gap-1 rounded-full p-1", hasActivity ? "bg-success/10" : "bg-chip/50")}>{week.map((day) => <div key={day.key} aria-label={`Día ${day.day}: ${day.status}`} className={cn("flex aspect-square items-center justify-center rounded-full text-[11px] font-semibold tabular-nums", day.status === "complete" && "bg-success text-background", day.status === "today" && "border-2 border-primary bg-card text-primary", day.status === "upcoming" && "text-muted-foreground", !day.currentMonth && day.status === "upcoming" && "opacity-35")}>{day.status === "complete" ? <Check className="size-3.5" strokeWidth={3} /> : day.day}</div>)}</div>;
        })}
      </div>
    </BentoCard>
  );
}
