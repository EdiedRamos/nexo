import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Today from "@/app/page";
import Pantry from "@/app/despensa/page";
import Catalog from "@/app/entrenar/page";
import Session from "@/app/sesion/page";
import Progress from "@/app/progreso/page";
import Profile from "@/app/perfil/page";
import { mockExercises } from "@/mocks/exercises";
import { DiaryProvider } from "@/services/diary";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("Pantallas de nexo", () => {
  it.each([
    ["/", <Today />, /Hola,/],
    ["/despensa", <Pantry />, /Despensa & Recetas/],
    ["/entrenar", <Catalog />, /Entrena en casa/],
    ["/progreso", <Progress />, /Tu progreso/],
    ["/perfil", <Profile />, /Perfil/],
  ] as const)("muestra el título de %s", (_route, page, title) => {
    render(<DiaryProvider>{page}</DiaryProvider>);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeVisible();
  });

  it.each([
    ["e11,e1", "e11"],
    ["desconocido", "e1"],
    [undefined, "e1"],
  ] as const)("inicia /sesion con la selección %s", async (ids, first) => {
    const page = await Session({
      searchParams: Promise.resolve({ ids }),
      params: Promise.resolve({}),
    });
    render(<DiaryProvider>{page}</DiaryProvider>);
    const exercise = mockExercises.find((item) => item.id === first)!;
    expect(screen.getByRole("heading", { name: exercise.name })).toBeVisible();
  });
});
