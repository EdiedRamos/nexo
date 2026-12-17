import { cn } from "@/lib/utils";
export function BentoCard({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-3xl border border-border bg-card p-5", className)} {...p} />;
}
