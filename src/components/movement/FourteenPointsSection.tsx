"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { FOURTEEN_POINTS } from "@/content/jinnah-movement";
import { cn } from "@/lib/utils";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FourteenPointsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePoint = FOURTEEN_POINTS[selectedIdx];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-fp-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="fourteen-points"
      ref={sectionRef}
      aria-labelledby="fourteen-points-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-fp-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
            05 / Constitutional Charter · 28 March 1929
          </span>
          <span className="text-[11px] tracking-[0.18em] text-slate-ink/65 uppercase">
            All-India Muslim League Council · Delhi
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="fourteen-points-heading"
              data-fp-reveal
              className="font-display text-[clamp(2.45rem,4.7vw,4.75rem)] font-medium tracking-[-0.02em] leading-[0.96] text-slate-ink"
            >
              JINNAH&apos;S FOURTEEN POINTS
            </h2>
          </div>
          <p
            data-fp-reveal
            className="text-sm leading-relaxed text-slate-ink/80 sm:text-base lg:col-span-5"
          >
            Presented on 28 March 1929 in response to the Nehru Report, these
            fourteen constitutional principles sought federal balance,
            provincial autonomy, and enforceable minority safeguards. Select any
            clause below to examine its primary wording and meaning.
          </p>
        </div>

        {/* Interactive Fourteen-Clause Ledger & Document Reader */}
        <div
          data-fp-reveal
          className="mt-12 grid grid-cols-1 gap-8 border border-border-light bg-white/65 p-4 sm:p-6 lg:grid-cols-12 lg:p-8"
        >
          {/* Left Compact 14-Clause Index */}
          <div
            role="tablist"
            aria-label="Jinnah's Fourteen Points Clauses"
            className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {FOURTEEN_POINTS.map((point, index) => {
              const selected = index === selectedIdx;
              return (
                <button
                  key={point.number}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedIdx(index)}
                  className={cn(
                    "group flex items-center justify-between gap-3 border-l-2 px-3.5 py-2.5 text-left transition-colors",
                    selected
                      ? "border-l-pakistan-green bg-pakistan-green text-flag-white"
                      : "border-l-border-light hover:border-l-pakistan-green/50 hover:bg-heritage-ivory/80",
                  )}
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span
                      className={cn(
                        "text-[11px] font-semibold tracking-[0.16em] tabular-nums",
                        selected ? "text-heritage-gold" : "text-pakistan-green",
                      )}
                    >
                      {point.number}
                    </span>
                    <span className="truncate font-display text-lg font-medium">
                      {point.shortTitle}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "hidden shrink-0 text-[10px] tracking-[0.16em] uppercase sm:inline",
                      selected ? "text-heritage-ivory/80" : "text-slate-ink/55",
                    )}
                  >
                    {point.pillar}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Clause Primary Document Panel */}
          <div className="flex flex-col justify-between border-t border-border-light pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePoint.number}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-pakistan-green uppercase">
                    <FileText className="h-3.5 w-3.5" />
                    <span>
                      Point {activePoint.number} of 14 · {activePoint.pillar}
                    </span>
                  </span>
                  <span className="text-[11px] tracking-[0.16em] text-slate-ink/60 uppercase">
                    28 March 1929
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-medium text-slate-ink sm:text-4xl">
                  {activePoint.shortTitle}
                </h3>

                <div className="mt-6 border-l-2 border-pakistan-green bg-heritage-ivory/90 p-5 sm:p-6">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                    Original Constitutional Formulation
                  </p>
                  <blockquote className="mt-3 font-display text-xl leading-relaxed text-slate-ink sm:text-2xl">
                    &ldquo;{activePoint.originalText}&rdquo;
                  </blockquote>
                </div>

                <ExpandableSectionContent
                  controlClassName="text-pakistan-green"
                  className="mt-6 grid grid-cols-1 gap-6 text-sm leading-relaxed sm:grid-cols-2 sm:text-base"
                >
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                      Accessible Explanation
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-ink/85 sm:text-base">
                      {activePoint.explanation}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                      Historical Context
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-ink/85 sm:text-base">
                      {activePoint.historicalContext}
                    </p>
                  </div>
                </ExpandableSectionContent>

                <p className="mt-6 text-[11px] tracking-[0.14em] text-slate-ink/60 uppercase">
                  Source: {activePoint.source}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-border-light pt-5">
              <button
                type="button"
                onClick={() =>
                  setSelectedIdx(
                    (selectedIdx - 1 + FOURTEEN_POINTS.length) %
                      FOURTEEN_POINTS.length,
                  )
                }
                className="inline-flex items-center gap-2 border border-border-light px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-slate-ink uppercase transition-colors hover:border-pakistan-green hover:text-pakistan-green"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous Point</span>
              </button>

              <span className="text-[11px] font-semibold tracking-[0.18em] text-pakistan-green uppercase tabular-nums">
                {selectedIdx + 1} / 14
              </span>

              <button
                type="button"
                onClick={() =>
                  setSelectedIdx((selectedIdx + 1) % FOURTEEN_POINTS.length)
                }
                className="inline-flex items-center gap-2 border border-pakistan-green bg-pakistan-green px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-flag-white uppercase transition-colors hover:bg-midnight-emerald"
              >
                <span>Next Point</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
