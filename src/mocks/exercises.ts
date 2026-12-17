import type { Exercise, ExercisePattern } from "@/types";

const images = [
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=600&q=80",
];

const definitions: Array<[string, ExercisePattern, Exercise["difficulty"], number]> = [
  ["Flexiones", "Empuje", "Media", 7],
  ["Fondos en silla", "Empuje", "Inicial", 5],
  ["Press de hombros", "Empuje", "Media", 6],
  ["Flexiones diamante", "Empuje", "Alta", 8],
  ["Flexiones inclinadas", "Empuje", "Inicial", 4],
  ["Remo con mochila", "Tracción", "Media", 6],
  ["Dominadas asistidas", "Tracción", "Alta", 8],
  ["Remo invertido", "Tracción", "Alta", 7],
  ["Remo con toalla", "Tracción", "Media", 6],
  ["Superman con tracción", "Tracción", "Inicial", 4],
  ["Sentadilla", "Tren Inferior", "Inicial", 5],
  ["Zancadas alternas", "Tren Inferior", "Media", 6],
  ["Puente de glúteo", "Tren Inferior", "Inicial", 4],
  ["Sentadilla búlgara", "Tren Inferior", "Alta", 7],
  ["Elevación de talones", "Tren Inferior", "Inicial", 3],
  ["Plancha", "Core", "Media", 4],
  ["Crunch controlado", "Core", "Inicial", 4],
  ["Elevación de piernas", "Core", "Media", 5],
  ["Escaladores", "Core", "Alta", 8],
  ["Jumping jacks", "Cardio/HIIT", "Inicial", 8],
  ["Burpees", "Cardio/HIIT", "Alta", 10],
  ["Rodillas altas", "Cardio/HIIT", "Media", 9],
  ["Skaters", "Cardio/HIIT", "Media", 8],
  ["Sentadilla con salto", "Cardio/HIIT", "Alta", 10],
];

export const mockExercises: Exercise[] = definitions.map(([name, pattern, difficulty, met], index) => ({
  id: `e${index + 1}`,
  name: name as string,
  pattern: pattern as ExercisePattern,
  difficulty: difficulty as Exercise["difficulty"],
  met: met as number,
  imageUrl: images[index % images.length] as string,
}));
