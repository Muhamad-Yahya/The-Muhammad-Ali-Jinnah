"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { TIMELINE_HERO } from "@/content/jinnah-timeline";
import { CrescentStar } from "@/components/hero/CrescentStar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TimelineHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { portrait } = TIMELINE_HERO;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-tlhero-crescent]", {
          opacity: 0,
          scale: 0.94,
          duration: 1.15,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-tlhero-portrait]",
            {
              clipPath: "inset(12% 0% 100% 0%)",
              scale: 1.07,
              opacity: 0,
              duration: 1.2,
              clearProps: "clipPath,transform,opacity",
            },
            0.12,
          )
          .from(
            "[data-tlhero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.35,
          )
          .from(
            "[data-tlhero-line]",
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.88,
              stagger: 0.12,
              ease: "power4.out",
              clearProps: "transform,opacity",
            },
            0.48,
          )
          .from(
            "[data-tlhero-fade]",
            {
              y: 18,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.85,
          );

        mm.add("(min-width: 1024px)", () => {
          gsap.to("[data-tlhero-portrait-wrap]", {
            y: 36,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      aria-labelledby="tl-hero-heading"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-24 pb-10 text-flag-white lg:pt-28 lg:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 75% 48%, rgba(1, 65, 28, 0.7) 0%, rgba(11, 43, 26, 0.45) 45%, rgba(7, 27, 18, 0.98) 85%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        data-tlhero-crescent
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-16%] z-0 w-[300px] text-heritage-ivory opacity-55 sm:right-[-4%] sm:w-[400px] lg:top-1/2 lg:right-[6%] lg:w-[480px] lg:-translate-y-1/2"
      >
        <CrescentStar className="h-auto w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-24 bottom-24 hidden w-[132px] border-l-2 border-heritage-gold/35 lg:block"
      >
        {["1876", "1906", "1940", "1947", "1948"].map((year, index) => (
          <span
            key={year}
            className="absolute -left-[31px] border-r border-heritage-gold/45 pr-2 font-display text-sm text-heritage-gold"
            style={{ top: `${12 + index * 18}%` }}
          >
            {year}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7 lg:pr-8">
          <div
            data-tlhero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{TIMELINE_HERO.label}</span>
          </div>

          <h1
            id="tl-hero-heading"
            className="font-display text-[clamp(2.85rem,6vw,5.85rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-tlhero-line className="block">
                72 YEARS.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-tlhero-line
                className="block italic text-heritage-gold"
              >
                A NATION&apos;S STORY.
              </span>
            </span>
          </h1>

          <p
            data-tlhero-fade
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/84 sm:text-lg"
          >
            {TIMELINE_HERO.supportingText}
          </p>

          <div
            data-tlhero-fade
            className="mt-8 flex w-full flex-col gap-5 border-y border-border-dark py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                Chronological Span
              </p>
              <p className="mt-1 font-display text-3xl font-medium tracking-[0.04em] text-flag-white sm:text-4xl">
                {TIMELINE_HERO.spanLabel}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-5 text-left sm:text-right">
              <div>
                <p className="font-display text-2xl text-flag-white">06</p>
                <p className="text-[10px] tracking-[0.18em] text-muted-gold uppercase">
                  Eras
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-flag-white">03</p>
                <p className="text-[10px] tracking-[0.18em] text-muted-gold uppercase">
                  Strands
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-flag-white">23</p>
                <p className="text-[10px] tracking-[0.18em] text-muted-gold uppercase">
                  Milestones
                </p>
              </div>
            </div>
          </div>

          <div
            data-tlhero-fade
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("#timeline-controls", -72)}
              className="group inline-flex items-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>{TIMELINE_HERO.ctaLabel}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div
            data-tlhero-portrait-wrap
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px]"
          >
            <figure
              data-tlhero-portrait
              className="relative aspect-[757/993] w-full overflow-hidden border border-border-dark bg-midnight-emerald"
            >
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 640px) 88vw, (max-width: 1024px) 400px, 460px"
                className="h-full w-full object-cover object-top grayscale contrast-[1.08] brightness-[0.94]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 70% at 50% 40%, transparent 38%, rgba(7, 27, 18, 0.58) 76%, #071B12 98%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald via-transparent to-transparent"
              />
              <figcaption className="absolute right-4 bottom-4 text-right text-[10px] tracking-[0.18em] text-heritage-ivory/75 uppercase">
                <span className="block text-heritage-gold">
                  {portrait.title} · {portrait.date}
                </span>
                <span>{portrait.attribution}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
