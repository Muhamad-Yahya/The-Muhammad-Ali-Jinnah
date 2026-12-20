"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { BIOGRAPHY_HERO } from "@/content/jinnah-biography";
import { CrescentStar } from "@/components/hero/CrescentStar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BiographyHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { portrait } = BIOGRAPHY_HERO;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-biohero-crescent]", {
          opacity: 0,
          scale: 0.94,
          duration: 1.15,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-biohero-portrait]",
            {
              clipPath: "inset(12% 0% 100% 0%)",
              scale: 1.07,
              opacity: 0,
              duration: 1.25,
              clearProps: "clipPath,transform,opacity",
            },
            0.1,
          )
          .from(
            "[data-biohero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.35,
          )
          .from(
            "[data-biohero-line]",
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
            "[data-biohero-fade]",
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
          gsap.to("[data-biohero-portrait-wrap]", {
            y: 40,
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
      aria-labelledby="bio-hero-heading"
      className="relative flex min-h-[94svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-24 pb-10 text-flag-white lg:pt-28 lg:pb-12"
    >
      {/* Pakistan Green & Midnight Emerald Atmospheric Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 75% 48%, rgba(1, 65, 28, 0.68) 0%, rgba(11, 43, 26, 0.44) 45%, rgba(7, 27, 18, 0.98) 85%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Restrained Crescent & Star Accent */}
      <div
        data-biohero-crescent
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-16%] z-0 w-[300px] text-heritage-ivory opacity-55 sm:right-[-4%] sm:w-[400px] lg:top-1/2 lg:right-[6%] lg:w-[480px] lg:-translate-y-1/2"
      >
        <CrescentStar className="h-auto w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-24 hidden w-px h-[42%] bg-border-dark lg:block"
      >
        <span className="absolute -left-10 top-0 text-[9px] tracking-[0.24em] text-heritage-gold [writing-mode:vertical-rl] uppercase">
          Origin · 1876
        </span>
        <span className="absolute -left-10 bottom-0 text-[9px] tracking-[0.24em] text-heritage-ivory/60 [writing-mode:vertical-rl] uppercase">
          Legacy · 1948
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Editorial Introduction */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7 lg:pr-8">
          <div
            data-biohero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{BIOGRAPHY_HERO.label}</span>
          </div>

          <h1
            id="bio-hero-heading"
            className="font-display text-[clamp(2.85rem,6vw,5.85rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-biohero-line className="block">
                THE MAN BEHIND
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-biohero-line
                className="block italic text-heritage-gold"
              >
                THE NATION.
              </span>
            </span>
          </h1>

          <p
            data-biohero-fade
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/84 sm:text-lg"
          >
            {BIOGRAPHY_HERO.supportingText}
          </p>

          {/* Documented Biographical Identity Ledger */}
          <dl
            data-biohero-fade
            className="mt-9 grid w-full grid-cols-1 gap-5 border-y border-border-dark py-6 sm:grid-cols-3"
          >
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                Full Name
              </dt>
              <dd className="mt-1 font-display text-xl font-medium text-flag-white sm:text-2xl">
                {BIOGRAPHY_HERO.fullName}
              </dd>
              <dd className="mt-0.5 text-[11px] text-heritage-ivory/65">
                Quaid-e-Azam · Baba-e-Qaum
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                Born
              </dt>
              <dd className="mt-1 font-display text-xl font-medium text-flag-white sm:text-2xl">
                25 December 1876
              </dd>
              <dd className="mt-0.5 text-[11px] text-heritage-ivory/65">
                Wazir Mansion, Karachi
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                Passed Away
              </dt>
              <dd className="mt-1 font-display text-xl font-medium text-flag-white sm:text-2xl">
                11 September 1948
              </dd>
              <dd className="mt-0.5 text-[11px] text-heritage-ivory/65">
                Karachi · Aged 71
              </dd>
            </div>
          </dl>

          <div
            data-biohero-fade
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("#chapter-01", -84)}
              className="group inline-flex items-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>Explore His Life</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <span className="text-[11px] tracking-[0.2em] text-muted-gold uppercase">
              Nine Chronological Chapters · 1876–1948
            </span>
          </div>
        </div>

        {/* Right Archival Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div
            data-biohero-portrait-wrap
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px]"
          >
            <figure
              data-biohero-portrait
              className="relative aspect-[650/853] w-full overflow-hidden border border-border-dark bg-midnight-emerald"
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
