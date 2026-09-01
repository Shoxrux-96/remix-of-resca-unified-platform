import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  unit,
  delta,
  meta,
  featured,
}: {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  meta?: string;
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl p-4 outline-1 -outline-offset-1 outline-border",
        featured ? "bg-foreground text-background" : "bg-card",
      )}
    >
      {featured && (
        <div className="absolute -right-6 -top-6 size-24 rotate-12 bg-primary/25" />
      )}
      <p
        className={cn(
          "relative text-[11px] uppercase tracking-[0.16em]",
          featured ? "text-background/50" : "text-muted-foreground",
        )}
      >
        {label}
      </p>
      <p className="tnum relative mt-2 font-display text-3xl font-semibold leading-none sm:text-4xl">
        {value}
        {unit && (
          <span className={cn("ml-1 text-lg", featured ? "text-primary" : "text-muted-foreground")}>
            {unit}
          </span>
        )}
      </p>
      {(delta || meta) && (
        <p
          className={cn(
            "relative mt-2 text-xs",
            featured ? "text-background/60" : "text-muted-foreground",
          )}
        >
          {delta && <span className="tnum font-semibold text-success">{delta}</span>}
          {delta && meta ? " · " : ""}
          {meta}
        </p>
      )}
    </div>
  );
}
