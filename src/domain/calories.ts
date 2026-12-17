import type { UserProfile } from "@/types";
export const calculateCalorieBalance = (goal: number, food: number, exercise: number) => goal - food + exercise;
export function calculateTDEE(p: Pick<UserProfile, "weightKg" | "heightCm" | "age" | "sex" | "activityFactor">) {
  const bmr = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === "male" ? 5 : -161);
  return Math.round(bmr * p.activityFactor);
}
export const calculateMetCalories = (met: number, weightKg: number, minutes: number) => Math.round(met * weightKg * (minutes / 60));
