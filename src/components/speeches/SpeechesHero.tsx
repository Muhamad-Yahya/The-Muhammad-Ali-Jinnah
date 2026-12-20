"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ExternalLink } from "lucide-react";
import { SPEECHES_HERO } from "@/content/jinnah-speeches";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SpeechesHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { image } = SPEECHES_HERO;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-sphero-rule]", {
          scaleX: 0,
          opacity: 0,
          duration: 1.0,
          stagger: 0.08,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-sphero-image]",
            {
              clipPath: "inset(10% 0% 100% 0%)",
              scale: 1.06,
              opacity: 0,
              duration: 1.25,
              clearProps: "clipPath,transform,opacity",
            },
            0.12,
          )
          .from(
            "[data-sphero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.36,
          )
          .from(
            "[data-sphero-line]",
            {
              clipPath: "inset(0% 100% 0% 0%)",
              x: 26,
              opacity: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "expo.out",
              clearProps: "clipPath,transform,opacity",
            },
            0.48,
          )
          .from(
            "[data-sphero-fade]",
            {
              y: 18,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.88,
          );

        mm.add("(min-width: 1024px)", () => {
          gsap.to("[data-sphero-image-wrap]", {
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
      aria-labelledby="speeches-hero-heading"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-24 pb-10 text-flag-white lg:pt-28 lg:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 68% at 74% 46%, rgba(1, 65, 28, 0.72) 0%, rgba(11, 43, 26, 0.44) 45%, rgba(7, 27, 18, 0.98) 85%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Subtle Manuscript & Ruled Folio Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden opacity-25 lg:block"
      >
        <div className="flex h-full flex-col justify-center gap-12 px-16">
          {[0, 1, 2, 3, 4].map((row) => (
            <div
              key={row}
              data-sphero-rule
              className="h-px w-full origin-right bg-gradient-to-l from-heritage-gold/65 via-border-dark to-transparent"
            />
          ))}
        </div>
      </div>
      <blockquote
        aria-label="Verified historical quotation"
        className="pointer-events-none absolute right-[5%] bottom-[12%] z-20 hidden max-w-[280px] border-l border-heritage-gold/55 pl-4 lg:block"
      >
        <p className="font-display text-xl leading-snug italic text-heritage-ivory/88">
          “You are free to go to your temples ... or to any other place of worship.”
        </p>
        <footer className="mt-2 text-[9px] tracking-[0.18em] text-heritage-gold uppercase">
          11 Aug 1947 · Verified Context
        </footer>
      </blockquote>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-8 lg:pr-8">
          <div
            data-sphero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{SPEECHES_HERO.label} · Speeches &amp; Quotations</span>
          </div>

          <h1
            id="speeches-hero-heading"
            className="font-display text-[clamp(2.8rem,5.8vw,5.7rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-sphero-line className="block">
                THE WORDS THAT
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-sphero-line
                className="block italic text-heritage-gold"
              >
                SHAPED A NATION.
              </span>
            </span>
          </h1>

          <p
            data-sphero-fade
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/85 sm:text-lg"
          >
            {SPEECHES_HERO.supportingDescription}
          </p>

          <div
            data-sphero-fade
            className="mt-9 flex w-full flex-wrap items-center gap-4 border-t border-border-dark pt-7"
          >
            <button
              type="button"
              onClick={() => scrollTo("#featured-11-august", -72)}
              className="group inline-flex items-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>11 August 1947 Address</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#speeches-archive", -72)}
              className="inline-flex items-center gap-2.5 border border-border-dark bg-deep-forest/55 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Voices of a Vision</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#quotes", -72)}
              className="inline-flex items-center gap-2 border-b border-heritage-gold/45 pb-1 text-xs font-semibold tracking-[0.18em] text-heritage-gold uppercase transition-colors hover:border-heritage-gold hover:text-flag-white"
            >
              <span>Words That Endure</span>
            </button>
          </div>
        </div>

        {/* Authentic Historical Photograph of Jinnah Addressing Delegates */}
        <div className="order-1 lg:order-2 lg:col-span-4">
          <figure
            data-sphero-image-wrap
            className="mx-auto max-w-[360px] lg:ml-auto"
          >
            <div
              data-sphero-image
              className="relative aspect-[750/598] w-full overflow-hidden border border-border-dark bg-deep-forest"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 480px"
                className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/80 via-transparent to-transparent"
              />
            </div>
            <figcaption
              data-sphero-fade
              className="mt-3.5 flex flex-col gap-1 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75"
            >
              <div className="flex items-baseline justify-between gap-2 font-medium text-flag-white">
                <span>{image.title}</span>
                <span className="text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                  {image.date}
                </span>
              </div>
              <p className="leading-relaxed">{image.caption}</p>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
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
