import ActiveWorkout from "./ActiveWorkout";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Sesión activa — Entrenamiento | nexo",
  "Entrena con fases de trabajo, descanso, pausa y audio integrado.",
);

export default async function Page({ searchParams }: PageProps<"/sesion">) {
  const { ids } = await searchParams;
  const selection = typeof ids === "string" ? ids : "";
  return <ActiveWorkout key={selection} ids={selection} />;
}
