"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  VolumeX,
} from "lucide-react";
import { FEATURED_AUG_11_SPEECH } from "@/content/jinnah-speeches";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FeaturedSpeechCenterpiece() {
  const sectionRef = useRef<HTMLElement>(null);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const speech = FEATURED_AUG_11_SPEECH;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-aug11-heading]", {
          clipPath: "inset(0% 100% 0% 0%)",
          x: 34,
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

        gsap.from("[data-aug11-quote]", {
          clipPath: "inset(0% 0% 100% 0%)",
          y: 22,
          opacity: 0,
          duration: 1.15,
          ease: "power3.inOut",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: "[data-aug11-quote]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-aug11-reveal]", {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });

        gsap.from("[data-aug11-rule]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-aug11-rule]",
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleDownloadTranscript = () => {
    const content = [
      "THE WORLD OF JINNAH — VERIFIED ARCHIVAL TRANSCRIPT",
      `Title: ${speech.title}`,
      `Date: ${speech.date}`,
      `Location: ${speech.location}`,
      `Record Classification: ${speech.recordType}`,
      `Source: ${speech.sourceTitle} (${speech.sourceInstitution})`,
      `Reference URL: ${speech.sourceUrl}`,
      "",
      "--- VERIFIED TRANSCRIPT EXTRACTS ---",
      "",
      ...speech.transcriptParagraphs,
      "",
      `Note: ${speech.transcriptAvailableNote}`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jinnah-11-august-1947-constituent-assembly.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="featured-11-august"
      ref={sectionRef}
      aria-labelledby="aug11-heading"
      className="relative overflow-hidden bg-pakistan-green py-24 text-flag-white sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 72% at 28% 35%, rgba(1, 65, 28, 0.88) 0%, rgba(11, 43, 26, 0.94) 55%, rgba(7, 27, 18, 0.99) 100%)",
        }}
      />
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Monumental Header */}
        <div
          data-aug11-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
        >
          <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.26em] text-heritage-gold uppercase">
            <span className="h-px w-8 bg-heritage-gold" aria-hidden="true" />
            <span>Featured Historical Address · {speech.date}</span>
          </span>
          <span className="border border-heritage-gold/45 bg-midnight-emerald/55 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-heritage-gold uppercase">
            {speech.recordType}
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Featured Speech Excerpt & Controls */}
          <div className="lg:col-span-7">
            <p
              data-aug11-reveal
              className="text-xs tracking-[0.2em] text-muted-gold uppercase"
            >
              {speech.location} · {speech.occasion}
            </p>

            <h2
              id="aug11-heading"
              data-aug11-heading
              className="mt-3 font-display text-[clamp(2.35rem,4.4vw,4.35rem)] font-medium tracking-[-0.02em] leading-[1.0] text-flag-white"
            >
              {speech.title}
            </h2>

            <p
              data-aug11-reveal
              className="mt-5 max-w-2xl text-base leading-relaxed text-heritage-ivory/82"
            >
              {speech.historicalContext}
            </p>

            {/* Large Editorial Excerpt */}
            <blockquote
              data-aug11-quote
              className="relative mt-9 border-l-2 border-heritage-gold pl-6 sm:pl-8"
            >
              <span
                data-aug11-rule
                aria-hidden="true"
                className="mb-5 block h-px w-full origin-left bg-heritage-gold/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none block font-accent text-[4.5rem] leading-[0.65] text-heritage-gold/45 select-none"
              >
                &ldquo;
              </span>
              <p className="mt-2 font-display text-[clamp(1.65rem,2.9vw,2.75rem)] font-normal leading-[1.24] text-flag-white">
                &ldquo;{speech.excerpt}&rdquo;
              </p>
              <footer className="mt-5 text-[11px] tracking-[0.18em] text-heritage-gold uppercase">
                Muhammad Ali Jinnah · {speech.date} · {speech.sourceTitle}
              </footer>
            </blockquote>

            {/* Transcript Action Controls */}
            <div
              data-aug11-reveal
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => setTranscriptOpen((prev) => !prev)}
                aria-expanded={transcriptOpen}
                className="inline-flex items-center gap-2.5 border border-heritage-gold bg-heritage-gold px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
              >
                <FileText className="h-4 w-4" />
                <span>
                  {transcriptOpen
                    ? "Hide Verified Transcript"
                    : "Read Complete Verified Extract"}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    transcriptOpen && "rotate-180",
                  )}
                />
              </button>

              {speech.downloadPermitted && (
                <button
                  type="button"
                  onClick={handleDownloadTranscript}
                  className="inline-flex items-center gap-2 border border-border-dark bg-midnight-emerald/60 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Transcript (.txt)</span>
                </button>
              )}

              <a
                href={speech.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-muted-gold uppercase hover:text-heritage-gold"
              >
                <span>{speech.sourceInstitution}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <AnimatePresence initial={false}>
              {transcriptOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-7 border border-heritage-gold/40 bg-midnight-emerald/85 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-dark pb-4">
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                        Verified Parliamentary Transcript Extract
                      </span>
                      <span className="text-[11px] text-muted-grey">
                        {speech.sourceTitle}
                      </span>
                    </div>

                    <div className="mt-5 space-y-4 font-display text-lg leading-[1.65] text-heritage-ivory/92 sm:text-xl">
                      {speech.transcriptParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    <p className="mt-6 border-t border-border-dark pt-4 text-xs text-muted-grey">
                      {speech.transcriptAvailableNote}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Constituent Assembly Archival Photograph */}
          {speech.image && (
            <div className="lg:col-span-5">
              <figure>
                <div
                  data-aug11-frame
                  className="relative aspect-[7/5] w-full overflow-hidden border border-heritage-gold/40 bg-midnight-emerald"
                >
                  <Image
                    src={speech.image.src}
                    alt={speech.image.alt}
                    width={speech.image.width}
                    height={speech.image.height}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-full w-full object-cover object-center grayscale contrast-[1.08]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/70 via-transparent to-transparent"
                  />
                </div>

                <figcaption
                  data-aug11-reveal
                  className="mt-3.5 flex flex-col gap-1.5 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75"
                >
                  <div className="flex items-baseline justify-between gap-2 font-medium text-flag-white">
                    <span>Constituent Assembly Chamber, Karachi</span>
                    <span className="text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                      August 1947
                    </span>
                  </div>
                  <p className="leading-relaxed">
                    Archival photograph of Muhammad Ali Jinnah addressing the
                    Constituent Assembly of Pakistan in August 1947 (transfer
                    proceedings plate).
                  </p>
                  <a
                    href={speech.image.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                  >
                    <span>{speech.image.attribution}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </figcaption>
              </figure>

              {/* Transparent Audio Archive Notice */}
              <div
                data-aug11-reveal
                className="mt-6 flex items-start gap-3 border border-border-dark bg-midnight-emerald/55 p-4 text-xs leading-relaxed text-heritage-ivory/78"
              >
                <VolumeX className="mt-0.5 h-4 w-4 shrink-0 text-heritage-gold" />
                <div>
                  <p className="font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                    Audio Recording Status
                  </p>
                  <p className="mt-1">{speech.audioStatus}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
