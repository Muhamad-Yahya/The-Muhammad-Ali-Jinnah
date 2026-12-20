"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, ExternalLink, X } from "lucide-react";
import { GALLERY_PLATES } from "@/content/jinnah-homepage";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PLATE_LAYOUT_SPANS = [
  "lg:col-span-4",
  "lg:col-span-8",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-4",
  "lg:col-span-8",
] as const;

export function ArchivalGalleryPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-gallery-plate]", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-gallery-grid]",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        lastTriggerRef.current?.focus();
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_PLATES.length,
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const activePlate =
    selectedIndex !== null ? GALLERY_PLATES[selectedIndex] : null;

  const closeLightbox = () => {
    setSelectedIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 50);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative bg-midnight-emerald py-24 text-flag-white sm:py-32 lg:py-36"
    >
      <div className="archival-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              05 / History in Frames — Exhibition
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display text-[clamp(2.35rem,4.6vw,4.7rem)] font-medium leading-[0.98] text-flag-white"
            >
              AUTHENTIC ARCHIVAL PLATES
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/75">
            Every photograph in this digital exhibition is a verified public
            domain archival record, presented with full historical attribution.
          </p>
        </div>

        {/* Asymmetric Museum Exhibition Grid */}
        <div
          data-gallery-grid
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {GALLERY_PLATES.map((plate, index) => (
            <figure
              key={plate.id}
              data-gallery-plate
              className={cn(
                "group flex flex-col justify-between border border-border-dark bg-deep-forest/45 p-3 sm:p-4",
                PLATE_LAYOUT_SPANS[index] ?? "lg:col-span-6",
              )}
            >
              <button
                type="button"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setSelectedIndex(index);
                }}
                aria-label={`Inspect archival photograph: ${plate.title} (${plate.date})`}
                className="relative block w-full overflow-hidden bg-midnight-emerald text-left"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:h-[360px] lg:aspect-auto">
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    width={plate.width}
                    height={plate.height}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                  />
                </div>

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-border-dark bg-midnight-emerald/85 px-2.5 py-1 text-[10px] tracking-[0.18em] text-heritage-ivory uppercase transition-colors group-hover:border-heritage-gold group-hover:text-heritage-gold">
                  <Expand className="h-3 w-3" />
                  <span>Inspect</span>
                </span>
              </button>

              <figcaption className="mt-4 flex flex-col gap-1.5 px-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-medium text-flag-white sm:text-2xl">
                    {plate.title}
                  </h3>
                  <span className="shrink-0 text-[11px] tracking-[0.18em] text-heritage-gold uppercase">
                    {plate.date}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-heritage-ivory/72">
                  {plate.caption}
                </p>
                <p className="text-[10px] tracking-[0.14em] text-muted-grey uppercase">
                  {plate.attribution} · {plate.license}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-border-dark pt-8 sm:flex-row sm:items-center">
          <p className="font-display text-2xl text-heritage-ivory">
            Explore all 26 archival plates and 9 historical personalities.
          </p>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2.5 border border-heritage-gold/65 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
          >
            <span>Open People &amp; Photographs Exhibition</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {activePlate && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Archival Plate: ${activePlate.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-emerald/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-border-dark bg-deep-forest"
            >
              <div className="flex items-center justify-between border-b border-border-dark px-5 py-3.5 sm:px-6">
                <span className="text-[11px] tracking-[0.2em] text-heritage-gold uppercase">
                  Plate 0{selectedIndex + 1} / 0{GALLERY_PLATES.length} ·{" "}
                  {activePlate.date}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous archival photograph"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_PLATES.length) %
                          GALLERY_PLATES.length,
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next archival photograph"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % GALLERY_PLATES.length,
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close archival lightbox"
                    onClick={closeLightbox}
                    className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
                <div className="relative flex min-h-[300px] items-center justify-center bg-midnight-emerald p-4 sm:min-h-[420px] lg:col-span-8 lg:p-6">
                  <Image
                    src={activePlate.src}
                    alt={activePlate.alt}
                    width={activePlate.width}
                    height={activePlate.height}
                    sizes="(max-width: 1024px) 92vw, 60vw"
                    className="max-h-[64vh] w-auto object-contain grayscale contrast-[1.06]"
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-border-dark p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                      {activePlate.date}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-medium text-flag-white">
                      {activePlate.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-heritage-ivory/82">
                      {activePlate.caption}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-border-dark pt-5 text-xs text-heritage-ivory/75">
                    <p>
                      <span className="text-muted-grey">Attribution:</span>{" "}
                      {activePlate.attribution}
                    </p>
                    <p className="mt-1">
                      <span className="text-muted-grey">License:</span>{" "}
                      {activePlate.license}
                    </p>
                    <a
                      href={activePlate.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 border border-heritage-gold/60 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                    >
                      <span>View Wikimedia Source</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
