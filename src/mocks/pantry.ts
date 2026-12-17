import type { PantryItem, Recipe } from "@/types";

export const mockPantry: PantryItem[] = [
  { id: "p1", name: "Huevos" },
  { id: "p2", name: "Pollo" },
  { id: "p3", name: "Arroz" },
  { id: "p4", name: "Aguacate" },
  { id: "p5", name: "Espinacas" },
  { id: "p6", name: "Tortillas" },
];

const breakfastImage = "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85";
const lunchImage = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85";
const dinnerImage = "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85";
const snackImage = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85";

export const mockRecipes: Recipe[] = [
  {
    id: "r1",
    title: "Tostadas de huevo y aguacate",
    description: "Un desayuno alto en proteína, crujiente y listo en pocos minutos.",
    meal: "Desayuno",
    kcal: 420,
    minutes: 12,
    macros: { protein: 27, carbs: 34, fat: 20 },
    ingredients: ["2 huevos", "1/2 aguacate", "2 tortillas", "Espinacas", "Limón y sal"],
    steps: ["Calienta las tortillas en una sartén seca.", "Cocina los huevos a tu gusto y sazona.", "Machaca el aguacate con limón y monta las tostadas con espinacas."],
    imageUrl: breakfastImage,
  },
  {
    id: "r2",
    title: "Bowl de pollo, arroz y aguacate",
    description: "Un plato completo con ingredientes sencillos de tu despensa.",
    meal: "Almuerzo",
    kcal: 540,
    minutes: 20,
    macros: { protein: 42, carbs: 58, fat: 16 },
    ingredients: ["120 g de pollo", "150 g de arroz cocido", "1/2 aguacate", "Espinacas", "Limón y especias"],
    steps: ["Sazona el pollo y cocínalo 6 minutos por lado.", "Calienta el arroz y acomódalo con las espinacas.", "Añade el pollo en tiras, aguacate y un toque de limón."],
    imageUrl: lunchImage,
  },
  {
    id: "r3",
    title: "Salteado ligero de pollo",
    description: "Una cena caliente, rica en proteína y con verduras frescas.",
    meal: "Cena",
    kcal: 460,
    minutes: 18,
    macros: { protein: 39, carbs: 35, fat: 17 },
    ingredients: ["120 g de pollo", "100 g de arroz", "Espinacas", "Ajo", "Aceite de oliva"],
    steps: ["Dora el ajo y el pollo en una sartén caliente.", "Agrega las espinacas y cocina hasta que se marchiten.", "Sirve con el arroz y termina con limón."],
    imageUrl: dinnerImage,
  },
  {
    id: "r4",
    title: "Rollitos de huevo y espinaca",
    description: "Un snack salado y práctico para mantener tu energía.",
    meal: "Snack",
    kcal: 280,
    minutes: 10,
    macros: { protein: 20, carbs: 18, fat: 14 },
    ingredients: ["2 huevos", "1 tortilla", "Espinacas", "1/4 de aguacate"],
    steps: ["Prepara un omelette delgado con los huevos.", "Colócalo sobre la tortilla con espinacas y aguacate.", "Enrolla con firmeza y corta por la mitad."],
    imageUrl: snackImage,
  },
];
