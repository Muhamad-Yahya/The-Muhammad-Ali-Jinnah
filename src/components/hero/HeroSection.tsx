"use client";

import Link from "next/link";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ARCHIVAL_IMAGES, SITE_BRAND } from "@/content/jinnah-homepage";
import { CrescentStar } from "@/components/hero/CrescentStar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.from("[data-hero-crescent]", {
          opacity: 0,
          scale: 0.92,
          rotate: -8,
          duration: 1.25,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-hero-portrait]",
            {
              clipPath: "inset(10% 0% 100% 0%)",
              scale: 1.07,
              opacity: 0,
              duration: 1.35,
              ease: "power3.out",
              clearProps: "clipPath,transform,opacity",
            },
            0.15,
          )
          .from(
            "[data-hero-label]",
            {
              y: 14,
              opacity: 0,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            0.55,
          )
          .from(
            "[data-hero-line]",
            {
              yPercent: 108,
              opacity: 0,
              duration: 0.9,
              stagger: 0.13,
              ease: "power4.out",
              clearProps: "transform,opacity",
            },
            0.68,
          )
          .from(
            "[data-hero-support]",
            {
              y: 18,
              opacity: 0,
              duration: 0.75,
              clearProps: "transform,opacity",
            },
            1.1,
          )
          .from(
            "[data-hero-cta]",
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            1.24,
          )
          .from(
            "[data-hero-nav]",
            {
              y: -14,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            1.34,
          )
          .from(
            "[data-hero-meta]",
            {
              opacity: 0,
              y: 10,
              duration: 0.7,
              clearProps: "transform,opacity",
            },
            1.45,
          );

        // Restrained scroll cue loop
        gsap.to("[data-scroll-arrow]", {
          y: 5,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });

        // Desktop-only subtle parallax depth on scroll
        mm.add("(min-width: 1024px)", () => {
          gsap.to("[data-hero-portrait-parallax]", {
            y: 48,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to("[data-hero-crescent]", {
            y: -32,
            rotate: 6,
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

  const portrait = ARCHIVAL_IMAGES.heroStudio1945;

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="Hero — Quaid-e-Azam Muhammad Ali Jinnah"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-midnight-emerald pt-20 pb-8 text-flag-white lg:pt-24 lg:pb-10"
    >
      {/* Atmospheric Pakistan Green & Midnight Emerald Layering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 68% at 72% 46%, rgba(1, 65, 28, 0.72) 0%, rgba(11, 43, 26, 0.44) 44%, rgba(7, 27, 18, 0.98) 84%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-midnight-emerald via-midnight-emerald/75 to-transparent lg:w-[58%]"
      />
      <div className="archival-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 bottom-24 right-5 hidden flex-col items-center justify-between border-r border-heritage-gold/25 pr-3 lg:flex"
      >
        <span className="text-[9px] font-semibold tracking-[0.28em] text-heritage-gold/80 [writing-mode:vertical-rl] uppercase">
          Cinematic Sequence · 01
        </span>
        <span className="text-[9px] tracking-[0.22em] text-heritage-ivory/55 [writing-mode:vertical-rl] uppercase">
          1876 — 1948
        </span>
      </div>

      {/* Crescent and Star National Identity Motif */}
      <div
        data-hero-crescent
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[-18%] z-0 w-[340px] text-heritage-ivory opacity-85 sm:right-[-6%] sm:w-[440px] lg:top-1/2 lg:right-[7%] lg:w-[540px] lg:-translate-y-1/2"
      >
        <CrescentStar className="h-auto w-full" />
      </div>

      {/* Main Editorial + Portrait Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Authentic Historical Portrait — Dominant Top Stage on Mobile, Right Stage on Desktop */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div
            data-hero-portrait-parallax
            className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[540px]"
          >
            {/* Subtle warm gold & emerald rim light behind the portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-45 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.16) 0%, rgba(1, 65, 28, 0.45) 50%, transparent 78%)",
              }}
            />

            <figure
              data-hero-portrait
              className="relative aspect-[757/993] w-full overflow-hidden bg-midnight-emerald"
            >
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 540px"
                className="h-full w-full object-cover object-top grayscale contrast-[1.1] brightness-[0.92]"
              />

              {/* Multi-directional vignette merging portrait seamlessly into Midnight Emerald */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 64% 68% at 50% 38%, transparent 36%, rgba(7, 27, 18, 0.62) 72%, #071B12 96%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald via-midnight-emerald/25 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-midnight-emerald/85 via-transparent to-midnight-emerald/55 lg:block"
              />

              {/* Fine Heritage Hairline Corner Bracket & Archival Plate Label */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-7 w-7 border-t border-r border-heritage-gold/45"
              />
              <figcaption className="absolute right-4 bottom-4 text-right text-[10px] tracking-[0.2em] text-heritage-ivory/65 uppercase">
                <span className="block text-heritage-gold/90">
                  Archival Plate · {portrait.date}
                </span>
                <span>{portrait.attribution}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Left Editorial Typography & Actions */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6 lg:pr-6">
          <div
            data-hero-label
            className="mb-5 flex items-center gap-3.5 text-[11px] font-semibold tracking-[0.28em] text-heritage-gold uppercase sm:text-xs"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>THE FOUNDER OF PAKISTAN</span>
          </div>

          <h1 className="font-display text-[clamp(2.9rem,6.1vw,6.15rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                ONE NATION.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block text-heritage-ivory">
                ONE DREAM.
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block italic text-heritage-gold">
                ONE LEADER.
              </span>
            </span>
          </h1>

          <p
            data-hero-support
            className="mt-6 max-w-xl text-base leading-relaxed text-heritage-ivory/82 sm:text-lg"
          >
            Discover the life, vision, leadership, and enduring legacy of
            Quaid-e-Azam Muhammad Ali Jinnah.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              data-hero-cta
              href="#biography"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#biography", -72);
              }}
              className="group inline-flex items-center justify-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:bg-heritage-ivory hover:border-heritage-ivory"
            >
              <span>EXPLORE HIS LEGACY</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <Link
              data-hero-cta
              href="/timeline"
              className="group inline-flex items-center justify-center gap-3 border border-border-dark bg-deep-forest/55 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-flag-white uppercase transition-colors duration-200 hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>DISCOVER HIS STORY</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Hero Editorial Metadata & Scroll Cue */}
      <div
        data-hero-meta
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] flex-col gap-4 border-t border-border-dark/70 px-5 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-6 lg:px-12"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] tracking-[0.22em] uppercase">
          <span className="font-semibold text-flag-white">
            {SITE_BRAND.name}
          </span>
          <span className="text-heritage-gold" aria-hidden="true">
            /
          </span>
          <span className="text-muted-gold">{SITE_BRAND.tagline}</span>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#biography", -72)}
          className="group inline-flex w-fit items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-heritage-ivory/75 uppercase transition-colors hover:text-heritage-gold"
        >
          <span>Scroll to Begin</span>
          <span
            data-scroll-arrow
            className="inline-flex h-7 w-7 items-center justify-center border border-border-dark transition-colors group-hover:border-heritage-gold"
          >
            <ArrowDown className="h-3.5 w-3.5 text-heritage-gold" />
          </span>
        </button>
      </div>
    </section>
  );
}
