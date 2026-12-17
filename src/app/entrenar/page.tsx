import WorkoutCatalog from "./WorkoutCatalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Entrenar — 24 ejercicios en casa | nexo",
  "Crea tu rutina con 24 ejercicios de empuje, tracción, tren inferior, core y cardio.",
);

export default function Page() {
  return <WorkoutCatalog />;
}
