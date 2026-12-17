"use client";

import { useState } from "react";
import { Activity, ChevronRight, Clock3, Flame, HeartPulse, Watch } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BiomarkerCard } from "@/components/progress/BiomarkerCard";
import { StreakCard } from "@/components/progress/StreakCard";
import { filterSessionsByRange, type SessionRange } from "@/domain/progress";
import { mockBiomarkers, mockCalendar, mockSessions } from "@/mocks/progress";
import { mockDevice } from "@/mocks/today";
import { useDiary } from "@/services/diary";
import { cn } from "@/lib/utils";

const ranges: Array<{ value: SessionRange; label: string }> = [
  { value: "7", label: "7 días" },
  { value: "30", label: "30 días" },
  { value: "all", label: "Todo" },
];
const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export default function ProgressScreen() {
  const [range, setRange] = useState<SessionRange>("7");
  const { newSessions } = useDiary();
  const sessions = filterSessionsByRange([...newSessions, ...mockSessions], range, "2026-12-13");

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 pb-32 pt-8">
      <PageHeader
        eyebrow="Constancia"
        title="Tu progreso"
        description="Cada sesión suma. Mira cómo avanzas."
      />
      <div className="space-y-4">
        <StreakCard days={mockCalendar} />
        <section aria-label="Biomarcadores">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Biomarcadores</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Xiaomi Smart Band 10 vía Strava
              </p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1.5 text-[10px] font-semibold text-success">
              <Watch className="size-3.5" /> Sincronizado
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {mockBiomarkers.map((biomarker) => (
              <BiomarkerCard key={biomarker.id} biomarker={biomarker} />
            ))}
          </div>
          <p className="mt-2 text-right text-[10px] text-muted-foreground">
            Datos de ejemplo · {mockDevice.lastSync}
          </p>
        </section>
        <section aria-label="Histórico de sesiones" className="pt-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Histórico de sesiones</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">Filtra tu actividad por fecha</p>
            </div>
            <Activity className="size-5 text-muted-foreground" />
          </div>
          <div className="mt-4 flex w-fit gap-1 rounded-full border border-border bg-card p-1">
            {ranges.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={range === item.value}
                onClick={() => setRange(item.value)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold",
                  range === item.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 space-y-3">
            {sessions.map((session) => (
              <article key={session.id} className="rounded-3xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] capitalize text-muted-foreground">
                      {dateFormatter.format(new Date(`${session.date}T12:00:00Z`))}
                    </p>
                    <h3 className="mt-1 truncate text-sm font-semibold">{session.routine}</h3>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground" />
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 border-t border-border pt-3">
                  <span className="flex items-center gap-1.5 text-xs tabular-nums">
                    <Clock3 className="size-3.5 text-muted-foreground" />
                    {session.minutes} min
                  </span>
                  <span className="flex items-center gap-1.5 text-xs tabular-nums">
                    <Flame className="size-3.5 text-primary" />
                    {session.kcal} kcal
                  </span>
                  <span className="col-span-2 flex items-center justify-end gap-1.5 text-xs tabular-nums">
                    <HeartPulse className="size-3.5 text-heart" />
                    {session.avgBpm}/{session.maxBpm}{" "}
                    <span className="text-[9px] text-muted-foreground">bpm prom/máx</span>
                  </span>
                </div>
              </article>
            ))}
            {sessions.length === 0 && (
              <div className="rounded-3xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
                No hay sesiones en este periodo.
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
