"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ExternalLink } from "lucide-react";
import { MUSLIM_LEAGUE_DATA } from "@/content/jinnah-movement";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MuslimLeagueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { image } = MUSLIM_LEAGUE_DATA;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-aiml-reveal]", {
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

        gsap.from("[data-aiml-frame]", {
          clipPath: "inset(0% 100% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-aiml-frame]",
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
      id="muslim-league"
      ref={sectionRef}
      aria-labelledby="aiml-heading"
      className="relative overflow-hidden bg-midnight-emerald py-24 text-flag-white sm:py-32"
    >
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-aiml-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
            {MUSLIM_LEAGUE_DATA.index}
          </span>
          <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
            Simla · Dacca · Lucknow · Patna
          </span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <figure className="lg:col-span-6">
            <div
              data-aiml-frame
              className="relative aspect-[750/479] w-full overflow-hidden border border-border-dark bg-deep-forest"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
              />
            </div>
            <figcaption
              data-aiml-reveal
              className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border-dark pt-3 text-xs text-heritage-ivory/72"
            >
              <span>{image.caption}</span>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] text-heritage-gold uppercase hover:underline"
              >
                <span>{image.attribution}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </figcaption>
          </figure>

          <div className="lg:col-span-6">
            <h2
              id="aiml-heading"
              data-aiml-reveal
              className="font-display text-[clamp(2.35rem,4.4vw,4.5rem)] font-medium tracking-[-0.02em] leading-[0.98] text-flag-white"
            >
              {MUSLIM_LEAGUE_DATA.title}
            </h2>
            <p
              data-aiml-reveal
              className="mt-5 font-display text-xl leading-snug italic text-heritage-gold sm:text-2xl"
            >
              {MUSLIM_LEAGUE_DATA.lead}
            </p>
          </div>
        </div>

        {/* Four-Stage Organizational Evolution */}
        <ExpandableSectionContent
          controlClassName="text-heritage-gold"
          previewItems
          className="mt-14 grid grid-cols-1 divide-y divide-border-dark border-y border-border-dark md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4"
        >
          {MUSLIM_LEAGUE_DATA.milestones.map((item) => (
            <article
              key={item.date}
              data-aiml-reveal
              className="flex flex-col justify-between py-8 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                  {item.date}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-flag-white">
                  {item.title}
                </h3>
                <p
                  data-expandable-item
                  className="mt-3 overflow-hidden text-sm leading-relaxed text-heritage-ivory/80 transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none"
                >
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </ExpandableSectionContent>

        <div
          data-aiml-reveal
          className="mt-8 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-[11px] tracking-[0.14em] text-muted-grey uppercase">
            Source: {MUSLIM_LEAGUE_DATA.source}
          </p>

          <button
            type="button"
            onClick={() => scrollTo("#lucknow-pact", -72)}
            className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-heritage-gold uppercase hover:text-flag-white"
          >
            <span>Next: The 1916 Lucknow Pact</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
