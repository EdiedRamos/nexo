import { Activity, Database, Target, Watch } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BentoCard } from "@/components/today/BentoCard";
import { mockDevice, mockUser } from "@/mocks/today";

import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Perfil y dispositivo | nexo",
  "Consulta tus datos personales, meta diaria y dispositivo conectado.",
);

export default function ProfilePage() {
  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-32 pt-8">
      <PageHeader
        eyebrow="Tu espacio"
        title="Perfil"
        description="Tus datos y conexiones en un solo lugar."
      />
      <div className="space-y-4">
        <BentoCard className="flex items-center gap-4">
          <span className="flex size-16 items-center justify-center rounded-full bg-primary text-2xl font-extrabold text-primary-foreground">
            {mockUser.name[0]}
          </span>
          <div>
            <h2 className="text-xl font-bold">{mockUser.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">Cuenta de demostración</p>
          </div>
        </BentoCard>
        <BentoCard>
          <div className="flex items-center gap-3">
            <Target className="size-5 text-primary" />
            <h2 className="font-semibold">Datos y objetivo</h2>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs text-muted-foreground">Peso</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums">{mockUser.weightKg} kg</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Altura</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums">{mockUser.heightCm} cm</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Edad</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums">{mockUser.age} años</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Meta diaria</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums text-primary">
                {mockUser.calorieGoal.toLocaleString("es-MX")} kcal
              </dd>
            </div>
          </dl>
        </BentoCard>
        <BentoCard>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-success/15 text-success">
                <Watch className="size-5" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">{mockDevice.name}</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Sincronizado {mockDevice.lastSync}
                </p>
              </div>
            </div>
            <span className="size-2 rounded-full bg-success" />
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
            <Activity className="size-4 text-activity" /> Biometría de ejemplo vía Strava
          </div>
        </BentoCard>
        <BentoCard className="flex gap-3">
          <Database className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
          <div>
            <h2 className="text-sm font-semibold">Modo demostración</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Los cambios duran mientras navegas por la app. La cuenta, el guardado permanente y las
              conexiones reales se activarán después.
            </p>
          </div>
        </BentoCard>
      </div>
    </main>
  );
}
