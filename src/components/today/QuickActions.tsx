import { Camera, Dumbbell, Minus, Plus, Trash2, Type } from "lucide-react";
import { useState } from "react";
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { FoodLogEntry } from "@/types";
import { geminiService } from "@/services/today";

export function QuickActions({ open, onOpenChange, onLog, onStartWorkout }: { open: boolean; onOpenChange: (o: boolean) => void; onLog: (kcal: number) => void; onStartWorkout: () => void }) {
  const [scan, setScan] = useState<FoodLogEntry[] | null>(null);
  const [text, setText] = useState<string | null>(null);
  const startScan = async () => { onOpenChange(false); setScan(await geminiService.scanPlate()); };
  const upd = (id: string, grams: number) => setScan((s) => s!.map((e) => e.id === id ? { ...e, kcal: Math.round((e.kcal / e.grams) * Math.max(grams, 1)), grams: Math.max(grams, 1) } : e));
  const total = scan?.reduce((a, e) => a + e.kcal, 0) ?? 0;
  const opt = "flex w-full items-center gap-4 rounded-3xl border border-border bg-card p-4 text-left";
  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="border-border bg-background">
          <div className="mx-auto w-full max-w-md space-y-3 p-5 pb-8">
            <DrawerTitle>Registro rápido</DrawerTitle>
            <DrawerDescription>¿Qué quieres registrar?</DrawerDescription>
            <button onClick={startScan} className={opt}><span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><Camera className="size-5" /></span><span><p className="font-medium">Escanear Plato con IA</p><p className="text-xs text-muted-foreground">Usa la cámara para detectar ingredientes</p></span></button>
            <button onClick={() => { onOpenChange(false); setText(""); }} className={opt}><span className="flex size-11 items-center justify-center rounded-2xl bg-muted"><Type className="size-5" /></span><span><p className="font-medium">Registro rápido por texto</p><p className="text-xs text-muted-foreground">Ej. "2 huevos y una tostada"</p></span></button>
            <button aria-label="Iniciar Entreno" onClick={onStartWorkout} className={opt}><span className="flex size-11 items-center justify-center rounded-2xl bg-success/15 text-success"><Dumbbell className="size-5" /></span><span><p className="font-medium">Iniciar Entreno</p><p className="text-xs text-muted-foreground">Elige ejercicios y activa el temporizador</p></span></button>
          </div>
        </DrawerContent>
      </Drawer>

      <Dialog open={!!scan} onOpenChange={(o) => !o && setScan(null)}>
        <DialogContent className="rounded-3xl border-border bg-card">
          <DialogTitle>Confirma tu plato</DialogTitle>
          <DialogDescription>La IA detectó estos ingredientes. Ajusta las porciones.</DialogDescription>
          <ul className="space-y-2">
            {scan?.map((e) => (
              <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-chip p-3">
                <div className="min-w-0"><p className="truncate text-sm font-medium">{e.name}</p><p className="text-xs tabular-nums text-muted-foreground">{e.kcal} kcal</p></div>
                <div className="flex items-center gap-1">
                  <button aria-label="Menos" onClick={() => upd(e.id, e.grams - 10)} className="flex size-8 items-center justify-center rounded-full bg-muted"><Minus className="size-3" /></button>
                  <span className="w-14 text-center text-sm tabular-nums">{e.grams} g</span>
                  <button aria-label="Más" onClick={() => upd(e.id, e.grams + 10)} className="flex size-8 items-center justify-center rounded-full bg-muted"><Plus className="size-3" /></button>
                  <button aria-label="Quitar" onClick={() => setScan((s) => s!.filter((x) => x.id !== e.id))} className="ml-1 text-muted-foreground"><Trash2 className="size-4" /></button>
                </div>
              </li>
            ))}
          </ul>
          <button onClick={() => { onLog(total); setScan(null); }} className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground tabular-nums">Registrar {total} kcal</button>
        </DialogContent>
      </Dialog>

      <Dialog open={text !== null} onOpenChange={(o) => !o && setText(null)}>
        <DialogContent className="rounded-3xl border-border bg-card">
          <DialogTitle>Registro por texto</DialogTitle>
          <DialogDescription>Describe lo que comiste.</DialogDescription>
          <textarea value={text ?? ""} onChange={(e) => setText(e.target.value)} placeholder="2 huevos revueltos y una tostada" className="min-h-24 rounded-2xl border border-border bg-chip p-3 text-sm outline-hidden focus:border-primary" />
          <button disabled={!text?.trim()} onClick={() => { onLog(250); setText(null); }} className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-40">Analizar y registrar</button>
        </DialogContent>
      </Dialog>
    </>
  );
}
