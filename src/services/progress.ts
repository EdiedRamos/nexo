import { mockBiomarkers, mockCalendar, mockSessions } from "@/mocks/progress";

export const progressRepository = {
  getBiomarkers: async () => mockBiomarkers.map((item) => ({ ...item, points: [...item.points] })),
  getCalendar: async () => mockCalendar.map((day) => ({ ...day })),
  getSessions: async () => mockSessions.map((session) => ({ ...session })),
};

/** Puente preparado para Strava y Xiaomi Smart Band 10; usa datos de ejemplo. */
export const stravaService = {
  syncBiometrics: async () => progressRepository.getBiomarkers(),
};
