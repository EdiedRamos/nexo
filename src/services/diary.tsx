"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { mockBalance } from "@/mocks/today";
import type { FoodLogEntry, WorkoutSession } from "@/types";

interface DiaryContextValue {
  food: number;
  entries: FoodLogEntry[];
  newSessions: WorkoutSession[];
  logFood: (entry: Omit<FoodLogEntry, "id">) => void;
  logCalories: (kcal: number) => void;
  logWorkout: (session: Omit<WorkoutSession, "id">) => void;
}

const DiaryContext = createContext<DiaryContextValue | null>(null);

export function DiaryProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<FoodLogEntry[]>([]);
  const [newSessions, setNewSessions] = useState<WorkoutSession[]>([]);
  const food = mockBalance.food + entries.reduce((total, entry) => total + entry.kcal, 0);

  const logFood = useCallback((entry: Omit<FoodLogEntry, "id">) => {
    setEntries((current) => [...current, { ...entry, id: `food-${Date.now()}` }]);
  }, []);

  const logCalories = useCallback(
    (kcal: number) => {
      logFood({ name: "Registro rápido", grams: 0, kcal, meal: "Snack" });
    },
    [logFood],
  );

  const logWorkout = useCallback((session: Omit<WorkoutSession, "id">) => {
    setNewSessions((current) => [{ ...session, id: `workout-${Date.now()}` }, ...current]);
  }, []);

  const value = useMemo(
    () => ({ food, entries, newSessions, logFood, logCalories, logWorkout }),
    [food, entries, newSessions, logFood, logCalories, logWorkout],
  );
  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}

export function useDiary() {
  const context = useContext(DiaryContext);
  if (!context) throw new Error("useDiary debe usarse dentro de DiaryProvider");
  return context;
}
