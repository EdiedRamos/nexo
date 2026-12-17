import { Plus, ShoppingBasket, X } from "lucide-react";
import type { PantryItem } from "@/types";
import { BentoCard } from "@/components/today/BentoCard";

export function PantryCard({ items, value, onValueChange, onAdd, onRemove }: { items: PantryItem[]; value: string; onValueChange: (value: string) => void; onAdd: () => void; onRemove: (id: string) => void }) {
  return (
    <BentoCard>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/15 text-primary"><ShoppingBasket className="size-5" /></span>
        <div><h2 className="font-semibold">Mi Despensa</h2><p className="text-xs text-muted-foreground">{items.length} ingredientes disponibles</p></div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item.id} className="flex items-center gap-1.5 rounded-full bg-chip py-2 pl-3 pr-2 text-sm">
            {item.name}
            <button type="button" aria-label={`Quitar ${item.name}`} onClick={() => onRemove(item.id)} className="flex size-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-3" /></button>
          </span>
        ))}
        {items.length === 0 && <p className="py-2 text-sm text-muted-foreground">Añade tu primer ingrediente.</p>}
      </div>
      <form className="mt-4 flex gap-2" onSubmit={(event) => { event.preventDefault(); onAdd(); }}>
        <label htmlFor="pantry-input" className="sr-only">Añadir ingrediente</label>
        <input id="pantry-input" value={value} onChange={(event) => onValueChange(event.target.value)} placeholder="Ej. Garbanzos" className="min-w-0 flex-1 rounded-full border border-border bg-chip px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary" />
        <button type="submit" aria-label="Añadir ingrediente" disabled={!value.trim()} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"><Plus className="size-5" /></button>
      </form>
    </BentoCard>
  );
}
