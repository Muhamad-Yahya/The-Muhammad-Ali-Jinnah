"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { MOVEMENT_HERO } from "@/content/jinnah-movement";
import { CrescentStar } from "@/components/hero/CrescentStar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MovementHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { primaryImage, secondaryImage } = MOVEMENT_HERO;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-mvhero-crescent]", {
          opacity: 0,
          scale: 0.94,
          duration: 1.15,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-mvhero-plate]",
            {
              clipPath: "inset(0% 100% 0% 0%)",
              x: 18,
              opacity: 0,
              duration: 1.2,
              stagger: 0.14,
              clearProps: "clipPath,transform,opacity",
            },
            0.12,
          )
          .from(
            "[data-mvhero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.35,
          )
          .from(
            "[data-mvhero-line]",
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
            "[data-mvhero-fade]",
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
          gsap.to("[data-mvhero-visual-wrap]", {
            y: 34,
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
      aria-labelledby="mv-hero-heading"
      className="relative flex min-h-[96svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-24 pb-10 text-flag-white lg:pt-28 lg:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 68% at 72% 45%, rgba(1, 65, 28, 0.74) 0%, rgba(11, 43, 26, 0.45) 45%, rgba(7, 27, 18, 0.98) 85%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        data-mvhero-crescent
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[-18%] z-0 w-[300px] text-heritage-ivory opacity-55 sm:right-[-4%] sm:w-[420px] lg:top-1/2 lg:right-[6%] lg:w-[500px] lg:-translate-y-1/2"
      >
        <CrescentStar className="h-auto w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-7 border-x border-heritage-gold/15 lg:flex lg:flex-col lg:justify-around"
      >
        {Array.from({ length: 9 }).map((_, index) => (
          <span key={index} className="mx-auto h-2 w-2 rounded-full border border-heritage-gold/70" />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6 lg:pr-6">
          <div
            data-mvhero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{MOVEMENT_HERO.label}</span>
          </div>

          <h1
            id="mv-hero-heading"
            className="font-display text-[clamp(2.75rem,5.7vw,5.65rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-mvhero-line className="block">
                THE JOURNEY
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-mvhero-line className="block">
                TOWARDS
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-mvhero-line
                className="block italic text-heritage-gold"
              >
                PAKISTAN.
              </span>
            </span>
          </h1>

          <p
            data-mvhero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-heritage-ivory/86 sm:text-lg"
          >
            {MOVEMENT_HERO.supportingText}
          </p>

          <p
            data-mvhero-fade
            className="mt-5 border-l-2 border-heritage-gold/75 pl-4 text-xs font-semibold tracking-[0.2em] text-heritage-gold uppercase"
          >
            {MOVEMENT_HERO.editorialLine}
          </p>

          <div
            data-mvhero-fade
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={() => scrollTo("#historical-background", -72)}
              className="group inline-flex items-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>{MOVEMENT_HERO.ctaLabel}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
              1906 — 1947 · Constitutional Archive
            </span>
          </div>
        </div>

        {/* Layered Dual Archival Composition */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div
            data-mvhero-visual-wrap
            className="relative mx-auto max-w-[540px] lg:ml-auto"
          >
            <figure
              data-mvhero-plate
              className="relative aspect-[750/598] w-full overflow-hidden border border-border-dark bg-deep-forest"
            >
              <Image
                src={primaryImage.src}
                alt={primaryImage.alt}
                width={primaryImage.width}
                height={primaryImage.height}
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 540px"
                className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/85 via-transparent to-midnight-emerald/25"
              />
              <figcaption className="absolute bottom-3 left-4 right-4 flex items-baseline justify-between gap-2 text-[10px] tracking-[0.18em] text-heritage-ivory/80 uppercase">
                <span>{primaryImage.title}</span>
                <span className="text-heritage-gold">{primaryImage.date}</span>
              </figcaption>
            </figure>

            {/* Offset Portrait Inset */}
            <figure
              data-mvhero-plate
              className="mt-4 flex items-center gap-4 border border-border-dark bg-deep-forest/90 p-3 sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:w-[275px]"
            >
              <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-heritage-gold/40 bg-midnight-emerald">
                <Image
                  src={secondaryImage.src}
                  alt={secondaryImage.alt}
                  width={secondaryImage.width}
                  height={secondaryImage.height}
                  sizes="80px"
                  className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
                />
              </div>
              <figcaption className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                  1945 Portrait
                </p>
                <p className="mt-1 font-display text-base leading-tight text-flag-white">
                  Quaid-e-Azam Muhammad Ali Jinnah
                </p>
                <p className="mt-0.5 text-[10px] text-muted-grey">
                  {secondaryImage.license} · Archive
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Chapter Quick Jump Strip */}
      <div
        data-mvhero-fade
        className="relative z-10 mx-auto mt-12 w-full max-w-[1440px] border-t border-border-dark/75 px-5 pt-4 sm:px-8 lg:px-12"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-1 text-[11px] font-medium tracking-[0.16em] text-heritage-ivory/75 uppercase">
          {[
            { label: "01 Background", id: "#historical-background" },
            { label: "02 Muslim League", id: "#muslim-league" },
            { label: "03 Lucknow & Nehru", id: "#lucknow-pact" },
            { label: "04 Fourteen Points", id: "#fourteen-points" },
            { label: "05 Allahabad 1930", id: "#allahabad-address" },
            { label: "06 Lahore 1940", id: "#lahore-resolution" },
            { label: "07 Negotiations", id: "#negotiations" },
            { label: "08 1947 Independence", id: "#partition-independence" },
            { label: "09 Personalities", id: "#personalities" },
            { label: "10 Documents", id: "#historical-documents" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id, -72)}
              className="shrink-0 border border-border-dark/80 px-3 py-1.5 transition-colors hover:border-heritage-gold hover:text-heritage-gold"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
