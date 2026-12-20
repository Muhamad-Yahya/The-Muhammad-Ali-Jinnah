"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, FileText } from "lucide-react";
import { LAHORE_RESOLUTION_DATA } from "@/content/jinnah-movement";
import { cn } from "@/lib/utils";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type DocumentViewMode = "verbatim" | "meaning";

export function LahoreResolutionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [docMode, setDocMode] = useState<DocumentViewMode>("verbatim");
  const { image, secondaryImage } = LAHORE_RESOLUTION_DATA;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-lahore-title]", {
          clipPath: "inset(0% 100% 0% 0%)",
          x: 28,
          opacity: 0,
          duration: 1.25,
          ease: "expo.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        gsap.from("[data-lahore-document]", {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 1.05,
          ease: "power3.inOut",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-lahore-document]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-lahore-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        });

        gsap.utils
          .toArray<HTMLElement>("[data-lahore-frame]")
          .forEach((frame, index) => {
            gsap.from(frame, {
              clipPath:
                index % 2 === 0
                  ? "inset(0% 100% 0% 0%)"
                  : "inset(0% 0% 0% 100%)",
              duration: 1.1,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: frame,
                start: "top 84%",
                once: true,
              },
            });
          });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="lahore-resolution"
      ref={sectionRef}
      aria-labelledby="lahore-heading"
      className="relative overflow-hidden bg-pakistan-green py-28 text-flag-white sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 25%, rgba(1, 65, 28, 0.88) 0%, rgba(11, 43, 26, 0.94) 55%, rgba(7, 27, 18, 0.99) 100%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Monumental Turning-Point Header */}
        <div
          data-lahore-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
        >
          <span className="text-[11px] tracking-[0.2em] text-heritage-ivory/80 uppercase">
            {LAHORE_RESOLUTION_DATA.subtitle}
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="lahore-heading"
              data-lahore-title
              className="font-display text-[clamp(2.85rem,6vw,6rem)] font-medium tracking-[-0.02em] leading-[0.94] text-flag-white"
            >
              {LAHORE_RESOLUTION_DATA.title}
            </h2>
          </div>
          <p
            data-lahore-reveal
            className="font-display text-xl leading-snug italic text-heritage-ivory/90 sm:text-2xl lg:col-span-5"
          >
            {LAHORE_RESOLUTION_DATA.lead}
          </p>
        </div>

        {/* Full-Width Archival Photography Spread */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div
              data-lahore-frame
              className="relative aspect-[1657/1113] w-full overflow-hidden border border-heritage-gold/40 bg-midnight-emerald"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-heritage-ivory/75">
              <span>{image.caption}</span>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
              >
                <span>{image.attribution}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </figcaption>
          </figure>

          <figure className="flex flex-col justify-between lg:col-span-4">
            <div
              data-lahore-frame
              className="relative aspect-[750/598] w-full overflow-hidden border border-border-dark bg-midnight-emerald"
            >
              <Image
                src={secondaryImage.src}
                alt={secondaryImage.alt}
                width={secondaryImage.width}
                height={secondaryImage.height}
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
              />
            </div>
            <figcaption className="mt-3 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75">
              <p className="font-medium text-flag-white">
                {secondaryImage.title} ({secondaryImage.date})
              </p>
              <p className="mt-1 leading-relaxed">{secondaryImage.caption}</p>
            </figcaption>
          </figure>
        </div>

        {/* Distinct Leadership Roles */}
        <ExpandableSectionContent
          controlClassName="text-heritage-gold"
          previewItems
          className="mt-14 grid grid-cols-1 divide-y divide-border-dark border-y border-border-dark text-sm leading-relaxed md:grid-cols-3 md:divide-x md:divide-y-0 sm:text-base"
        >
          {LAHORE_RESOLUTION_DATA.roles.map((person) => (
            <div
              key={person.name}
              data-lahore-reveal
              className="py-7 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                {person.role}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-flag-white">
                {person.name}
              </h3>
              <p
                data-expandable-item
                className="mt-3 overflow-hidden text-sm leading-relaxed text-heritage-ivory/82 transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none"
              >
                {person.detail}
              </p>
            </div>
          ))}
        </ExpandableSectionContent>

        {/* Interactive Primary Document Panel */}
        <div
          data-lahore-document
          className="mt-14 border border-heritage-gold/45 bg-midnight-emerald/90 p-6 sm:p-10"
        >
          <div className="flex flex-col gap-4 border-b border-border-dark pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
              <FileText className="h-4 w-4" />
              <span>Primary Constitutional Extract · March 1940</span>
            </div>

            <div
              role="tablist"
              aria-label="Lahore Resolution text and analysis"
              className="flex items-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={docMode === "verbatim"}
                onClick={() => setDocMode("verbatim")}
                className={cn(
                  "border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors",
                  docMode === "verbatim"
                    ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                    : "border-border-dark text-heritage-ivory/75 hover:border-heritage-gold hover:text-flag-white",
                )}
              >
                Original Text
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={docMode === "meaning"}
                onClick={() => setDocMode("meaning")}
                className={cn(
                  "border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors",
                  docMode === "meaning"
                    ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                    : "border-border-dark text-heritage-ivory/75 hover:border-heritage-gold hover:text-flag-white",
                )}
              >
                Historical Interpretation
              </button>
            </div>
          </div>

          <div className="mt-6">
            <AnimatePresence mode="wait">
              {docMode === "verbatim" ? (
                <motion.blockquote
                  key="verbatim"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-display text-xl leading-[1.45] text-flag-white sm:text-2xl lg:text-[1.75rem]">
                    &ldquo;{LAHORE_RESOLUTION_DATA.documentExtract}&rdquo;
                  </p>
                  <footer className="mt-5 text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                    Source: {LAHORE_RESOLUTION_DATA.source}
                  </footer>
                </motion.blockquote>
              ) : (
                <motion.div
                  key="meaning"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4 text-base leading-relaxed text-heritage-ivory/86 sm:text-lg"
                >
                  <p>{LAHORE_RESOLUTION_DATA.plainMeaning}</p>
                  <p className="text-[11px] tracking-[0.16em] text-muted-gold uppercase">
                    Reference: Ayesha Jalal, The Sole Spokesman; All-India
                    Muslim League 1940 Session Records
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
