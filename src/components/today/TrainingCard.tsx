import { Watch } from "lucide-react";
import type { DeviceStatus } from "@/types";
import { BentoCard } from "./BentoCard";
export function TrainingCard({ minutes, device }: { minutes: number; device: DeviceStatus }) {
  return (
    <BentoCard className="flex flex-col justify-between">
      <div><p className="text-sm text-muted-foreground">Entrenado hoy</p><p className="mt-2 text-4xl font-bold tabular-nums">{minutes}<span className="ml-1 text-base font-medium text-muted-foreground">min</span></p></div>
      <div className="mt-4 flex items-start gap-2">
        <Watch className="mt-0.5 size-4 shrink-0 text-success" />
        <div className="min-w-0"><p className="text-xs leading-tight">{device.name}</p><p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground"><span className="size-1.5 rounded-full bg-success" />{device.connected ? `Sincronizado ${device.lastSync}` : "Desconectado"}</p></div>
      </div>
    </BentoCard>
  );
}
