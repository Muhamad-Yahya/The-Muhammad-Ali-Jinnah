"use client";

import { motion } from "motion/react";
import type { TimelineCategory } from "@/types/heritage";
import { cn } from "@/lib/utils";

export type TimelineFilterValue = "All Events" | TimelineCategory;

interface TimelineFiltersProps {
  activeFilter: TimelineFilterValue;
  counts: Record<TimelineFilterValue, number>;
  onFilterChange: (filter: TimelineFilterValue) => void;
}

const FILTER_OPTIONS: readonly TimelineFilterValue[] = [
  "All Events",
  "Personal Life",
  "Political Journey",
  "Pakistan Movement",
];

export function TimelineFilters({
  activeFilter,
  counts,
  onFilterChange,
}: TimelineFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter timeline by historical category"
      className="grid w-full grid-cols-2 gap-1 pb-1 sm:grid-cols-4 sm:gap-2"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeFilter === option;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onFilterChange(option)}
            className={cn(
            "relative w-full px-2 py-2 text-center text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors sm:text-[11px] sm:tracking-[0.16em]",
              isActive
                ? "text-flag-white"
                : "text-heritage-ivory/65 hover:text-heritage-ivory",
            )}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>{option}</span>
              <span
                className={cn(
                  "text-[10px] tabular-nums",
                  isActive ? "text-heritage-gold" : "text-muted-grey",
                )}
              >
                ({counts[option]})
              </span>
            </span>

            {isActive && (
              <motion.span
                layoutId="timeline-filter-underline"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-heritage-gold"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
