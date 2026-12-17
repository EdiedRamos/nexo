import { Check, Plus } from "lucide-react";
import type { Exercise } from "@/types";
import { cn } from "@/lib/utils";

export function ExerciseCard({ exercise, selected, onToggle }: { exercise: Exercise; selected: boolean; onToggle: () => void }) {
  return (
    <article className={cn("overflow-hidden rounded-3xl border bg-card transition-colors", selected ? "border-primary" : "border-border")}>
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img src={exercise.imageUrl} alt={`Entrenador realizando ${exercise.name}`} loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md">{exercise.difficulty}</span>
        <button type="button" aria-label={selected ? `Quitar ${exercise.name}` : `Añadir ${exercise.name}`} aria-pressed={selected} onClick={onToggle} className={cn("absolute bottom-2.5 right-2.5 flex size-9 items-center justify-center rounded-full", selected ? "bg-success text-background" : "bg-primary text-primary-foreground")}>{selected ? <Check className="size-4" /> : <Plus className="size-4" />}</button>
      </div>
      <div className="p-3.5">
        <h2 className="min-h-10 text-sm font-semibold leading-tight">{exercise.name}</h2>
        <div className="mt-2 flex items-center justify-between gap-1 text-[10px] text-muted-foreground"><span className="truncate">{exercise.pattern}</span><span className="shrink-0 font-semibold tabular-nums text-activity">{exercise.met} MET</span></div>
      </div>
    </article>
  );
}
