import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-3 text-foreground", className)}>
      <span className="font-display text-2xl font-semibold leading-none tracking-tight">
        T<span className="text-primary">&amp;</span>T
      </span>
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-foreground/80">
        Barber Shop
      </span>
    </span>
  );
}
