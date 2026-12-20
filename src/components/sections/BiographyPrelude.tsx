"use client";

import Link from "next/link";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ARCHIVAL_IMAGES } from "@/content/jinnah-homepage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BiographyPrelude() {
  const sectionRef = useRef<HTMLElement>(null);
  const earlyPortrait = ARCHIVAL_IMAGES.barrister1910;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bio-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.from("[data-bio-image-frame]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-bio-image-frame]",
            start: "top 80%",
            once: true,
          },
        });

        gsap.from("[data-bio-image]", {
          scale: 1.09,
          duration: 1.25,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-bio-image-frame]",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="biography"
      ref={sectionRef}
      aria-labelledby="biography-heading"
      className="relative bg-heritage-ivory py-24 text-slate-ink sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Section Index */}
        <div
          data-bio-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
            01 / Introduction — The Legacy
          </span>
          <span className="text-[11px] tracking-[0.2em] text-slate-ink/65 uppercase">
            Karachi · London · Bombay · 1876–1948
          </span>
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <h2
              id="biography-heading"
              data-bio-reveal
              className="font-display text-[clamp(2.45rem,4.8vw,4.9rem)] font-medium tracking-[-0.02em] leading-[0.98] text-slate-ink"
            >
              THE STORY OF A MAN.
              <span className="mt-1 block italic text-pakistan-green">
                THE BIRTH OF A NATION.
              </span>
            </h2>

            <div
              data-bio-reveal
              className="mt-8 grid grid-cols-1 gap-6 text-base leading-[1.75] text-slate-ink/85 sm:grid-cols-2 sm:gap-8 sm:text-[17px]"
            >
              <p>
                Before he was revered as{" "}
                <strong className="font-semibold text-slate-ink">
                  Quaid-e-Azam
                </strong>{" "}
                — the Great Leader — Muhammad Ali Jinnah was a young student
                from Karachi who mastered English constitutional law at
                Lincoln&apos;s Inn and built an uncompromising legal reputation in
                Bombay.
              </p>
              <p>
                Across five decades of public life, he sought constitutional
                safeguards, parliamentary accountability, and self-determination.
                When political reconciliation failed, his disciplined leadership
                guided millions to the creation of Pakistan on 14 August 1947.
              </p>
            </div>

            {/* Verified Editorial Ledger */}
            <dl
              data-bio-reveal
              className="mt-12 grid grid-cols-1 gap-6 border-y border-border-light py-7 sm:grid-cols-3"
            >
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                  Birth
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-medium text-slate-ink">
                  25 Dec 1876
                </dd>
                <dd className="mt-0.5 text-xs text-slate-ink/70">
                  Wazir Mansion, Karachi
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                  Lincoln&apos;s Inn
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-medium text-slate-ink">
                  1896
                </dd>
                <dd className="mt-0.5 text-xs text-slate-ink/70">
                  Called to the Bar at age nineteen
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                  First Head of State
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-medium text-slate-ink">
                  15 Aug 1947
                </dd>
                <dd className="mt-0.5 text-xs text-slate-ink/70">
                  Sworn in as Governor-General
                </dd>
              </div>
            </dl>

            <div
              data-bio-reveal
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <Link
                href="/biography"
                className="group inline-flex items-center gap-3 border border-pakistan-green bg-pakistan-green px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-flag-white uppercase transition-colors duration-200 hover:bg-midnight-emerald"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/timeline"
                className="inline-flex items-center gap-2 border-b border-slate-ink/35 pb-1 text-xs font-semibold tracking-[0.18em] text-slate-ink uppercase transition-colors hover:border-pakistan-green hover:text-pakistan-green"
              >
                Explore 1876–1948 Timeline
              </Link>
            </div>
          </div>

          {/* Right Archival Photograph Plate */}
          <div className="lg:col-span-5">
            <figure className="relative">
              <div
                data-bio-image-frame
                className="relative aspect-[1080/1308] w-full overflow-hidden border border-border-light bg-slate-ink/10"
              >
                <Image
                  data-bio-image
                  src={earlyPortrait.src}
                  alt={earlyPortrait.alt}
                  width={earlyPortrait.width}
                  height={earlyPortrait.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                />
              </div>

              <figcaption
                data-bio-reveal
                className="mt-4 flex flex-col gap-1 border-t border-border-light pt-3 text-xs text-slate-ink/75"
              >
                <div className="flex items-center justify-between gap-2 font-medium text-slate-ink">
                  <span>{earlyPortrait.title}</span>
                  <span className="tracking-[0.18em] text-pakistan-green uppercase">
                    {earlyPortrait.date}
                  </span>
                </div>
                <p className="leading-relaxed">{earlyPortrait.caption}</p>
                <a
                  href={earlyPortrait.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex w-fit items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-pakistan-green uppercase hover:underline"
                >
                  <span>{earlyPortrait.license} · Wikimedia Commons</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
