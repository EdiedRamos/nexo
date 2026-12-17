"use client";

import { useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FloatingDock, type DockSection } from "@/components/layout/FloatingDock";
import { QuickActions } from "@/components/today/QuickActions";
import { useDiary } from "@/services/diary";

export function AppShell({ children }: { children: ReactNode }) {
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logCalories } = useDiary();
  const isWorkout = pathname === "/sesion";
  const active: DockSection | null =
    pathname === "/"
      ? "today"
      : pathname.startsWith("/despensa")
        ? "pantry"
        : pathname.startsWith("/progreso")
          ? "progress"
          : pathname.startsWith("/perfil")
            ? "profile"
            : null;

  return (
    <div className="min-h-screen bg-background">
      {children}
      {!isWorkout && (
        <>
          <FloatingDock active={active} onPlus={() => setQuickActionsOpen(true)} />
          <QuickActions
            open={quickActionsOpen}
            onOpenChange={setQuickActionsOpen}
            onLog={logCalories}
            onStartWorkout={() => {
              setQuickActionsOpen(false);
              router.push("/entrenar");
            }}
          />
        </>
      )}
    </div>
  );
}
