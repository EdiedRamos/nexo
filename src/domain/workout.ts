export const WORK_SECONDS = 40;
export const REST_SECONDS = 20;

export type WorkoutPhase = "work" | "rest" | "complete";
export interface WorkoutPosition {
  exerciseIndex: number;
  phase: Exclude<WorkoutPhase, "complete">;
}

export function advanceWorkout(position: WorkoutPosition, exerciseCount: number): WorkoutPosition | { phase: "complete" } {
  if (position.phase === "work") return { ...position, phase: "rest" };
  const nextIndex = position.exerciseIndex + 1;
  if (nextIndex >= exerciseCount) return { phase: "complete" };
  return { exerciseIndex: nextIndex, phase: "work" };
}
