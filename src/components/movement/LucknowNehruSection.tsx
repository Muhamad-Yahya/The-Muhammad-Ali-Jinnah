"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  LUCKNOW_PACT_DATA,
  NEHRU_REPORT_DATA,
} from "@/content/jinnah-movement";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LucknowNehruSection() {
  const lucknowRef = useRef<HTMLElement>(null);
  const nehruRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-lucknow-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: lucknowRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: lucknowRef },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-nehru-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: nehruRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: nehruRef },
  );

  return (
    <>
      {/* 03 — The Lucknow Pact (1916) */}
      <section
        id="lucknow-pact"
        ref={lucknowRef}
        aria-labelledby="lucknow-heading"
        className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-lucknow-reveal
            className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
              {LUCKNOW_PACT_DATA.index}
            </span>
            <span className="text-[11px] tracking-[0.18em] text-slate-ink/65 uppercase">
              Congress–League Constitutional Convergence
            </span>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2
                id="lucknow-heading"
                data-lucknow-reveal
                className="font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98] text-slate-ink"
              >
                {LUCKNOW_PACT_DATA.title}
              </h2>

              <p
                data-lucknow-reveal
                className="mt-5 font-display text-xl leading-snug italic text-pakistan-green sm:text-2xl"
              >
                {LUCKNOW_PACT_DATA.lead}
              </p>

              <ExpandableSectionContent
                controlClassName="text-pakistan-green"
                className="mt-6 text-base leading-[1.8]"
              >
                <p
                  data-lucknow-reveal
                  className="text-slate-ink/84"
                >
                  {LUCKNOW_PACT_DATA.jinnahRole}
                </p>

                <blockquote
                  data-lucknow-reveal
                  className="mt-8 border-l-2 border-pakistan-green bg-white/70 p-6"
                >
                  <p className="font-display text-xl leading-relaxed italic text-slate-ink sm:text-2xl">
                    &ldquo;{LUCKNOW_PACT_DATA.excerpt.text}&rdquo;
                  </p>
                  <footer className="mt-3 text-[11px] tracking-[0.16em] text-pakistan-green uppercase">
                    {LUCKNOW_PACT_DATA.excerpt.attribution} ·{" "}
                    {LUCKNOW_PACT_DATA.excerpt.date}
                  </footer>
                </blockquote>
              </ExpandableSectionContent>
            </div>

            <div className="lg:col-span-6">
              <div
                data-lucknow-reveal
                className="border border-border-light bg-white/60 p-7 sm:p-10"
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] text-pakistan-green uppercase">
                  Principal Constitutional Provisions · 1916
                </p>

                <ol className="mt-6 divide-y divide-border-light">
                  {LUCKNOW_PACT_DATA.provisions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="font-display text-2xl font-medium text-pakistan-green tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-ink/85 sm:text-base">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 border-t border-border-light pt-4 text-[11px] tracking-[0.14em] text-slate-ink/60 uppercase">
                  Source: {LUCKNOW_PACT_DATA.source}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — The Nehru Report (1928) */}
      <section
        id="nehru-report"
        ref={nehruRef}
        aria-labelledby="nehru-heading"
        className="relative overflow-hidden bg-deep-forest py-24 text-flag-white sm:py-32"
      >
        <div
          className="archival-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-nehru-reveal
            className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
          >
            <span className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              {NEHRU_REPORT_DATA.index}
            </span>
            <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
              Calcutta Convention · &ldquo;The Parting of the Ways&rdquo;
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="nehru-heading"
                data-nehru-reveal
                className="font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98] text-flag-white"
              >
                {NEHRU_REPORT_DATA.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p
                data-nehru-reveal
                className="font-display text-xl leading-snug italic text-heritage-gold sm:text-2xl"
              >
                {NEHRU_REPORT_DATA.lead}
              </p>
            </div>
          </div>

          {/* Document Comparison Ledger: Nehru Draft vs. Jinnah's Amendments */}
          <ExpandableSectionContent
            controlClassName="text-heritage-gold"
            className="mt-12 grid grid-cols-1 gap-8 text-sm leading-relaxed lg:grid-cols-12 sm:text-base"
          >
            <div
              data-nehru-reveal
              className="border border-border-dark bg-midnight-emerald/75 p-7 sm:p-9 lg:col-span-6"
            >
              <p className="text-[11px] font-semibold tracking-[0.22em] text-muted-gold uppercase">
                Nehru Committee Recommendations (August 1928)
              </p>
              <div className="mt-6 space-y-6">
                {NEHRU_REPORT_DATA.recommendations.map((rec) => (
                  <div
                    key={rec.heading}
                    className="border-l border-border-dark pl-4"
                  >
                    <h3 className="font-display text-2xl font-medium text-flag-white">
                      {rec.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-heritage-ivory/80">
                      {rec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-nehru-reveal
              className="flex flex-col justify-between border border-heritage-gold/45 bg-midnight-emerald p-7 sm:p-9 lg:col-span-6"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                  Jinnah&apos;s Amendments at Calcutta (December 1928)
                </p>
                <ol className="mt-6 space-y-4">
                  {NEHRU_REPORT_DATA.jinnahAmendments.map((amendment, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-4 border-b border-border-dark/70 pb-4 last:border-b-0"
                    >
                      <span className="font-display text-2xl font-medium text-heritage-gold tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-heritage-ivory/88 sm:text-base">
                        {amendment}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t border-border-dark pt-5">
                <p className="text-sm leading-relaxed text-heritage-ivory/82">
                  {NEHRU_REPORT_DATA.outcome}
                </p>
                <p className="mt-3 text-[11px] tracking-[0.14em] text-muted-grey uppercase">
                  Source: {NEHRU_REPORT_DATA.source}
                </p>
              </div>
            </div>
          </ExpandableSectionContent>
        </div>
      </section>
    </>
  );
}
