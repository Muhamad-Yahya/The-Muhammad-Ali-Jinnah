"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

const MOVEMENT_CHAPTERS = [
  { label: "Background", targetId: "historical-background" },
  { label: "Muslim League", targetId: "muslim-league" },
  { label: "Lucknow & Nehru", targetId: "lucknow-pact" },
  { label: "Fourteen Points", targetId: "fourteen-points" },
  { label: "Allahabad", targetId: "allahabad-address" },
  { label: "Lahore Resolution", targetId: "lahore-resolution" },
  { label: "Negotiations", targetId: "negotiations" },
  { label: "Independence", targetId: "partition-independence" },
] as const;

export function MovementProgress() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const elements = MOVEMENT_CHAPTERS.map((chapter) =>
      document.getElementById(chapter.targetId),
    ).filter((element): element is HTMLElement => Boolean(element));

    const updateActiveChapter = () => {
      const triggerLine = window.innerHeight * 0.48;
      let nextIndex = 0;
      elements.forEach((element, index) => {
        if (element.getBoundingClientRect().top <= triggerLine) {
          nextIndex = index;
        }
      });
      setActiveIndex(nextIndex);

      const first = elements[0]?.getBoundingClientRect();
      const last = elements[elements.length - 1]?.getBoundingClientRect();
      setVisible(Boolean(first && last && first.top < triggerLine && last.bottom > triggerLine));
    };

    updateActiveChapter();
    window.addEventListener("scroll", updateActiveChapter, { passive: true });
    window.addEventListener("resize", updateActiveChapter);
    return () => {
      window.removeEventListener("scroll", updateActiveChapter);
      window.removeEventListener("resize", updateActiveChapter);
    };
  }, []);

  return (
    <nav
      aria-label="Pakistan Movement chapter progress"
      className={cn(
        "fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 border-l border-heritage-gold/25 bg-midnight-emerald/70 px-3 py-4 backdrop-blur-md transition-opacity duration-300 lg:block",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <p className="mb-3 text-[8px] font-semibold tracking-[0.22em] text-heritage-gold uppercase [writing-mode:vertical-rl]">
        Documentary Progress
      </p>
      <ol className="space-y-2">
        {MOVEMENT_CHAPTERS.map((chapter, index) => (
          <li key={chapter.targetId}>
            <button
              type="button"
              onClick={() => scrollTo(`#${chapter.targetId}`, -72)}
              aria-label={`Jump to ${chapter.label}`}
              title={chapter.label}
              className={cn(
                "group flex h-4 w-4 items-center justify-center border transition-colors",
                activeIndex === index
                  ? "border-heritage-gold bg-heritage-gold"
                  : "border-border-dark bg-midnight-emerald hover:border-heritage-gold",
              )}
            >
              <span className="sr-only">{chapter.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
