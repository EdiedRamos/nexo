import Today from "./Today";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Hoy — Balance y diario nutricional | nexo",
  "Tu balance calórico, macros y entrenamiento del día.",
);

export default function Page() {
  return <Today />;
}
