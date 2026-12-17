import { AudioLines, Music2, Volume2, VolumeX, Youtube } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const sources = [
  { id: "Pistas locales", icon: Music2 },
  { id: "Spotify", icon: AudioLines },
  { id: "YouTube", icon: Youtube },
];

export function AudioBar() {
  const [source, setSource] = useState("Pistas locales");
  const [ducking, setDucking] = useState(true);
  return (
    <section aria-label="Audio integrado" className="rounded-3xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3">
        <div><h2 className="text-sm font-semibold">Audio integrado</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Vista previa · sin reproducción conectada</p></div>
        <button type="button" aria-pressed={ducking} onClick={() => setDucking((current) => !current)} className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-semibold", ducking ? "bg-activity/15 text-activity" : "bg-muted text-muted-foreground")}>
          {ducking ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />} Ducking {ducking ? "activo" : "inactivo"}
        </button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {sources.map(({ id, icon: Icon }) => <button key={id} type="button" aria-pressed={source === id} onClick={() => setSource(id)} className={cn("flex items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-[11px] font-semibold", source === id ? "bg-muted text-foreground" : "bg-chip text-muted-foreground")}><Icon className="size-3.5" /><span className="truncate">{id}</span></button>)}
      </div>
    </section>
  );
}
