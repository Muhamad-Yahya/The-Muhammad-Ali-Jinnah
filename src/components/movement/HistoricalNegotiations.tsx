"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { NEGOTIATION_STAGES } from "@/content/jinnah-movement";
import { cn } from "@/lib/utils";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HistoricalNegotiations() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const stage = NEGOTIATION_STAGES[activeIdx];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-neg-reveal]", {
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
      id="negotiations"
      ref={sectionRef}
      aria-labelledby="negotiations-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-neg-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
            07 / Constitutional Negotiations · 1942 — 1946
          </span>
          <span className="text-[11px] tracking-[0.18em] text-slate-ink/65 uppercase">
            New Delhi · Bombay · Simla · All-India Polls
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="negotiations-heading"
              data-neg-reveal
              className="font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98] text-slate-ink"
            >
              DIPLOMACY AT THE CROSSROADS
            </h2>
          </div>
          <p
            data-neg-reveal
            className="text-sm leading-relaxed text-slate-ink/80 sm:text-base lg:col-span-5"
          >
            Between 1942 and 1946, wartime proposals, bilateral talks, a
            decisive general election, and Britain&apos;s Cabinet Mission tested
            whether an undivided federation or sovereign partition would prevail.
          </p>
        </div>

        {/* Chronological Negotiation Stage Selector */}
        <div
          data-neg-reveal
          role="tablist"
          aria-label="1942 to 1946 Constitutional Negotiations"
          className="mt-10 grid grid-cols-2 gap-2 border-b border-border-light pb-6 sm:grid-cols-3 lg:grid-cols-5"
        >
          {NEGOTIATION_STAGES.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "flex flex-col items-start border p-4 text-left transition-colors",
                  selected
                    ? "border-pakistan-green bg-pakistan-green text-flag-white"
                    : "border-border-light bg-white/55 text-slate-ink hover:border-pakistan-green/55",
                )}
              >
                <span
                  className={cn(
                    "text-[11px] font-semibold tracking-[0.2em] uppercase tabular-nums",
                    selected ? "text-heritage-gold" : "text-pakistan-green",
                  )}
                >
                  {item.year}
                </span>
                <span className="mt-1 font-display text-lg font-medium leading-tight sm:text-xl">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Negotiation Stage Panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.article
              key={stage.id}
              role="tabpanel"
              initial={{ opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0, clipPath: "inset(0% 0% 0% 100%)" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              <div
                className={
                  stage.image ? "lg:col-span-7" : "lg:col-span-12"
                }
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] text-pakistan-green uppercase">
                  {stage.dateLabel}
                </p>
                <h3 className="mt-2 font-display text-3xl font-medium text-slate-ink sm:text-4xl">
                  {stage.title}
                </h3>
                <p className="mt-1 font-display text-xl italic text-pakistan-green">
                  {stage.subtitle}
                </p>

                <ExpandableSectionContent
                  controlClassName="text-pakistan-green"
                  className="mt-5 text-sm leading-relaxed sm:text-base"
                >
                  <p className="text-slate-ink/84">{stage.context}</p>

                  <div className="mt-7 border-t border-border-light pt-6">
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-pakistan-green uppercase">
                      Key Proposals &amp; Mandate
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-ink/84 sm:text-base">
                      {stage.proposals.map((prop, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-pakistan-green" />
                          <span>{prop}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-5 border-y border-border-light py-6 sm:grid-cols-2">
                    {stage.positions.map((pos) => (
                      <div
                        key={pos.label}
                        className="border-l-2 border-pakistan-green/50 pl-4"
                      >
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                          {pos.label}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-ink/84">
                          {pos.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                        Outcome
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-ink/82">
                        {stage.outcome}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                        Historical Significance
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-ink/82">
                        {stage.significance}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-[11px] tracking-[0.14em] text-slate-ink/60 uppercase">
                    Source: {stage.source}
                  </p>
                </ExpandableSectionContent>
              </div>

              {stage.image && (
                <figure className="lg:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-border-light bg-slate-ink/10">
                    <Image
                      src={stage.image.src}
                      alt={stage.image.alt}
                      width={stage.image.width}
                      height={stage.image.height}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex flex-col gap-1 border-t border-border-light pt-3 text-xs text-slate-ink/75">
                    <div className="flex items-baseline justify-between gap-2 font-medium text-slate-ink">
                      <span>{stage.image.title}</span>
                      <span className="text-[11px] tracking-[0.16em] text-pakistan-green uppercase">
                        {stage.image.date}
                      </span>
                    </div>
                    <p className="leading-relaxed">{stage.image.caption}</p>
                    <a
                      href={stage.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex w-fit items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-pakistan-green uppercase hover:underline"
                    >
                      <span>
                        {stage.image.attribution} · {stage.image.license}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </figcaption>
                </figure>
              )}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
