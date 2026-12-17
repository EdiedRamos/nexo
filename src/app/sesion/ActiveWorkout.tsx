"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, CircleCheck, Flame, HeartPulse, TimerReset } from "lucide-react";
import { toast } from "sonner";
import { AudioBar } from "@/components/workout/AudioBar";
import { WorkoutTimer } from "@/components/workout/WorkoutTimer";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { calculateMetCalories } from "@/domain/calories";
import { advanceWorkout, REST_SECONDS, WORK_SECONDS, type WorkoutPhase } from "@/domain/workout";
import { mockExercises } from "@/mocks/exercises";
import { mockUser } from "@/mocks/today";
import { useDiary } from "@/services/diary";
import type { Exercise } from "@/types";

export default function ActiveWorkout({ ids }: { ids: string }) {
  const router = useRouter();
  const { logWorkout } = useDiary();
  const requested = ids
    .split(",")
    .map((id) => mockExercises.find((exercise) => exercise.id === id))
    .filter((exercise): exercise is Exercise => Boolean(exercise));
  const exercises = requested.length > 0 ? requested : mockExercises.slice(0, 3);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [phase, setPhase] = useState<Exclude<WorkoutPhase, "complete">>("work");
  const [seconds, setSeconds] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [stopOpen, setStopOpen] = useState(false);
  const logged = useRef(false);
  const currentExercise = exercises[exerciseIndex] ?? (exercises[0] as Exercise);
  const nextExercise = exercises[exerciseIndex + 1];
  const averageMet =
    exercises.reduce((total, exercise) => total + exercise.met, 0) / exercises.length;
  const burnedCalories = calculateMetCalories(
    averageMet,
    mockUser.weightKg,
    Math.max(elapsed, 1) / 60,
  );

  useEffect(() => {
    if (!running || finished) return;
    const timer = window.setTimeout(() => {
      setElapsed((current) => current + 1);
      if (seconds > 1) {
        setSeconds(seconds - 1);
        return;
      }
      const next = advanceWorkout({ exerciseIndex, phase }, exercises.length);
      if (next.phase === "complete") {
        setFinished(true);
        setRunning(false);
        setSeconds(0);
        return;
      }
      setExerciseIndex(next.exerciseIndex);
      setPhase(next.phase);
      setSeconds(next.phase === "work" ? WORK_SECONDS : REST_SECONDS);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [running, finished, seconds, exerciseIndex, phase, exercises.length]);

  const saveSession = useCallback(() => {
    if (logged.current) return;
    logged.current = true;
    logWorkout({
      date: "2026-12-13",
      routine: `Rutina de ${exercises.length} ejercicios`,
      minutes: Math.max(1, Math.round(elapsed / 60)),
      kcal: burnedCalories,
      avgBpm: 136,
      maxBpm: 161,
    });
  }, [logWorkout, exercises.length, elapsed, burnedCalories]);

  useEffect(() => {
    if (!finished) return;
    saveSession();
    toast.success("Entreno completado y añadido a tu progreso");
  }, [finished, saveSession]);

  const finishEarly = () => {
    saveSession();
    setStopOpen(false);
    toast.success("Sesión guardada en tu historial");
    router.push("/progreso");
  };

  if (finished) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-8">
        <section className="rounded-3xl border border-border bg-card p-6 text-center">
          <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-success/15 text-success">
            <CircleCheck className="size-10" />
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-success">
            Rutina completada
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">Buen trabajo, {mockUser.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tu sesión ya forma parte de tu historial.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-chip p-4">
            <div>
              <TimerReset className="mx-auto size-4 text-muted-foreground" />
              <p className="mt-2 text-xl font-bold tabular-nums">
                {Math.max(1, Math.round(elapsed / 60))}
              </p>
              <p className="text-[10px] text-muted-foreground">minutos</p>
            </div>
            <div>
              <Flame className="mx-auto size-4 text-primary" />
              <p className="mt-2 text-xl font-bold tabular-nums">{burnedCalories}</p>
              <p className="text-[10px] text-muted-foreground">kcal</p>
            </div>
            <div>
              <Check className="mx-auto size-4 text-success" />
              <p className="mt-2 text-xl font-bold tabular-nums">{exercises.length}</p>
              <p className="text-[10px] text-muted-foreground">ejercicios</p>
            </div>
          </div>
          <Link
            href="/progreso"
            className="mt-6 block rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground"
          >
            Ver mi progreso
          </Link>
          <Link
            href="/entrenar"
            className="mt-3 block py-2 text-sm font-semibold text-muted-foreground"
          >
            Volver al catálogo
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-8 pt-6">
      <header className="mb-4 flex items-center justify-between">
        <Link
          href="/entrenar"
          aria-label="Volver al catálogo"
          className="flex size-10 items-center justify-center rounded-full border border-border bg-card"
        >
          <ChevronLeft className="size-5" />
        </Link>
        <div className="text-center">
          <p className="text-sm font-semibold">Sesión activa</p>
          <p className="text-[11px] text-muted-foreground">{elapsed} s transcurridos</p>
        </div>
        <span className="flex size-10 items-center justify-center rounded-full bg-heart/15 text-heart">
          <HeartPulse className="size-5" />
        </span>
      </header>
      <div className="space-y-4">
        <section className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="relative h-64">
            <img
              key={currentExercise.id}
              src={currentExercise.imageUrl}
              alt={`Entrenador realizando ${currentExercise.name}`}
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1.5 text-xs font-semibold tabular-nums backdrop-blur-md">
              Ejercicio {exerciseIndex + 1} de {exercises.length}
            </span>
            <div className="absolute inset-x-5 bottom-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {currentExercise.pattern}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold">{currentExercise.name}</h1>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 px-5 py-4">
            <span className="text-xs text-muted-foreground">Siguiente ejercicio</span>
            <span className="truncate text-sm font-semibold">
              {nextExercise?.name ?? "Último ejercicio"}
            </span>
          </div>
        </section>
        <WorkoutTimer
          phase={phase}
          seconds={seconds}
          maxSeconds={phase === "work" ? WORK_SECONDS : REST_SECONDS}
          running={running}
          onToggle={() => setRunning((current) => !current)}
          onStop={() => {
            setRunning(false);
            setStopOpen(true);
          }}
        />
        <AudioBar />
      </div>
      <Dialog
        open={stopOpen}
        onOpenChange={(open) => {
          setStopOpen(open);
          if (!open) setRunning(true);
        }}
      >
        <DialogContent className="rounded-3xl border-border bg-card">
          <DialogTitle>¿Finalizar entreno?</DialogTitle>
          <DialogDescription>
            Guardaremos el tiempo y las calorías acumuladas hasta ahora.
          </DialogDescription>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setStopOpen(false);
                setRunning(true);
              }}
              className="rounded-full bg-muted py-3 text-sm font-semibold"
            >
              Continuar
            </button>
            <button
              type="button"
              onClick={finishEarly}
              className="rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground"
            >
              Finalizar
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
