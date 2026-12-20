"use client";

import Link from "next/link";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { ARCHIVAL_IMAGES, SITE_BRAND } from "@/content/jinnah-homepage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LegacySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const closingPortrait = ARCHIVAL_IMAGES.jinnahCap1945;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-legacy-reveal]", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });

        gsap.from("[data-legacy-portrait]", {
          scale: 1.07,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="legacy"
      ref={sectionRef}
      aria-labelledby="legacy-heading"
      className="relative overflow-hidden bg-pakistan-green py-28 text-flag-white sm:py-36 lg:py-44"
    >
      {/* Atmospheric Pakistan Green -> Midnight Emerald Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 45%, rgba(1, 65, 28, 0.85) 0%, rgba(11, 43, 26, 0.92) 55%, rgba(7, 27, 18, 0.98) 100%)",
        }}
      />
      <div className="archival-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle Framed Portrait Silhouette */}
      <div
        data-legacy-portrait
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-20 lg:block"
      >
        <Image
          src={closingPortrait.src}
          alt=""
          width={closingPortrait.width}
          height={closingPortrait.height}
          sizes="50vw"
          className="h-full w-full object-cover object-top grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pakistan-green via-pakistan-green/60 to-midnight-emerald" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-emerald via-transparent to-midnight-emerald/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-start lg:items-center lg:text-center">
          <div
            data-legacy-reveal
            className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{SITE_BRAND.name} · 1876 – 1948</span>
            <span
              className="hidden h-px w-8 bg-heritage-gold/75 lg:block"
              aria-hidden="true"
            />
          </div>

          <h2
            id="legacy-heading"
            data-legacy-reveal
            className="mt-6 font-display text-[clamp(2.75rem,5.8vw,5.75rem)] font-medium tracking-[-0.02em] leading-[0.95] text-flag-white"
          >
            A LEGACY THAT SHAPED A NATION.
          </h2>

          <p
            data-legacy-reveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/85 sm:text-xl"
          >
            Explore the story, struggles, principles, and vision of the man
            whose leadership helped shape Pakistan.
          </p>

          <div
            data-legacy-reveal
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="/biography"
              className="group inline-flex items-center justify-center gap-3 border border-heritage-gold bg-heritage-gold px-7 py-4 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>DISCOVER THE WORLD OF JINNAH</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="inline-flex items-center justify-center gap-2.5 border border-border-dark bg-midnight-emerald/55 px-6 py-4 text-xs font-semibold tracking-[0.2em] text-heritage-ivory uppercase transition-colors duration-200 hover:border-heritage-gold hover:text-heritage-gold"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Return to Opening</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
