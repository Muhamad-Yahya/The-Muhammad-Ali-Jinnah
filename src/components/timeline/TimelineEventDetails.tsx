"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  ExternalLink,
  X,
} from "lucide-react";
import type { TimelineMilestone } from "@/types/heritage";

interface TimelineEventDetailsProps {
  milestone: TimelineMilestone | null;
  allMilestones: readonly TimelineMilestone[];
  filteredMilestones: readonly TimelineMilestone[];
  onClose: () => void;
  onSelectMilestone: (milestoneId: string) => void;
}

export function TimelineEventDetails({
  milestone,
  allMilestones,
  filteredMilestones,
  onClose,
  onSelectMilestone,
}: TimelineEventDetailsProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const currentIdx = milestone
    ? filteredMilestones.findIndex((m) => m.id === milestone.id)
    : -1;
  const prevMilestone =
    currentIdx > 0 ? filteredMilestones[currentIdx - 1] : null;
  const nextMilestone =
    currentIdx >= 0 && currentIdx < filteredMilestones.length - 1
      ? filteredMilestones[currentIdx + 1]
      : null;

  useEffect(() => {
    if (!milestone) return;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && nextMilestone) {
        onSelectMilestone(nextMilestone.id);
      } else if (event.key === "ArrowLeft" && prevMilestone) {
        onSelectMilestone(prevMilestone.id);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [milestone, nextMilestone, prevMilestone, onClose, onSelectMilestone]);

  const relatedMilestones = milestone
    ? milestone.relatedEvents
        .map((id) => allMilestones.find((m) => m.id === id))
        .filter((m): m is TimelineMilestone => Boolean(m))
    : [];

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Historical Dossier: ${milestone.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-midnight-emerald/85 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-border-dark bg-deep-forest text-flag-white shadow-2xl"
          >
            {/* Dossier Top Header */}
            <div className="flex items-center justify-between border-b border-border-dark bg-midnight-emerald px-6 py-4 sm:px-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                  {milestone.category} · {milestone.dateLabel}
                </p>
                <p className="mt-0.5 text-xs text-muted-grey">
                  {milestone.location}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close Historical Dossier"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Dossier Body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              <p className="font-display text-5xl font-medium leading-none text-heritage-gold tabular-nums">
                {milestone.year}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-[1.08] text-flag-white sm:text-4xl">
                {milestone.title}
              </h2>

              {milestone.image && (
                <figure className="mt-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-dark bg-midnight-emerald">
                    <Image
                      src={milestone.image.src}
                      alt={milestone.image.alt}
                      width={milestone.image.width}
                      height={milestone.image.height}
                      sizes="(max-width: 768px) 95vw, 600px"
                      className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                    />
                  </div>
                  <figcaption className="mt-3 flex flex-col gap-1 border-b border-border-dark pb-3 text-xs text-heritage-ivory/75">
                    <span>{milestone.image.caption}</span>
                    <a
                      href={milestone.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                    >
                      <span>
                        {milestone.image.attribution} · {milestone.image.license}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </figcaption>
                </figure>
              )}

              {milestone.archivalExcerpt && (
                <blockquote className="mt-7 border-l-2 border-heritage-gold bg-midnight-emerald/70 p-5">
                  <p className="font-display text-xl leading-relaxed italic text-flag-white">
                    &ldquo;{milestone.archivalExcerpt.text}&rdquo;
                  </p>
                  <footer className="mt-3 text-[10px] tracking-[0.18em] text-heritage-gold uppercase">
                    {milestone.archivalExcerpt.attribution} ·{" "}
                    {milestone.archivalExcerpt.source}
                  </footer>
                </blockquote>
              )}

              <div className="mt-7 space-y-4 text-sm leading-[1.8] text-heritage-ivory/86 sm:text-base">
                {milestone.description.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 border-y border-border-dark py-6 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                    Jinnah&apos;s Historical Role
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-heritage-ivory/82 sm:text-sm">
                    {milestone.jinnahRole}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                    Why It Mattered
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-heritage-ivory/82 sm:text-sm">
                    {milestone.significance}
                  </p>
                </div>
              </div>

              {/* Historical Sources */}
              <div className="mt-6">
                <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                  <BookMarked className="h-3.5 w-3.5" />
                  <span>Verified Sources</span>
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-heritage-ivory/75">
                  {milestone.sources.map((src) => (
                    <li key={src.title}>
                      <span className="font-medium text-flag-white">
                        {src.title}
                      </span>{" "}
                      — {src.authorOrInstitution}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Milestones */}
              {relatedMilestones.length > 0 && (
                <div className="mt-8 border-t border-border-dark pt-6">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-muted-gold uppercase">
                    Connected Milestones
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {relatedMilestones.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectMilestone(rel.id)}
                        className="group flex items-center justify-between border border-border-dark bg-midnight-emerald/55 px-4 py-3 text-left transition-colors hover:border-heritage-gold"
                      >
                        <span>
                          <span className="mr-3 text-[11px] font-semibold tracking-[0.16em] text-heritage-gold uppercase tabular-nums">
                            {rel.year}
                          </span>
                          <span className="font-display text-lg text-flag-white group-hover:text-heritage-gold">
                            {rel.title}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-grey group-hover:text-heritage-gold" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Chronological Step Footer */}
            <div className="flex items-center justify-between border-t border-border-dark bg-midnight-emerald px-6 py-4 sm:px-8">
              <button
                type="button"
                disabled={!prevMilestone}
                onClick={() => prevMilestone && onSelectMilestone(prevMilestone.id)}
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors hover:text-heritage-gold disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{prevMilestone ? prevMilestone.year : "Start"}</span>
              </button>

              <span className="text-[10px] tracking-[0.18em] text-muted-grey uppercase tabular-nums">
                {currentIdx >= 0
                  ? `${currentIdx + 1} / ${filteredMilestones.length}`
                  : "Archive"}
              </span>

              <button
                type="button"
                disabled={!nextMilestone}
                onClick={() => nextMilestone && onSelectMilestone(nextMilestone.id)}
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors hover:text-heritage-gold disabled:pointer-events-none disabled:opacity-35"
              >
                <span>{nextMilestone ? nextMilestone.year : "End"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
