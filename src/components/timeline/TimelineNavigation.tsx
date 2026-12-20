"use client";

import {
  TimelineFilters,
  type TimelineFilterValue,
} from "@/components/timeline/TimelineFilters";
import { TimelineProgress } from "@/components/timeline/TimelineProgress";
import { cn } from "@/lib/utils";

export interface YearAnchorItem {
  yearLabel: string;
  targetId: string;
}

interface TimelineNavigationProps {
  activeFilter: TimelineFilterValue;
  counts: Record<TimelineFilterValue, number>;
  onFilterChange: (filter: TimelineFilterValue) => void;
  yearAnchors: readonly YearAnchorItem[];
  activeYearLabel: string;
  activePeriodLabel: string;
  progress: number;
  onJumpToYear: (targetId: string) => void;
}

export function TimelineNavigation({
  activeFilter,
  counts,
  onFilterChange,
  yearAnchors,
  activeYearLabel,
  activePeriodLabel,
  progress,
  onJumpToYear,
}: TimelineNavigationProps) {
  return (
    <div
      id="timeline-controls"
      className="sticky top-18 z-30 border-y border-border-dark bg-midnight-emerald/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 pt-2.5 pb-2 sm:px-8 lg:px-12">
        <div className="w-full border-b border-border-dark/60 pb-2">
          <TimelineFilters
            activeFilter={activeFilter}
            counts={counts}
            onFilterChange={onFilterChange}
          />
        </div>

        {/* Landmark Year Navigator */}
        <nav
          aria-label="Jump to historical year"
          className="flex w-full flex-wrap items-center gap-1"
        >
          <span className="mr-2 hidden shrink-0 text-[10px] font-semibold tracking-[0.2em] text-muted-grey uppercase xl:inline">
            Jump:
          </span>
          {yearAnchors.map((anchor) => {
            const isCurrent = activeYearLabel.includes(anchor.yearLabel);
            return (
              <button
                key={anchor.targetId}
                type="button"
                onClick={() => onJumpToYear(anchor.targetId)}
                className={cn(
                  "border px-2 py-1 text-[11px] font-medium tracking-[0.12em] tabular-nums transition-colors",
                  isCurrent
                    ? "border-heritage-gold bg-heritage-gold text-midnight-emerald font-semibold"
                    : "border-border-dark/80 text-heritage-ivory/70 hover:border-heritage-gold/60 hover:text-flag-white",
                )}
              >
                {anchor.yearLabel}
              </button>
            );
          })}
        </nav>
      </div>

      <TimelineProgress
        progress={progress}
        activeYear={activeYearLabel}
        activePeriodLabel={activePeriodLabel}
      />
    </div>
  );
}
