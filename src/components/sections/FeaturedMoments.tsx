"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { HISTORICAL_MOMENTS } from "@/content/jinnah-homepage";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FeaturedMoments() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    "lahore-resolution",
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scroll-driven golden meridian line
        gsap.fromTo(
          "[data-timeline-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-timeline-track]",
              start: "top 65%",
              end: "bottom 75%",
              scrub: true,
            },
          },
        );

        // Varied editorial image clipping & moment entrances
        const chapters = gsap.utils.toArray<HTMLElement>("[data-moment-chapter]");
        chapters.forEach((chapter, idx) => {
          const textEls = chapter.querySelectorAll("[data-moment-text]");
          const frame = chapter.querySelector("[data-moment-frame]");

          gsap.from(textEls, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: chapter,
              start: "top 78%",
              once: true,
            },
          });

          if (frame) {
            const clipStart =
              idx % 3 === 0
                ? "inset(0% 100% 0% 0%)"
                : idx % 3 === 1
                  ? "inset(100% 0% 0% 0%)"
                  : "inset(0% 0% 100% 0%)";

            gsap.from(frame, {
              clipPath: clipStart,
              duration: 1.15,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: frame,
                start: "top 82%",
                once: true,
              },
            });
          }
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-labelledby="moments-heading"
      className="relative overflow-hidden bg-deep-forest py-24 text-flag-white sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #0B2B1A 0%, #071B12 55%, #071B12 100%)",
        }}
      />
      <div className="archival-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-border-dark pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              02 / Historical Chronicle &amp; Pakistan Movement
            </p>
            <h2
              id="moments-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5vw,5.25rem)] font-medium tracking-[-0.02em] leading-[0.96] text-flag-white"
            >
              DEFINING CHAPTERS
              <span className="block italic text-heritage-ivory/85">
                1876 — 1947
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/75 sm:text-base">
            From the courtrooms of Bombay to the historic resolution at Minto
            Park and the midnight birth of a sovereign state — trace the
            constitutional arc that reshaped South Asia.
          </p>
        </div>

        {/* Chronological Editorial Track */}
        <div data-timeline-track className="relative mt-16 lg:mt-24">
          {/* Vertical Scroll-Linked Meridian Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 hidden w-px bg-border-dark md:block"
          >
            <div
              data-timeline-progress
              className="h-full w-full origin-top bg-heritage-gold"
            />
          </div>

          <div className="space-y-24 lg:space-y-32">
            {HISTORICAL_MOMENTS.map((moment, idx) => {
              const isFeatureWide = moment.id === "lahore-resolution";
              const isReversed = idx % 2 === 1 && !isFeatureWide;
              const isExpanded = expandedId === moment.id;

              return (
                <article
                  key={moment.id}
                  id={moment.anchorId ?? `moment-${moment.id}`}
                  data-moment-chapter
                  className="relative md:pl-14"
                >
                  {/* Meridian Node Marker */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute top-2 left-[7px] hidden h-2.5 w-2.5 rotate-45 border transition-colors md:block",
                      isFeatureWide
                        ? "border-heritage-gold bg-heritage-gold"
                        : "border-heritage-gold bg-midnight-emerald",
                    )}
                  />

                  {isFeatureWide ? (
                    /* Wide Monumental Composition for 23 March 1940 — The Lahore Resolution */
                    <div className="border-y border-border-dark py-12 lg:py-16">
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-7">
                          <div
                            data-moment-text
                            className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase"
                          >
                            <span>{moment.index}</span>
                            <span aria-hidden="true">/</span>
                            <span>{moment.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-heritage-ivory/80">
                              {moment.period}
                            </span>
                          </div>
                          <h3
                            data-moment-text
                            className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4.5rem)] font-medium leading-[0.98] text-flag-white"
                          >
                            {moment.title}
                          </h3>
                        </div>

                        <div data-moment-text className="lg:col-span-5">
                          <p className="text-xs tracking-[0.2em] text-muted-gold uppercase">
                            {moment.location}
                          </p>
                          <p className="mt-3 text-base leading-relaxed text-heritage-ivory/85">
                            {moment.summary}
                          </p>
                        </div>
                      </div>

                      <figure className="mt-10">
                        <div
                          data-moment-frame
                          className="relative aspect-[16/9] w-full overflow-hidden border border-border-dark bg-midnight-emerald lg:aspect-[21/10]"
                        >
                          <Image
                            src={moment.image.src}
                            alt={moment.image.alt}
                            width={moment.image.width}
                            height={moment.image.height}
                            sizes="(max-width: 1024px) 100vw, 90vw"
                            className="h-full w-full object-cover object-center grayscale contrast-[1.06]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/70 via-transparent to-transparent"
                          />
                        </div>
                        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-grey">
                          <span>{moment.image.caption}</span>
                          <a
                            href={moment.image.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                          >
                            <span>{moment.image.attribution}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </figcaption>
                      </figure>

                      <div className="mt-6">
                        <MomentContextToggle
                          moment={moment}
                          isExpanded={isExpanded}
                          onToggle={() =>
                            setExpandedId(isExpanded ? null : moment.id)
                          }
                        />
                      </div>
                    </div>
                  ) : (
                    /* Alternating Asymmetric Editorial Compositions */
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                      <div
                        className={cn(
                          "lg:col-span-6",
                          isReversed ? "lg:order-2" : "lg:order-1",
                        )}
                      >
                        <figure>
                          <div
                            data-moment-frame
                            className={cn(
                              "relative w-full overflow-hidden border border-border-dark bg-midnight-emerald",
                              idx === 0 || idx === 1
                                ? "aspect-[4/5]"
                                : "aspect-[4/3]",
                            )}
                          >
                            <Image
                              src={moment.image.src}
                              alt={moment.image.alt}
                              width={moment.image.width}
                              height={moment.image.height}
                              sizes="(max-width: 1024px) 100vw, 45vw"
                              className="h-full w-full object-cover object-top grayscale contrast-[1.07] transition-transform duration-700 hover:scale-[1.03]"
                            />
                          </div>
                          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-grey">
                            <span>{moment.image.date}</span>
                            <a
                              href={moment.image.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] tracking-[0.12em] text-muted-gold uppercase hover:text-heritage-gold"
                            >
                              <span>{moment.image.attribution}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </figcaption>
                        </figure>
                      </div>

                      <div
                        className={cn(
                          "lg:col-span-6",
                          isReversed ? "lg:order-1" : "lg:order-2",
                        )}
                      >
                        <div
                          data-moment-text
                          className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase"
                        >
                          <span>{moment.index}</span>
                          <span aria-hidden="true">/</span>
                          <span>{moment.category}</span>
                        </div>

                        <p
                          data-moment-text
                          className="mt-4 font-display text-3xl text-heritage-ivory/90 sm:text-4xl"
                        >
                          {moment.period}
                        </p>

                        <h3
                          data-moment-text
                          className="mt-2 font-display text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-[1.02] text-flag-white"
                        >
                          {moment.title}
                        </h3>

                        <p
                          data-moment-text
                          className="mt-2 text-xs tracking-[0.2em] text-muted-gold uppercase"
                        >
                          {moment.location}
                        </p>

                        <p
                          data-moment-text
                          className="mt-6 text-base leading-relaxed text-heritage-ivory/82 sm:text-[17px]"
                        >
                          {moment.summary}
                        </p>

                        <div data-moment-text className="mt-6">
                          <MomentContextToggle
                            moment={moment}
                            isExpanded={isExpanded}
                            onToggle={() =>
                              setExpandedId(isExpanded ? null : moment.id)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Path to Milestones & Gallery */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border-dark pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs tracking-[0.2em] text-heritage-gold uppercase">
              Verified Chronology
            </p>
            <p className="mt-1 font-display text-2xl text-heritage-ivory">
              Continue through the decisive dates and primary addresses.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/timeline"
              className="group inline-flex items-center gap-3 border border-heritage-gold/65 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
            >
              <span>Open Interactive Timeline</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/movement"
              className="inline-flex items-center gap-2 border-b border-heritage-gold/45 pb-1 text-xs font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Explore Pakistan Movement</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function MomentContextToggle({
  moment,
  isExpanded,
  onToggle,
}: {
  moment: (typeof HISTORICAL_MOMENTS)[number];
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="inline-flex items-center gap-2 border-b border-heritage-gold/45 pb-1 text-xs font-semibold tracking-[0.18em] text-heritage-gold uppercase transition-colors hover:border-heritage-gold hover:text-flag-white"
      >
        <span>
          {isExpanded ? "Hide Archival Context" : "Read Archival Context & Source"}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-300",
            isExpanded && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-l-2 border-heritage-gold/70 bg-midnight-emerald/55 px-5 py-4 text-sm leading-relaxed text-heritage-ivory/85">
              <p>{moment.historicalContext}</p>
              <p className="mt-2.5 text-[11px] tracking-[0.16em] text-muted-gold uppercase">
                Reference: {moment.sourceNote}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
