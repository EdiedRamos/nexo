import type { WorkoutSession } from "@/types";

export type SessionRange = "7" | "30" | "all";

export function filterSessionsByRange(sessions: WorkoutSession[], range: SessionRange, referenceDate: string) {
  if (range === "all") return sessions;
  const reference = new Date(`${referenceDate}T00:00:00Z`);
  const cutoff = new Date(reference);
  cutoff.setUTCDate(cutoff.getUTCDate() - (Number(range) - 1));
  return sessions.filter((session) => {
    const date = new Date(`${session.date}T00:00:00Z`);
    return date >= cutoff && date <= reference;
  });
}
