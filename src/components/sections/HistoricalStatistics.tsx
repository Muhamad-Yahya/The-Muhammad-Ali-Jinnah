"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { VERIFIED_STATISTICS } from "@/content/jinnah-homepage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HistoricalStatistics() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const yearEls = gsap.utils.toArray<HTMLElement>("[data-stat-year]");

        yearEls.forEach((el) => {
          const target = Number(el.dataset.target ?? "0");
          const start = Math.max(1800, target - 64);
          const counter = { value: start };

          gsap.fromTo(
            counter,
            { value: start },
            {
              value: target,
              duration: 1.35,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
              onUpdate: () => {
                el.textContent = String(Math.round(counter.value));
              },
              onComplete: () => {
                el.textContent = String(target);
              },
            },
          );
        });

        gsap.from("[data-stat-card]", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="verified-milestones"
      ref={sectionRef}
      aria-labelledby="statistics-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-border-light pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
              03 / Verified Historical Milestones
            </p>
            <h2
              id="statistics-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.4vw,4.35rem)] font-medium leading-[1.0] text-slate-ink"
            >
              DATES CARVED INTO HISTORY
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-ink/75">
            Four verified historical anchors marking the life of Muhammad Ali
            Jinnah and the constitutional birth of Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border-light border-b border-border-light md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {VERIFIED_STATISTICS.map((stat) => (
            <article
              key={stat.id}
              data-stat-card
              className="flex flex-col justify-between py-10 md:px-7 md:first:pl-0 md:last:pr-0 lg:py-12"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-pakistan-green uppercase">
                  {stat.subDate}
                </p>
                <p
                  data-stat-year
                  data-target={stat.numericTarget}
                  className="mt-4 font-display text-[clamp(3.25rem,5vw,4.75rem)] font-medium tracking-[-0.03em] leading-none text-slate-ink tabular-nums"
                >
                  {stat.displayValue}
                </p>
                <h3 className="mt-5 font-display text-2xl font-medium leading-snug text-slate-ink">
                  {stat.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-ink/80">
                  {stat.detail}
                </p>
              </div>

              <p className="mt-7 border-t border-border-light pt-3 text-[11px] tracking-[0.14em] text-slate-ink/60 uppercase">
                Source: {stat.source}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
