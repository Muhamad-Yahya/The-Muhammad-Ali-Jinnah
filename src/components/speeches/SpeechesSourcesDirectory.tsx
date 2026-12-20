"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, BookMarked, ExternalLink } from "lucide-react";
import { ARCHIVE_SOURCES_DIRECTORY } from "@/content/jinnah-speeches";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CLASSIFICATION_STANDARDS = [
  {
    label: "Original Official Transcript",
    detail:
      "Verbatim text recorded directly in official parliamentary or institutional proceedings (such as Constituent Assembly Debates or State Bank archives).",
  },
  {
    label: "Published Official Transcript",
    detail:
      "Addresses preserved in authorized Government of Pakistan and contemporary archival compilations (e.g., Speeches as Governor-General 1947–48).",
  },
  {
    label: "Historical Summary & Context",
    detail:
      "Editorial context written to explain setting, date, and historical significance—never enclosed in quotation marks or presented as verbatim speech.",
  },
  {
    label: "Audio & Unavailable Material",
    detail:
      "Where an original voice recording is not hosted or a full transcript is omitted, the status is stated transparently rather than synthesized or paraphrased.",
  },
] as const;

export function SpeechesSourcesDirectory() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-src-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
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
      id="sources-directory"
      ref={sectionRef}
      aria-labelledby="sources-heading"
      className="relative overflow-hidden bg-deep-forest py-24 text-flag-white sm:py-32"
    >
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-src-reveal
          className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              04 / Historical Context &amp; Provenance
            </p>
            <h2
              id="sources-heading"
              className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium leading-[0.98] text-flag-white"
            >
              EVERY WORD HAS A HISTORY.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/80">
            Misattributed quotations distort historical understanding. This
            archive separates verified verbatim texts from editorial commentary
            and cites every institutional repository.
          </p>
        </div>

        {/* Classification Methodology */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-border-dark border-y border-border-dark md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {CLASSIFICATION_STANDARDS.map((std) => (
            <div
              key={std.label}
              data-src-reveal
              className="py-7 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <p className="text-[11px] font-semibold tracking-[0.18em] text-heritage-gold uppercase">
                {std.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-heritage-ivory/80">
                {std.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Source Directory */}
        <div className="mt-14">
          <p
            data-src-reveal
            className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase"
          >
            <BookMarked className="h-4 w-4" />
            <span>Authoritative Source Directory</span>
          </p>

          <div className="mt-6 divide-y divide-border-dark border-y border-border-dark">
            {ARCHIVE_SOURCES_DIRECTORY.map((entry) => (
              <div
                key={entry.id}
                data-src-reveal
                className="grid grid-cols-1 items-center gap-4 py-5 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <span className="border border-heritage-gold/45 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                    {entry.category}
                  </span>
                  <p className="mt-1.5 text-xs tracking-[0.14em] text-muted-gold uppercase">
                    {entry.yearOrPeriod}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl font-medium text-flag-white">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-heritage-ivory/85">
                    {entry.institutionOrAuthor}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-grey sm:text-sm">
                    {entry.note}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-border-dark px-3.5 py-2 text-[10px] font-semibold tracking-[0.16em] text-heritage-ivory uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                  >
                    <span>Reference</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continue Journey CTA */}
        <div
          data-src-reveal
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border-dark pt-10 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
              Continue Exploring THE WORLD OF JINNAH
            </p>
            <p className="mt-1 font-display text-2xl text-heritage-ivory sm:text-3xl">
              Follow the chronology behind these addresses.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/timeline"
              className="group inline-flex items-center gap-2.5 border border-heritage-gold bg-heritage-gold px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
            >
              <span>Interactive Timeline</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/movement"
              className="group inline-flex items-center gap-2.5 border border-border-dark bg-midnight-emerald/55 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
            >
              <span>Pakistan Movement</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
