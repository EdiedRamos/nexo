import type { Biomarker, CalendarDay, WorkoutSession } from "@/types";

export const mockBiomarkers: Biomarker[] = [
  { id: "weight", label: "Peso actual", value: 74.2, unit: "kg", detail: "−0.8 kg este mes", points: [75.4, 75.1, 75.2, 74.8, 74.6, 74.4, 74.2] },
  { id: "heart", label: "FC promedio", value: 138, unit: "bpm", detail: "Zona aeróbica", points: [122, 135, 130, 145, 139, 148, 138] },
  { id: "calories", label: "Calorías quemadas", value: 320, unit: "kcal", detail: "Hoy", points: [180, 240, 210, 290, 260, 310, 320] },
  { id: "active", label: "Duración activa", value: 42, unit: "min", detail: "+8 min vs. ayer", points: [22, 30, 25, 36, 32, 34, 42] },
];

export const mockSessions: WorkoutSession[] = [
  { id: "w1", date: "2026-12-12", routine: "Full body en casa", minutes: 42, kcal: 320, avgBpm: 138, maxBpm: 164 },
  { id: "w2", date: "2026-12-10", routine: "Core y movilidad", minutes: 28, kcal: 185, avgBpm: 121, maxBpm: 145 },
  { id: "w3", date: "2026-12-07", routine: "Cardio HIIT", minutes: 24, kcal: 260, avgBpm: 146, maxBpm: 172 },
  { id: "w4", date: "2026-11-28", routine: "Tren inferior", minutes: 35, kcal: 240, avgBpm: 132, maxBpm: 158 },
  { id: "w5", date: "2026-11-15", routine: "Empuje y tracción", minutes: 38, kcal: 275, avgBpm: 129, maxBpm: 151 },
];

const days: Array<{ day: number; currentMonth: boolean }> = [
  { day: 30, currentMonth: false },
  ...Array.from({ length: 31 }, (_, index) => ({ day: index + 1, currentMonth: true })),
  { day: 1, currentMonth: false },
  { day: 2, currentMonth: false },
  { day: 3, currentMonth: false },
];

export const mockCalendar: CalendarDay[] = days.map((day, index) => ({
  key: `${day.currentMonth ? "dec" : index === 0 ? "nov" : "jan"}-${day.day}`,
  day: day.day,
  currentMonth: day.currentMonth,
  status: day.currentMonth && day.day < 13 ? "complete" : day.currentMonth && day.day === 13 ? "today" : index === 0 ? "complete" : "upcoming",
}));
