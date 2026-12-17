// Repositorios listos para Supabase; por ahora usan mocks.
import { mockBalance, mockDevice, mockScan, mockUser, mockWeek } from "@/mocks/today";
import type { FoodLogEntry } from "@/types";
export const userRepository = { getProfile: async () => mockUser };
export const balanceRepository = { getToday: async () => mockBalance, getWeek: async () => mockWeek };
export const deviceService = { getStatus: async () => mockDevice };
/** Puente a Gemini Flash (pendiente de conectar). */
export const geminiService = { scanPlate: async (_image?: Blob): Promise<FoodLogEntry[]> => mockScan.map((e) => ({ ...e })) };
