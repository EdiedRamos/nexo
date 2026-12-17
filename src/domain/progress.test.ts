import { describe, expect, it } from "vitest";
import { mockSessions } from "@/mocks/progress";
import { filterSessionsByRange } from "./progress";

describe("histórico de sesiones", () => {
  it("7 días incluye desde el 7 hasta el 13 de diciembre", () => {
    expect(filterSessionsByRange(mockSessions, "7", "2026-12-13").map((session) => session.id)).toEqual(["w1", "w2", "w3"]);
  });
  it("30 días incluye el 15 de noviembre y excluye el 13", () => {
    const older = { ...mockSessions[4]!, id: "old", date: "2026-11-13" };
    expect(filterSessionsByRange([older, ...mockSessions], "30", "2026-12-13").map((session) => session.id)).toEqual(["w1", "w2", "w3", "w4", "w5"]);
  });
  it("Todo conserva las cinco sesiones", () => {
    expect(filterSessionsByRange(mockSessions, "all", "2026-12-13")).toHaveLength(5);
  });
});
