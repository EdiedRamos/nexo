import ProgressScreen from "./ProgressScreen";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Progreso — Biometría y rachas | nexo",
  "Consulta tu racha, biomarcadores de Smart Band e historial de entrenamientos.",
);

export default function Page() {
  return <ProgressScreen />;
}
