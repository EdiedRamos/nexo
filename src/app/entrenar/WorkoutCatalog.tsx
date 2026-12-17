"use client";

import Link from "next/link";
import { useState } from "react";
import { Dumbbell, Play } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExerciseCard } from "@/components/workout/ExerciseCard";
import { mockExercises } from "@/mocks/exercises";
import { filterExercises } from "@/services/workout";
import type { ExerciseFilter } from "@/types";
import { cn } from "@/lib/utils";

const filters: ExerciseFilter[] = [
  "Todos",
  "Empuje",
  "Tracción",
  "Tren Inferior",
  "Core",
  "Cardio/HIIT",
];

export default function WorkoutCatalog() {
  const [filter, setFilter] = useState<ExerciseFilter>("Todos");
  const [selected, setSelected] = useState<string[]>(["e1", "e11", "e16"]);
  const visibleExercises = filterExercises(mockExercises, filter);
  const toggleExercise = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-44 pt-8">
      <PageHeader
        eyebrow="Tu rutina"
        title="Entrena en casa"
        description="24 ejercicios. Sin equipamiento obligatorio."
      />
      <div className="mb-5 flex items-center gap-3 rounded-3xl border border-border bg-card p-4">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-success/15 text-success">
          <Dumbbell className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">Rutina personalizada</p>
          <p className="text-xs text-muted-foreground">40 s de trabajo · 20 s de descanso</p>
        </div>
        <span className="text-2xl font-bold tabular-nums">{selected.length}</span>
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold",
              filter === item
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mb-3 mt-3 text-xs text-muted-foreground">
        {visibleExercises.length} ejercicios · toca + para añadir
      </p>
      <div className="grid grid-cols-2 gap-4">
        {visibleExercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            selected={selected.includes(exercise.id)}
            onToggle={() => toggleExercise(exercise.id)}
          />
        ))}
      </div>
      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-24 z-30 mx-auto flex max-w-md items-center gap-3 px-4">
          <div className="flex flex-1 items-center justify-between gap-3 rounded-full border border-dock-border bg-dock p-2 pl-5 shadow-2xl">
            <div>
              <p className="text-xs text-muted-foreground">Tu rutina</p>
              <p className="text-sm font-semibold tabular-nums">{selected.length} ejercicios</p>
            </div>
            <Link
              href={{ pathname: "/sesion", query: { ids: selected.join(",") } }}
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              <Play className="size-4" fill="currentColor" /> Iniciar
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
