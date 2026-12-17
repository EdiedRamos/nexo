import { Pause, Play, Square } from "lucide-react";
import { Ring } from "@/components/today/Ring";
import type { WorkoutPhase } from "@/domain/workout";

const formatTime = (seconds: number) => `00:${seconds.toString().padStart(2, "0")}`;

export function WorkoutTimer({ phase, seconds, maxSeconds, running, onToggle, onStop }: { phase: Exclude<WorkoutPhase, "complete">; seconds: number; maxSeconds: number; running: boolean; onToggle: () => void; onStop: () => void }) {
  const isWork = phase === "work";
  return (
    <section aria-label="Temporizador de entrenamiento" className="grid grid-cols-[minmax(0,1fr)_142px] gap-3">
      <div className="flex min-h-44 flex-col justify-between rounded-3xl border border-border bg-card p-5">
        <div><p className={`text-xs font-extrabold tracking-[0.2em] ${isWork ? "text-success" : "text-rest"}`}>{isWork ? "TRABAJO" : "DESCANSO"}</p><p className="mt-2 text-5xl font-extrabold tabular-nums tracking-tight">{formatTime(seconds)}</p></div>
        <button type="button" onClick={onStop} className="mt-4 flex w-fit items-center gap-2 rounded-full bg-muted px-4 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground"><Square className="size-3.5" /> Detener</button>
      </div>
      <div className="flex items-center justify-center rounded-3xl border border-border bg-card p-2">
        <Ring value={seconds} max={maxSeconds} size={126} stroke={12} color={isWork ? "success" : "rest"}>
          <button type="button" aria-label={running ? "Pausar entrenamiento" : "Reanudar entrenamiento"} onClick={onToggle} className={`flex size-14 items-center justify-center rounded-full ${isWork ? "bg-success/15 text-success" : "bg-rest/15 text-rest"}`}>{running ? <Pause className="size-6" fill="currentColor" /> : <Play className="ml-1 size-6" fill="currentColor" />}</button>
        </Ring>
      </div>
    </section>
  );
}
