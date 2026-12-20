"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { BIOGRAPHY_CLOSING } from "@/content/jinnah-biography";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BiographyClosing() {
  const closingRef = useRef<HTMLElement>(null);
  const { portrait } = BIOGRAPHY_CLOSING;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bioclosing-reveal]", {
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

        gsap.from("[data-bioclosing-frame]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-bioclosing-frame]",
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
      aria-labelledby="bio-closing-heading"
      className="relative overflow-hidden bg-pakistan-green py-24 text-flag-white sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 30% 45%, rgba(1, 65, 28, 0.85) 0%, rgba(11, 43, 26, 0.94) 55%, rgba(7, 27, 18, 0.98) 100%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        <div className="lg:col-span-7">
          <p
            data-bioclosing-reveal
            className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase"
          >
            <span className="h-px w-8 bg-heritage-gold/75" aria-hidden="true" />
            <span>{BIOGRAPHY_CLOSING.label}</span>
          </p>

          <h2
            id="bio-closing-heading"
            data-bioclosing-reveal
            className="mt-5 font-display text-[clamp(2.6rem,5.4vw,5.4rem)] font-medium tracking-[-0.02em] leading-[0.95] text-flag-white"
          >
            {BIOGRAPHY_CLOSING.headline}
          </h2>

          <p
            data-bioclosing-reveal
            className="mt-6 max-w-2xl text-base leading-relaxed text-heritage-ivory/86 sm:text-xl"
          >
            {BIOGRAPHY_CLOSING.supportingText}
          </p>

          <p
            data-bioclosing-reveal
            className="mt-4 max-w-xl text-sm leading-relaxed text-heritage-ivory/74 sm:text-base"
          >
            {BIOGRAPHY_CLOSING.reflection}
          </p>

          <div
            data-bioclosing-reveal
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
              href="/movement"
              className="group inline-flex items-center justify-center gap-3 border border-border-dark bg-midnight-emerald/55 px-6 py-4 text-xs font-semibold tracking-[0.2em] text-flag-white uppercase transition-colors duration-200 hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Discover the Pakistan Movement</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-[480px] lg:ml-auto">
            <div
              data-bioclosing-frame
              className="relative aspect-[4/3] w-full overflow-hidden border border-heritage-gold/40 bg-midnight-emerald"
            >
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                sizes="(max-width: 1024px) 90vw, 480px"
                className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent"
              />
            </div>
            <figcaption
              data-bioclosing-reveal
              className="mt-3.5 flex items-baseline justify-between gap-3 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75"
            >
              <span>{portrait.title}</span>
              <span className="text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                {portrait.date} · {portrait.license}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
