import { Flame, HeartPulse, Scale, Timer, type LucideIcon } from "lucide-react";
import type { Biomarker } from "@/types";
import { BentoCard } from "@/components/today/BentoCard";

const config: Record<Biomarker["id"], { icon: LucideIcon; color: string; className: string }> = {
  weight: { icon: Scale, color: "var(--primary)", className: "text-primary" },
  heart: { icon: HeartPulse, color: "var(--heart)", className: "text-heart" },
  calories: { icon: Flame, color: "var(--primary)", className: "text-primary" },
  active: { icon: Timer, color: "var(--activity)", className: "text-activity" },
};

function Sparkline({ points, color, label }: { points: number[]; color: string; label: string }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coordinates = points.map((point, index) => `${(index / Math.max(points.length - 1, 1)) * 120},${38 - ((point - min) / range) * 30}`).join(" ");
  return <svg viewBox="0 0 120 44" role="img" aria-label={`Tendencia de ${label}`} className="mt-3 h-11 w-full overflow-visible"><polyline points={coordinates} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function BiomarkerCard({ biomarker }: { biomarker: Biomarker }) {
  const { icon: Icon, color, className } = config[biomarker.id];
  return (
    <BentoCard className="min-w-0 p-4">
      <div className="flex items-center justify-between gap-2"><p className="truncate text-xs text-muted-foreground">{biomarker.label}</p><Icon className={`size-4 shrink-0 ${className}`} /></div>
      <p className="mt-3 text-3xl font-extrabold tabular-nums tracking-tight">{biomarker.value.toLocaleString("es-MX")}<span className="ml-1 text-xs font-medium text-muted-foreground">{biomarker.unit}</span></p>
      <Sparkline points={biomarker.points} color={color} label={biomarker.label} />
      <p className="mt-2 truncate text-[10px] text-muted-foreground">{biomarker.detail}</p>
    </BentoCard>
  );
}
