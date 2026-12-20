"use client";

export function TimelineProgress({
  progress,
  activeYear,
  activePeriodLabel,
}: {
  progress: number;
  activeYear: string;
  activePeriodLabel: string;
}) {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));

  return (
    <div className="w-full">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="text-heritage-gold tabular-nums">{activeYear}</span>
          <span className="text-border-dark" aria-hidden="true">
            /
          </span>
          <span className="truncate text-heritage-ivory/75">
            {activePeriodLabel}
          </span>
        </div>
        <span className="shrink-0 text-muted-gold tabular-nums">
          {pct}% Explored
        </span>
      </div>
      <div aria-hidden="true" className="h-[2px] w-full bg-border-dark">
        <div
          className="h-full origin-left bg-heritage-gold transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
        />
      </div>
    </div>
  );
}
