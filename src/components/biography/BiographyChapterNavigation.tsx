"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, ChevronDown } from "lucide-react";
import type { BiographyChapterData } from "@/types/heritage";
import { cn } from "@/lib/utils";

interface BiographyChapterNavigationProps {
  chapters: readonly BiographyChapterData[];
  activeChapterId: string;
  progress: number;
  railVisible: boolean;
  onSelectChapter: (chapterId: string) => void;
}

export function BiographyProgress({
  progress,
  activeChapterNumber,
  totalChapters,
}: {
  progress: number;
  activeChapterNumber: string;
  totalChapters: number;
}) {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));

  return (
    <div className="border-b border-border-dark pb-4">
      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
        <span>
          Chapter {activeChapterNumber} / 0{totalChapters}
        </span>
        <span className="tabular-nums text-heritage-ivory/75">{pct}%</span>
      </div>
      <div
        aria-hidden="true"
        className="mt-2.5 h-px w-full overflow-hidden bg-border-dark"
      >
        <div
          className="h-full origin-left bg-heritage-gold transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
        />
      </div>
    </div>
  );
}

export function BiographyChapterNavigation({
  chapters,
  activeChapterId,
  progress,
  railVisible,
  onSelectChapter,
}: BiographyChapterNavigationProps) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeChapter =
    chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  return (
    <>
      {/* Compact Mobile & Tablet Chapter Index Bar (below fixed Navbar) */}
      <div className="sticky top-18 z-30 border-b border-border-dark bg-midnight-emerald/95 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            aria-expanded={mobileDrawerOpen}
            aria-controls="mobile-chapter-drawer"
            className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-heritage-gold" />
              <span className="text-[11px] font-semibold tracking-[0.18em] text-heritage-gold uppercase">
                Ch. {activeChapter.number}
              </span>
              <span className="truncate font-display text-base font-medium text-flag-white sm:text-lg">
                {activeChapter.shortTitle}
              </span>
            </span>

            <span className="inline-flex shrink-0 items-center gap-2 text-[10px] tracking-[0.16em] text-muted-gold uppercase">
              <span className="tabular-nums">
                {Math.round(progress * 100)}%
              </span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  mobileDrawerOpen && "rotate-180",
                )}
              />
            </span>
          </button>
        </div>

        {/* Thin golden progress hairline */}
        <div aria-hidden="true" className="h-[2px] w-full bg-border-dark">
          <div
            className="h-full origin-left bg-heritage-gold transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0.03, progress)})` }}
          />
        </div>

        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.nav
              id="mobile-chapter-drawer"
              aria-label="Biography Chapters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border-dark bg-deep-forest"
            >
              <ul className="max-h-[60vh] divide-y divide-border-dark/70 overflow-y-auto px-5 py-2 sm:px-8">
                {chapters.map((chapter) => {
                  const isActive = chapter.id === activeChapterId;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileDrawerOpen(false);
                          onSelectChapter(chapter.id);
                        }}
                        aria-current={isActive ? "step" : undefined}
                        className={cn(
                          "flex w-full items-baseline justify-between gap-3 py-3 text-left transition-colors",
                          isActive
                            ? "text-heritage-gold"
                            : "text-heritage-ivory/80 hover:text-flag-white",
                        )}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                            {chapter.number}
                          </span>
                          <span className="font-display text-lg font-medium">
                            {chapter.title}
                          </span>
                        </span>
                        <span className="shrink-0 text-[10px] tracking-[0.14em] text-muted-grey uppercase">
                          {chapter.period}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Compact Sticky Chapter Bar for Laptop (lg without xl side rail) */}
      <div className="sticky top-18 z-30 hidden border-b border-border-dark bg-midnight-emerald/92 backdrop-blur-md lg:block xl:hidden">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-8 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(chapter.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "shrink-0 border px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors",
                    isActive
                      ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                      : "border-border-dark text-heritage-ivory/75 hover:border-muted-gold hover:text-flag-white",
                  )}
                >
                  {chapter.number} · {chapter.shortTitle}
                </button>
              );
            })}
          </div>
          <span className="shrink-0 text-[10px] font-semibold tracking-[0.18em] text-heritage-gold uppercase tabular-nums">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Desktop Fixed Historical Progress Rail (visible only within chapters) */}
      <aside
        aria-label="Biography Chapters Navigation"
        style={{
          left: "max(1.5rem, calc((100vw - 1440px) / 2 + 2rem))",
        }}
        className={cn(
          "fixed top-28 z-30 hidden w-[236px] border border-border-dark bg-midnight-emerald/92 p-5 backdrop-blur-md transition-opacity duration-300 xl:block",
          railVisible
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      >
        <BiographyProgress
          progress={progress}
          activeChapterNumber={activeChapter.number}
          totalChapters={chapters.length}
        />

        <nav aria-label="Chapter Index" className="relative mt-4">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-px bg-border-dark"
          >
            <div
              className="h-full w-full origin-top bg-heritage-gold transition-transform duration-150 ease-out"
              style={{ transform: `scaleY(${Math.max(0.05, progress)})` }}
            />
          </div>

          <ul className="space-y-1">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "group relative flex w-full items-start gap-3 py-1.5 pl-4 text-left transition-colors duration-200",
                      isActive
                        ? "text-flag-white"
                        : "text-heritage-ivory/60 hover:text-heritage-ivory",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-3 left-[2px] h-[7px] w-[7px] rotate-45 border transition-colors",
                        isActive
                          ? "border-heritage-gold bg-heritage-gold"
                          : "border-border-dark bg-midnight-emerald group-hover:border-muted-gold",
                      )}
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-[10px] font-semibold tracking-[0.18em] uppercase",
                          isActive ? "text-heritage-gold" : "text-muted-grey",
                        )}
                      >
                        {chapter.number} · {chapter.period}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-[15px] leading-snug">
                        {chapter.shortTitle}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
