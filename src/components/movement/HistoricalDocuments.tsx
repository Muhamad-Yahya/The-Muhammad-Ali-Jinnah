"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, FileText, X } from "lucide-react";
import { ARCHIVAL_DOCUMENTS } from "@/content/jinnah-movement";
import type { ArchivalDocumentItem } from "@/types/heritage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HistoricalDocuments() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDoc, setActiveDoc] = useState<ArchivalDocumentItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-doc-row]", {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-doc-ledger]",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (!activeDoc) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDoc(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeDoc]);

  return (
    <section
      id="historical-documents"
      ref={sectionRef}
      aria-labelledby="documents-heading"
      className="relative overflow-hidden bg-deep-forest py-24 text-flag-white sm:py-32"
    >
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              10 / Historical Documents &amp; Archival Collection
            </p>
            <h2
              id="documents-heading"
              className="mt-3 font-display text-[clamp(2.35rem,4.6vw,4.7rem)] font-medium leading-[0.98] text-flag-white"
            >
              PRIMARY CONSTITUTIONAL RECORDS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/78">
            Examine verified transcriptions and institutional source references
            for the resolutions, reports, statutes, and addresses that defined
            the Pakistan Movement.
          </p>
        </div>

        {/* Archival Ledger */}
        <div
          data-doc-ledger
          className="mt-10 divide-y divide-border-dark border-b border-border-dark"
        >
          {ARCHIVAL_DOCUMENTS.map((doc, idx) => (
            <article
              key={doc.id}
              data-doc-row
              className="grid grid-cols-1 items-center gap-5 py-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex items-baseline gap-4 lg:col-span-3">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-heritage-ivory uppercase">
                    {doc.date}
                  </p>
                  <p className="mt-0.5 text-[11px] tracking-[0.12em] text-muted-gold uppercase">
                    {doc.category}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-display text-2xl font-medium text-flag-white sm:text-3xl">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-heritage-ivory/78">
                  {doc.shortDescription}
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] text-muted-grey uppercase">
                  Archive: {doc.archiveSource}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveDoc(doc)}
                  className="inline-flex items-center gap-2 border border-heritage-gold/65 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Read Extract</span>
                </button>

                <a
                  href={doc.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open external source for ${doc.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory/75 transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Document Transcription Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Archival Document: ${activeDoc.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setActiveDoc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-emerald/92 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden border border-border-dark bg-deep-forest text-flag-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border-dark bg-midnight-emerald px-6 py-4 sm:px-8">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                    {activeDoc.category} · {activeDoc.date}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-grey">
                    {activeDoc.archiveSource}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close document preview"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
                <h3 className="font-display text-3xl font-medium text-flag-white sm:text-4xl">
                  {activeDoc.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-heritage-ivory/82 sm:text-base">
                  {activeDoc.historicalContext}
                </p>

                <div className="mt-7 border-l-2 border-heritage-gold bg-midnight-emerald/80 p-6">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                    Authenticated Transcription Extract
                  </p>
                  <blockquote className="mt-3 font-display text-xl leading-relaxed text-flag-white sm:text-2xl">
                    &ldquo;{activeDoc.transcriptionExcerpt}&rdquo;
                  </blockquote>
                  <p className="mt-4 text-[11px] tracking-[0.14em] text-muted-gold uppercase">
                    {activeDoc.attributionNote}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-dark pt-5">
                  <span className="text-xs text-muted-grey">
                    Institutional Reference: {activeDoc.archiveSource}
                  </span>
                  <a
                    href={activeDoc.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-heritage-gold bg-heritage-gold px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
                  >
                    <span>Open Original Reference</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
