import { mockExercises } from "@/mocks/exercises";
import type { Exercise, ExerciseFilter } from "@/types";

export const exerciseRepository = {
  getCatalog: async (): Promise<Exercise[]> => mockExercises.map((exercise) => ({ ...exercise })),
};

export const filterExercises = (exercises: Exercise[], filter: ExerciseFilter) =>
  filter === "Todos" ? exercises : exercises.filter((exercise) => exercise.pattern === filter);
