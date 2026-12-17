import type { DailyBalance, DeviceStatus, FoodLogEntry, UserProfile, WeekDay } from "@/types";
export const mockUser: UserProfile = { id: "u1", name: "Isaías", avatarUrl: "", weightKg: 74.2, heightCm: 176, age: 29, sex: "male", activityFactor: 1.3, calorieGoal: 1850 };
export const mockBalance: DailyBalance = { date: new Date().toISOString().slice(0, 10), goal: 1850, food: 680, exercise: 250, macros: { protein: 62, carbs: 78, fat: 21 }, macroGoals: { protein: 140, carbs: 190, fat: 60 }, trainedMinutes: 32 };
export const mockDevice: DeviceStatus = { name: "Xiaomi Smart Band 10", connected: true, lastSync: "hace 4 min" };
export const mockWeek: WeekDay[] = [["L", 72], ["M", 85], ["X", 60], ["J", 90], ["V", 45], ["S", 78], ["D", 38]].map(([l, v], i) => ({ label: l as string, value: v as number, active: i === 6 }));
export const mockScan: FoodLogEntry[] = [
  { id: "s1", name: "Arroz blanco", grams: 150, kcal: 195, meal: "Almuerzo" },
  { id: "s2", name: "Pechuga de pollo", grams: 120, kcal: 198, meal: "Almuerzo" },
  { id: "s3", name: "Aguacate", grams: 50, kcal: 80, meal: "Almuerzo" },
];
