import Link from "next/link";
import { BarChart3, Home, Plus, ShoppingBasket, User, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type DockSection = "today" | "pantry" | "progress" | "profile";
type DockPath = "/" | "/despensa" | "/progreso" | "/perfil";

function Item({
  icon: Icon,
  label,
  to,
  active,
}: {
  icon: LucideIcon;
  label: string;
  to: DockPath;
  active: boolean;
}) {
  return (
    <Link
      href={to}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex size-11 items-center justify-center rounded-full transition-colors",
        active ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Icon className="size-5" />
    </Link>
  );
}

export function FloatingDock({
  onPlus,
  active,
}: {
  onPlus: () => void;
  active: DockSection | null;
}) {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
    >
      <div className="flex items-center gap-2 rounded-full border border-dock-border bg-dock px-3 py-2 shadow-2xl shadow-background/80">
        <Item icon={Home} label="Hoy" to="/" active={active === "today"} />
        <Item icon={ShoppingBasket} label="Despensa" to="/despensa" active={active === "pantry"} />
        <button
          aria-label="Registro rápido"
          onClick={onPlus}
          className="mx-1 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform active:scale-95"
        >
          <Plus className="size-7" />
        </button>
        <Item icon={BarChart3} label="Progreso" to="/progreso" active={active === "progress"} />
        <Item icon={User} label="Perfil" to="/perfil" active={active === "profile"} />
      </div>
    </nav>
  );
}
