"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  TIMELINE_MILESTONES,
  TIMELINE_PERIODS,
  TIMELINE_YEAR_ANCHORS,
} from "@/content/jinnah-timeline";
import type { TimelineFilterValue } from "@/components/timeline/TimelineFilters";
import { TimelineNavigation } from "@/components/timeline/TimelineNavigation";
import { HistoricalPeriod } from "@/components/timeline/HistoricalPeriod";
import { TimelineEvent } from "@/components/timeline/TimelineEvent";
import { TimelineEventDetails } from "@/components/timeline/TimelineEventDetails";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HistoricalTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] =
    useState<TimelineFilterValue>("All Events");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [activeEventId, setActiveEventId] = useState<string>(
    TIMELINE_MILESTONES[0].id,
  );
  const [progress, setProgress] = useState<number>(0);
  const { scrollTo } = useSmoothScroll();

  const counts = useMemo<Record<TimelineFilterValue, number>>(
    () => ({
      "All Events": TIMELINE_MILESTONES.length,
      "Personal Life": TIMELINE_MILESTONES.filter(
        (m) => m.category === "Personal Life",
      ).length,
      "Political Journey": TIMELINE_MILESTONES.filter(
        (m) => m.category === "Political Journey",
      ).length,
      "Pakistan Movement": TIMELINE_MILESTONES.filter(
        (m) => m.category === "Pakistan Movement",
      ).length,
    }),
    [],
  );

  const filteredMilestones = useMemo(() => {
    if (activeFilter === "All Events") return TIMELINE_MILESTONES;
    return TIMELINE_MILESTONES.filter((m) => m.category === activeFilter);
  }, [activeFilter]);

  const visiblePeriods = useMemo(() => {
    return TIMELINE_PERIODS.map((period) => ({
      period,
      events: filteredMilestones.filter((m) => m.periodId === period.id),
    })).filter((group) => group.events.length > 0);
  }, [filteredMilestones]);

  const yearAnchors = useMemo(() => {
    if (activeFilter === "All Events") {
      return TIMELINE_YEAR_ANCHORS.map((a) => ({
        yearLabel: a.yearLabel,
        targetId: a.targetId,
      }));
    }
    return TIMELINE_YEAR_ANCHORS.filter((a) =>
      a.categoryMatch.includes(activeFilter),
    ).map((a) => ({
      yearLabel: a.yearLabel,
      targetId: a.targetId,
    }));
  }, [activeFilter]);

  const selectedMilestone = useMemo(
    () =>
      selectedEventId
        ? (TIMELINE_MILESTONES.find((m) => m.id === selectedEventId) ?? null)
        : null,
    [selectedEventId],
  );

  const activeMilestone = useMemo(
    () =>
      filteredMilestones.find((m) => m.id === activeEventId) ??
      filteredMilestones[0] ??
      TIMELINE_MILESTONES[0],
    [activeEventId, filteredMilestones],
  );

  const activePeriod = useMemo(
    () =>
      TIMELINE_PERIODS.find((p) => p.id === activeMilestone.periodId) ??
      TIMELINE_PERIODS[0],
    [activeMilestone],
  );

  useGSAP(
    () => {
      const container = trackRef.current;
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        start: "top 30%",
        end: "bottom 75%",
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const fills = gsap.utils.toArray<HTMLElement>("[data-tl-spine-fill]");
        fills.forEach((fill) => {
          const section = fill.closest("[data-tl-period-band]");
          if (!section) return;
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top 65%",
                end: "bottom 75%",
                scrub: true,
              },
            },
          );
        });

        const eraHeaders = gsap.utils.toArray<HTMLElement>("[data-period-header]");
        eraHeaders.forEach((header) => {
          gsap.from(header, {
            clipPath: "inset(0% 100% 0% 0%)",
            x: 18,
            opacity: 0,
            duration: 1,
            ease: "expo.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: header,
              start: "top 82%",
              once: true,
            },
          });
        });

        const frames = gsap.utils.toArray<HTMLElement>("[data-tl-image-frame]");
        frames.forEach((frame) => {
          gsap.from(frame, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.0,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: frame,
              start: "top 86%",
              once: true,
            },
          });
        });
      });

      filteredMilestones.forEach((milestone) => {
        const el = document.getElementById(milestone.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () => setActiveEventId(milestone.id),
          onEnterBack: () => setActiveEventId(milestone.id),
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: trackRef, dependencies: [activeFilter], revertOnUpdate: true },
  );

  // Support deep-links such as /timeline#lahore-resolution-1940
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      scrollTo(hash, -144);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [scrollTo]);

  const handleFilterChange = useCallback(
    (filter: TimelineFilterValue) => {
      setActiveFilter(filter);
      const firstMatch =
        filter === "All Events"
          ? TIMELINE_MILESTONES[0]
          : TIMELINE_MILESTONES.find((m) => m.category === filter);
      if (firstMatch) {
        setActiveEventId(firstMatch.id);
      }
      setProgress(0);
    },
    [],
  );

  const handleJumpToYear = useCallback(
    (targetId: string) => {
      scrollTo(`#${targetId}`, -148);
    },
    [scrollTo],
  );

  return (
    <div className="relative">
      <TimelineNavigation
        activeFilter={activeFilter}
        counts={counts}
        onFilterChange={handleFilterChange}
        yearAnchors={yearAnchors}
        activeYearLabel={activeMilestone.year}
        activePeriodLabel={`${activePeriod.range} · ${activePeriod.title}`}
        progress={progress}
        onJumpToYear={handleJumpToYear}
      />

      <div ref={trackRef} className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.25 }}
          >
            {visiblePeriods.map(({ period, events }, periodIndex) => {
              const isLight = period.surface === "ivory";
              const surfaceClass =
                period.surface === "ivory"
                  ? "bg-heritage-ivory text-slate-ink"
                  : period.surface === "emerald"
                    ? "bg-midnight-emerald text-flag-white"
                    : "bg-deep-forest text-flag-white";

              return (
                <section
                  key={period.id}
                  data-tl-period-band
                  aria-label={`${period.range}: ${period.title}`}
                  className={cn(
                    "relative overflow-hidden py-16 sm:py-24",
                    surfaceClass,
                  )}
                >
                  {!isLight && (
                    <div
                      className="archival-grain pointer-events-none absolute inset-0"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                    <HistoricalPeriod
                      period={period}
                      periodIndex={periodIndex}
                      eventCount={events.length}
                    />

                    {/* Chronological Meridian Spine & Milestones */}
                    <div className="relative mt-12 sm:mt-16">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute top-2 bottom-4 left-[11px] w-px",
                          isLight ? "bg-border-light" : "bg-border-dark",
                        )}
                      >
                        <div
                          data-tl-spine-fill
                          className="h-full w-full origin-top bg-heritage-gold"
                        />
                      </div>

                      <div className="space-y-12 sm:space-y-16">
                        {events.map((milestone) => (
                          <TimelineEvent
                            key={milestone.id}
                            milestone={milestone}
                            surface={period.surface}
                            isActive={activeEventId === milestone.id}
                            onSelect={setSelectedEventId}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <TimelineEventDetails
        milestone={selectedMilestone}
        allMilestones={TIMELINE_MILESTONES}
        filteredMilestones={filteredMilestones}
        onClose={() => setSelectedEventId(null)}
        onSelectMilestone={setSelectedEventId}
      />
    </div>
  );
}
