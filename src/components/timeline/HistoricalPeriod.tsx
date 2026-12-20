import type { TimelinePeriod } from "@/types/heritage";
import { cn } from "@/lib/utils";

interface HistoricalPeriodProps {
  period: TimelinePeriod;
  periodIndex: number;
  eventCount: number;
}

export function HistoricalPeriod({
  period,
  periodIndex,
  eventCount,
}: HistoricalPeriodProps) {
  const isLight = period.surface === "ivory";

  return (
    <div
      data-period-header
      className={cn(
        "relative border-b pb-6",
        isLight ? "border-border-light" : "border-border-dark",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={cn(
            "text-[11px] font-semibold tracking-[0.24em] uppercase",
            isLight ? "text-pakistan-green" : "text-heritage-gold",
          )}
        >
          Era 0{periodIndex + 1} · {period.range}
        </span>
        <span
          className={cn(
            "text-[11px] tracking-[0.18em] uppercase tabular-nums",
            isLight ? "text-slate-ink/60" : "text-muted-gold",
          )}
        >
          {eventCount} {eventCount === 1 ? "Milestone" : "Milestones"}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <h2
          className={cn(
            "font-display text-[clamp(2rem,3.8vw,3.75rem)] font-medium leading-[1.02] lg:col-span-7",
            isLight ? "text-slate-ink" : "text-flag-white",
          )}
        >
          {period.title}
        </h2>
        <p
          className={cn(
            "text-sm leading-relaxed lg:col-span-5",
            isLight ? "text-slate-ink/78" : "text-heritage-ivory/76",
          )}
        >
          {period.subtitle}
        </p>
      </div>
    </div>
  );
}
