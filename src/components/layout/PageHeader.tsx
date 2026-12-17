import { mockUser } from "@/mocks/today";

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="mb-6 flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div aria-label={`Perfil de ${mockUser.name}`} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card font-semibold text-primary">
        {mockUser.name[0]}
      </div>
    </header>
  );
}
