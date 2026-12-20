"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { EXHIBITION_PHOTOGRAPHS } from "@/content/photographs";
import { EXHIBITION_PERSONALITIES } from "@/content/personalities";
import { CrescentStar } from "@/components/hero/CrescentStar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function GalleryHero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  const jinnahPlate = EXHIBITION_PHOTOGRAPHS.find(
    (p) => p.id === "photo-hero-studio-1945",
  )!;
  const iqbalPlate = EXHIBITION_PHOTOGRAPHS.find(
    (p) => p.id === "photo-iqbal",
  )!;
  const liaquatPlate = EXHIBITION_PHOTOGRAPHS.find(
    (p) => p.id === "photo-liaquat-1945",
  )!;
  const lahorePlate = EXHIBITION_PHOTOGRAPHS.find(
    (p) => p.id === "photo-lahore-1940",
  )!;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-ghero-crescent]", {
          opacity: 0,
          scale: 0.94,
          duration: 1.1,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-ghero-plate]",
            {
              clipPath: "inset(14% 0% 100% 0%)",
              scale: 1.06,
              opacity: 0,
              duration: 1.15,
              stagger: 0.12,
              clearProps: "clipPath,transform,opacity",
            },
            0.12,
          )
          .from(
            "[data-ghero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.35,
          )
          .from(
            "[data-ghero-line]",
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
            "[data-ghero-fade]",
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
          gsap.to("[data-ghero-collage]", {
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
      aria-labelledby="gallery-hero-heading"
      className="relative flex min-h-[96svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-24 pb-10 text-flag-white lg:pt-28 lg:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 68% at 72% 46%, rgba(1, 65, 28, 0.7) 0%, rgba(11, 43, 26, 0.42) 46%, rgba(7, 27, 18, 0.98) 85%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        data-ghero-crescent
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[-18%] z-0 w-[300px] text-heritage-ivory opacity-45 sm:right-[-4%] sm:w-[420px] lg:top-1/2 lg:right-[8%] lg:w-[500px] lg:-translate-y-1/2"
      >
        <CrescentStar className="h-auto w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-5 hidden border-l border-heritage-gold/30 pl-3 lg:block"
      >
        <span className="block text-[9px] font-semibold tracking-[0.28em] text-heritage-gold uppercase">
          Plate Room
        </span>
        <span className="mt-2 block text-[9px] tracking-[0.22em] text-heritage-ivory/55 uppercase">
          01 / Exhibition
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Editorial Title Block */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6 lg:pr-6">
          <div
            data-ghero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>THE HISTORICAL COLLECTION</span>
          </div>

          <h1
            id="gallery-hero-heading"
            className="font-display text-[clamp(2.85rem,5.7vw,5.65rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-ghero-line className="block">
                THE PEOPLE.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-ghero-line className="block text-heritage-ivory">
                THE MOMENTS.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-ghero-line
                className="block italic text-heritage-gold"
              >
                THE LEGACY.
              </span>
            </span>
          </h1>

          <p
            data-ghero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-heritage-ivory/85 sm:text-lg"
          >
            Discover the individuals who shaped the story of Pakistan and
            explore the historical photographs that preserve their lives,
            relationships, and contributions.
          </p>

          {/* Exhibition Metrics */}
          <dl
            data-ghero-fade
            className="mt-8 grid w-full max-w-lg grid-cols-3 gap-5 border-y border-border-dark py-5"
          >
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                Personalities
              </dt>
              <dd className="mt-1 font-display text-3xl text-flag-white tabular-nums">
                0{EXHIBITION_PERSONALITIES.length}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                Archival Plates
              </dt>
              <dd className="mt-1 font-display text-3xl text-flag-white tabular-nums">
                {EXHIBITION_PHOTOGRAPHS.length}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                Categories
              </dt>
              <dd className="mt-1 font-display text-3xl text-flag-white tabular-nums">
                08
              </dd>
            </div>
          </dl>

          <div
            data-ghero-fade
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo("#personalities", -72)}
              className="group inline-flex items-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>Explore the Exhibition</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#photographs", -72)}
              className="inline-flex items-center gap-2 border border-border-dark bg-deep-forest/55 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Browse Photographs</span>
            </button>
          </div>
        </div>

        {/* Right Curated Multi-Plate Exhibition Composition */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div
            data-ghero-collage
            className="grid grid-cols-12 gap-3 sm:gap-4"
          >
            <figure
              data-ghero-plate
              className="col-span-7 overflow-hidden border border-border-dark bg-deep-forest"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={jinnahPlate.src}
                  alt={jinnahPlate.alt}
                  width={jinnahPlate.width}
                  height={jinnahPlate.height}
                  preload={true}
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 56vw, 28vw"
                  className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/80 via-transparent to-transparent"
                />
                <figcaption className="absolute right-3 bottom-2.5 left-3 flex items-baseline justify-between gap-2 text-[10px] tracking-[0.16em] text-heritage-ivory/85 uppercase">
                  <span>M. A. Jinnah</span>
                  <span className="text-heritage-gold">{jinnahPlate.date}</span>
                </figcaption>
              </div>
            </figure>

            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <figure
                data-ghero-plate
                className="overflow-hidden border border-border-dark bg-deep-forest"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={iqbalPlate.src}
                    alt={iqbalPlate.alt}
                    width={iqbalPlate.width}
                    height={iqbalPlate.height}
                    sizes="(max-width: 1024px) 38vw, 18vw"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent"
                  />
                  <figcaption className="absolute right-2.5 bottom-2 left-2.5 text-[10px] tracking-[0.14em] text-heritage-ivory/85 uppercase">
                    Allama Iqbal
                  </figcaption>
                </div>
              </figure>

              <figure
                data-ghero-plate
                className="overflow-hidden border border-border-dark bg-deep-forest"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={liaquatPlate.src}
                    alt={liaquatPlate.alt}
                    width={liaquatPlate.width}
                    height={liaquatPlate.height}
                    sizes="(max-width: 1024px) 38vw, 18vw"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent"
                  />
                  <figcaption className="absolute right-2.5 bottom-2 left-2.5 text-[10px] tracking-[0.14em] text-heritage-ivory/85 uppercase">
                    Liaquat Ali Khan
                  </figcaption>
                </div>
              </figure>
            </div>

            <figure
              data-ghero-plate
              className="col-span-12 overflow-hidden border border-heritage-gold/40 bg-deep-forest"
            >
              <div className="relative aspect-[21/8] w-full overflow-hidden">
                <Image
                  src={lahorePlate.src}
                  alt={lahorePlate.alt}
                  width={lahorePlate.width}
                  height={lahorePlate.height}
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  className="h-full w-full object-cover object-[50%_28%] grayscale contrast-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/85 via-transparent to-transparent"
                />
                <figcaption className="absolute right-3 bottom-2.5 left-3 flex items-baseline justify-between gap-2 text-[10px] tracking-[0.18em] text-heritage-ivory/85 uppercase">
                  <span>All-India Muslim League Working Group, Lahore</span>
                  <span className="text-heritage-gold">March 1940</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Exhibition Anchor Bar */}
      <div
        data-ghero-fade
        className="relative z-10 mx-auto mt-10 w-full max-w-[1440px] border-t border-border-dark/75 px-5 pt-4 sm:px-8 lg:px-12"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-1 text-[11px] font-medium tracking-[0.16em] text-heritage-ivory/75 uppercase">
          {[
            { label: "01 People Behind the Story", id: "#personalities" },
            { label: "02 Moments Preserved in History", id: "#photographs" },
            { label: "03 Connecting People to Moments", id: "#connections" },
            { label: "04 Preserved with Provenance", id: "#provenance" },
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
