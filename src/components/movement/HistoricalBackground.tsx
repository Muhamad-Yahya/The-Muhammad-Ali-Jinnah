"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ExternalLink } from "lucide-react";
import { HISTORICAL_BACKGROUND } from "@/content/jinnah-movement";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HistoricalBackground() {
  const sectionRef = useRef<HTMLElement>(null);
  const { image } = HISTORICAL_BACKGROUND;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bg-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-bg-frame]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-bg-frame]",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="historical-background"
      ref={sectionRef}
      aria-labelledby="bg-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-bg-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
            {HISTORICAL_BACKGROUND.index}
          </span>
          <span className="text-[11px] tracking-[0.18em] text-slate-ink/65 uppercase">
            Aligarh · Calcutta · Bengal
          </span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-7">
            <h2
              id="bg-heading"
              data-bg-reveal
              className="font-display text-[clamp(2.35rem,4.5vw,4.6rem)] font-medium tracking-[-0.02em] leading-[0.98] text-slate-ink"
            >
              {HISTORICAL_BACKGROUND.title}
            </h2>

            <p
              data-bg-reveal
              className="mt-6 font-display text-xl leading-snug italic text-pakistan-green sm:text-2xl"
            >
              {HISTORICAL_BACKGROUND.lead}
            </p>

            <ExpandableSectionContent
              controlClassName="text-pakistan-green"
              previewItems
              className="mt-10 divide-y divide-border-light border-y border-border-light"
            >
              {HISTORICAL_BACKGROUND.developments.map((item) => (
                <article key={item.period} data-bg-reveal className="py-6">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-display text-2xl font-medium text-pakistan-green sm:col-span-3">
                      {item.period}
                    </span>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-2xl font-medium text-slate-ink">
                        {item.title}
                      </h3>
                      <p
                        data-expandable-item
                        className="mt-2 overflow-hidden text-sm leading-relaxed text-slate-ink/82 transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none sm:text-base"
                      >
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </ExpandableSectionContent>

            <p
              data-bg-reveal
              className="mt-5 text-[11px] tracking-[0.14em] text-slate-ink/65 uppercase"
            >
              Historical References: {HISTORICAL_BACKGROUND.source}
            </p>
          </div>

          <figure className="lg:col-span-5">
            <div
              data-bg-frame
              className="relative aspect-[2741/3220] w-full overflow-hidden border border-border-light bg-slate-ink/10"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption
              data-bg-reveal
              className="mt-3.5 flex flex-col gap-1 border-t border-border-light pt-3 text-xs text-slate-ink/75"
            >
              <div className="flex items-baseline justify-between gap-2 font-medium text-slate-ink">
                <span>{image.title}</span>
                <span className="text-[11px] tracking-[0.18em] text-pakistan-green uppercase">
                  {image.date}
                </span>
              </div>
              <p className="leading-relaxed">{image.caption}</p>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex w-fit items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-pakistan-green uppercase hover:underline"
              >
                <span>{image.attribution}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
