import { describe, expect, it } from "vitest";
import { mockExercises } from "@/mocks/exercises";
import { filterExercises } from "@/services/workout";
import { advanceWorkout, REST_SECONDS, WORK_SECONDS } from "./workout";

describe("entrenamiento", () => {
  it("el catálogo contiene exactamente 24 ejercicios", () => expect(mockExercises).toHaveLength(24));
  it("el trabajo dura 40 segundos y el descanso 20", () => {
    expect(WORK_SECONDS).toBe(40);
    expect(REST_SECONDS).toBe(20);
  });
  it("pasa de trabajo a descanso sin cambiar de ejercicio", () => {
    expect(advanceWorkout({ exerciseIndex: 0, phase: "work" }, 3)).toEqual({ exerciseIndex: 0, phase: "rest" });
  });
  it("pasa del descanso al siguiente ejercicio", () => {
    expect(advanceWorkout({ exerciseIndex: 0, phase: "rest" }, 3)).toEqual({ exerciseIndex: 1, phase: "work" });
  });
  it("termina después del último descanso", () => {
    expect(advanceWorkout({ exerciseIndex: 2, phase: "rest" }, 3)).toEqual({ phase: "complete" });
  });
  it("filtra el catálogo por patrón", () => {
    expect(filterExercises(mockExercises, "Core").every((exercise) => exercise.pattern === "Core")).toBe(true);
  });
});
