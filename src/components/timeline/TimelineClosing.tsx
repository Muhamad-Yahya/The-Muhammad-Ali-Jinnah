"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function TimelineClosing() {
  const closingRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-tlclosing-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: closingRef.current,
            start: "top 78%",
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
      aria-labelledby="tl-closing-heading"
      className="relative overflow-hidden bg-pakistan-green py-24 text-flag-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 45%, rgba(1, 65, 28, 0.85) 0%, rgba(11, 43, 26, 0.94) 55%, rgba(7, 27, 18, 0.98) 100%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-left lg:text-center">
          <p
            data-tlclosing-reveal
            className="text-[11px] font-semibold tracking-[0.26em] text-heritage-gold uppercase"
          >
            1876 — 1948 · Chronological Archive Complete
          </p>

          <h2
            id="tl-closing-heading"
            data-tlclosing-reveal
            className="mt-5 font-display text-[clamp(2.4rem,5vw,4.8rem)] font-medium tracking-[-0.02em] leading-[0.96] text-flag-white"
          >
            FROM CHRONICLE TO LEGACY.
          </h2>

          <p
            data-tlclosing-reveal
            className="mt-6 text-base leading-relaxed text-heritage-ivory/84 sm:text-lg"
          >
            Continue deeper into the personal chapters behind these milestones,
            or explore Quaid-e-Azam&apos;s verified speeches and archival
            photographs.
          </p>

          <div
            data-tlclosing-reveal
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center lg:justify-center"
          >
            <Link
              href="/biography"
              className="group inline-flex items-center justify-center gap-3 border border-heritage-gold bg-heritage-gold px-6 py-4 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors duration-200 hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>Read the Full Biography</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/movement"
              className="group inline-flex items-center justify-center gap-3 border border-border-dark bg-midnight-emerald/55 px-6 py-4 text-xs font-semibold tracking-[0.2em] text-flag-white uppercase transition-colors duration-200 hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Explore Pakistan Movement</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
