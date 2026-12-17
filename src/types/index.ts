export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  weightKg: number;
  heightCm: number;
  age: number;
  sex: "male" | "female";
  activityFactor: number;
  calorieGoal: number;
}

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
}

export interface DailyBalance {
  date: string;
  goal: number;
  food: number;
  exercise: number;
  macros: Macros;
  macroGoals: Macros;
  trainedMinutes: number;
}

export type Meal = "Desayuno" | "Almuerzo" | "Cena" | "Snack";

export interface FoodLogEntry {
  id: string;
  name: string;
  grams: number;
  kcal: number;
  meal: Meal;
}

export interface PantryItem {
  id: string;
  name: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  meal: Meal;
  kcal: number;
  minutes: number;
  macros: Macros;
  ingredients: string[];
  steps: string[];
  imageUrl: string;
}

export type ExercisePattern = "Empuje" | "Tracción" | "Tren Inferior" | "Core" | "Cardio/HIIT";
export type ExerciseFilter = "Todos" | ExercisePattern;
export type Difficulty = "Inicial" | "Media" | "Alta";

export interface Exercise {
  id: string;
  name: string;
  pattern: ExercisePattern;
  difficulty: Difficulty;
  met: number;
  imageUrl: string;
}

export interface WorkoutSession {
  id: string;
  date: string;
  routine: string;
  minutes: number;
  kcal: number;
  avgBpm: number;
  maxBpm: number;
}

export interface DeviceStatus {
  name: string;
  connected: boolean;
  lastSync: string;
}

export interface WeekDay {
  label: string;
  value: number;
  active: boolean;
}

export interface Biomarker {
  id: "weight" | "heart" | "calories" | "active";
  label: string;
  value: number;
  unit: string;
  detail: string;
  points: number[];
}

export interface CalendarDay {
  key: string;
  day: number;
  currentMonth: boolean;
  status: "complete" | "today" | "upcoming";
}
