"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { MOVEMENT_CLOSING } from "@/content/jinnah-movement";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MovementClosing() {
  const closingRef = useRef<HTMLElement>(null);
  const { image } = MOVEMENT_CLOSING;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-mvclosing-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: closingRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.from("[data-mvclosing-frame]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-mvclosing-frame]",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: closingRef },
  );

  return (
    <section
      ref={closingRef}
      aria-labelledby="mv-closing-heading"
      className="relative overflow-hidden bg-pakistan-green py-24 text-flag-white sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 30% 45%, rgba(1, 65, 28, 0.88) 0%, rgba(11, 43, 26, 0.94) 55%, rgba(7, 27, 18, 0.98) 100%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-7">
          <p
            data-mvclosing-reveal
            className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{MOVEMENT_CLOSING.label}</span>
          </p>

          <h2
            id="mv-closing-heading"
            data-mvclosing-reveal
            className="mt-5 font-display text-[clamp(2.6rem,5.3vw,5.3rem)] font-medium tracking-[-0.02em] leading-[0.95] text-flag-white"
          >
            {MOVEMENT_CLOSING.headline}
          </h2>

          <p
            data-mvclosing-reveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/86 sm:text-xl"
          >
            {MOVEMENT_CLOSING.supportingText}
          </p>

          <p
            data-mvclosing-reveal
            className="mt-4 max-w-xl text-sm leading-relaxed text-heritage-ivory/75 sm:text-base"
          >
            {MOVEMENT_CLOSING.reflection}
          </p>

          <div
            data-mvclosing-reveal
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="/timeline"
              className="group inline-flex items-center justify-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-4 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>Explore the Interactive Timeline</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/biography"
              className="group inline-flex items-center justify-center gap-3 border border-border-dark bg-midnight-emerald/55 px-6 py-4 text-xs font-semibold tracking-[0.2em] text-flag-white uppercase transition-colors duration-200 hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Discover Jinnah&apos;s Biography</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-[500px] lg:ml-auto">
            <div
              data-mvclosing-frame
              className="relative aspect-[1282/715] w-full overflow-hidden border border-heritage-gold/40 bg-midnight-emerald"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 90vw, 500px"
                className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent"
              />
            </div>
            <figcaption
              data-mvclosing-reveal
              className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75"
            >
              <span>{image.title}</span>
              <span className="text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                {image.date} · {image.license}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
