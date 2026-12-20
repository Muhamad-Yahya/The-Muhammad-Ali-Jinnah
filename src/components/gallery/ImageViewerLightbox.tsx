"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Users,
  X,
} from "lucide-react";
import type {
  ExhibitionPersonality,
  ExhibitionPhotograph,
} from "@/types/heritage";

interface ImageViewerLightboxProps {
  photographs: readonly ExhibitionPhotograph[];
  selectedIndex: number | null;
  personalities: readonly ExhibitionPersonality[];
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
  onSelectPerson: (personId: string) => void;
}

export function ImageViewerLightbox({
  photographs,
  selectedIndex,
  personalities,
  onClose,
  onChangeIndex,
  onSelectPerson,
}: ImageViewerLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const activePhoto =
    selectedIndex !== null ? photographs[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onChangeIndex((selectedIndex + 1) % photographs.length);
      } else if (event.key === "ArrowLeft") {
        onChangeIndex(
          (selectedIndex - 1 + photographs.length) % photographs.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, photographs.length, onClose, onChangeIndex]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (selectedIndex === null || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      onChangeIndex((selectedIndex + 1) % photographs.length);
    } else {
      onChangeIndex(
        (selectedIndex - 1 + photographs.length) % photographs.length,
      );
    }
  };

  const matchedPeople = activePhoto
    ? activePhoto.peopleIds
        .map((id) => personalities.find((p) => p.id === id))
        .filter((p): p is ExhibitionPersonality => Boolean(p))
    : [];

  return (
    <AnimatePresence>
      {activePhoto && selectedIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Archival Photograph Viewer: ${activePhoto.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-emerald/96 p-3 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden border border-border-dark bg-deep-forest text-flag-white shadow-2xl"
          >
            {/* Top Viewer Bar */}
            <div className="flex items-center justify-between border-b border-border-dark bg-midnight-emerald px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.2em] uppercase">
                <span className="text-heritage-gold tabular-nums">
                  Plate {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(photographs.length).padStart(2, "0")}
                </span>
                <span className="hidden text-border-dark sm:inline" aria-hidden="true">
                  |
                </span>
                <span className="hidden text-heritage-ivory/80 sm:inline">
                  {activePhoto.category}
                </span>
                <span className="border border-heritage-gold/45 px-2 py-0.5 text-[9px] text-heritage-gold">
                  {activePhoto.verificationStatus}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    onChangeIndex(
                      (selectedIndex - 1 + photographs.length) %
                        photographs.length,
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    onChangeIndex((selectedIndex + 1) % photographs.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close photograph viewer"
                  onClick={onClose}
                  className="inline-flex h-9 w-9 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewer Stage */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex min-h-[290px] items-center justify-center bg-midnight-emerald p-4 sm:min-h-[420px] lg:col-span-8 lg:p-6"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.24 }}
                    className="flex w-full items-center justify-center"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width={activePhoto.width}
                      height={activePhoto.height}
                      sizes="(max-width: 1024px) 92vw, 62vw"
                      className="max-h-[68vh] w-auto object-contain grayscale contrast-[1.06]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Metadata & Attribution Rail */}
              <div className="flex flex-col justify-between border-t border-border-dark p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                      {activePhoto.date}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-medium leading-tight text-flag-white">
                      {activePhoto.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-gold">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{activePhoto.location}</span>
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-heritage-ivory/84">
                    {activePhoto.caption}
                  </p>

                  {/* Identified People */}
                  <div className="border-t border-border-dark pt-4">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                      <Users className="h-3.5 w-3.5" />
                      <span>Identified Figures</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-heritage-ivory/75">
                      {activePhoto.peopleLabel}
                    </p>

                    {matchedPeople.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {matchedPeople.map((person) => (
                          <button
                            key={person.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectPerson(person.id);
                            }}
                            className="border border-heritage-gold/45 bg-midnight-emerald/70 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                          >
                            {person.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Archival Credit Block */}
                <div className="mt-7 border-t border-border-dark pt-4 text-xs text-heritage-ivory/75">
                  <p>
                    <span className="text-muted-grey">Archive:</span>{" "}
                    {activePhoto.archiveName}
                  </p>
                  <p className="mt-1">
                    <span className="text-muted-grey">Photographer:</span>{" "}
                    {activePhoto.photographer}
                  </p>
                  <p className="mt-1">
                    <span className="text-muted-grey">License:</span>{" "}
                    {activePhoto.license}
                  </p>
                  <a
                    href={activePhoto.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 border border-heritage-gold/65 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                  >
                    <span>Open Original Source</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
