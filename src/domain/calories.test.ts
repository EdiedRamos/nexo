import { describe, it, expect } from "vitest";
import { calculateCalorieBalance, calculateMetCalories, calculateTDEE } from "./calories";
describe("calorías", () => {
  it("balance = meta - comida + ejercicio", () => expect(calculateCalorieBalance(1850, 680, 250)).toBe(1420));
  it("MET", () => expect(calculateMetCalories(8, 75, 30)).toBe(300));
  it("TDEE Mifflin", () => expect(calculateTDEE({ weightKg: 70, heightCm: 175, age: 30, sex: "male", activityFactor: 1 })).toBe(1649));
});
