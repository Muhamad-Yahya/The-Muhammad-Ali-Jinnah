"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HOME_SECTIONS = [
  { id: "hero", title: "ONE NATION. ONE DREAM. ONE LEADER.", light: false },
  {
    id: "biography",
    title: "THE STORY OF A MAN. THE BIRTH OF A NATION.",
    light: true,
  },
  { id: "timeline", title: "DEFINING CHAPTERS", light: false },
  {
    id: "verified-milestones",
    title: "DATES CARVED INTO HISTORY",
    light: true,
  },
  { id: "speeches", title: "WORDS THAT BUILT A NATION", light: false },
  { id: "gallery", title: "AUTHENTIC ARCHIVAL PLATES", light: false },
  { id: "legacy", title: "A LEGACY THAT SHAPED A NATION.", light: false },
] as const;

export function HomeSectionIndicator() {
  const overlayRef = useRef<HTMLElement>(null);
  const indexRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const indexLabel = indexRef.current;
      const titleLabel = titleRef.current;
      if (!overlay || !indexLabel || !titleLabel) return;

      let activeSectionId: string | null = null;
      let announcement: gsap.core.Timeline | null = null;

      const getCurrentSectionIndex = () => {
        const midpoint = window.innerHeight * 0.46;
        let currentIndex = 0;

        HOME_SECTIONS.forEach((section, index) => {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= midpoint) {
            currentIndex = index;
          }
        });

        return currentIndex;
      };

      const announceSection = (sectionIndex: number) => {
        const section = HOME_SECTIONS[sectionIndex];
        if (!section || section.id === activeSectionId) return;
        activeSectionId = section.id;

        indexLabel.textContent = `${String(sectionIndex + 1).padStart(2, "0")} / ${String(HOME_SECTIONS.length).padStart(2, "0")}`;
        titleLabel.textContent = section.title;
        titleLabel.classList.toggle("text-pakistan-green", section.light);
        titleLabel.classList.toggle("text-heritage-gold", !section.light);
        indexLabel.classList.toggle("text-pakistan-green", section.light);
        indexLabel.classList.toggle("text-heritage-gold", !section.light);

        announcement?.kill();
        gsap.killTweensOf(overlay);

        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        const movementDuration = reducedMotion ? 0 : 0.42;
        const exitDuration = reducedMotion ? 0 : 0.38;

        announcement = gsap
          .timeline()
          .fromTo(
            overlay,
            { autoAlpha: 0, y: reducedMotion ? 0 : -14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: movementDuration,
              ease: "power3.out",
            },
          )
          .to(overlay, {
            autoAlpha: 0,
            y: reducedMotion ? 0 : -12,
            duration: exitDuration,
            delay: reducedMotion ? 2 : 1.2,
            ease: "power2.in",
          });
      };

      HOME_SECTIONS.forEach((section) => {
        const element = document.getElementById(section.id);
        if (!element) return;

        ScrollTrigger.create({
          trigger: element,
          start: "top 46%",
          end: "bottom 46%",
          onEnter: () => announceSection(getCurrentSectionIndex()),
          onEnterBack: () => announceSection(getCurrentSectionIndex()),
        });
      });

      announceSection(getCurrentSectionIndex());

      return () => announcement?.kill();
    },
    { scope: overlayRef },
  );

  return (
    <aside
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none invisible fixed inset-x-4 top-[max(4.5rem,11vh)] z-30 mx-auto w-fit max-w-[min(56rem,calc(100vw-2rem))] text-center opacity-0"
    >
      <span
        ref={indexRef}
        aria-hidden="true"
        className="mb-1 block font-sans text-[9px] font-semibold tracking-[0.3em] text-heritage-gold sm:text-[10px]"
      />
      <h2
        ref={titleRef}
        className="font-display text-[clamp(1.35rem,3.8vw,2.7rem)] font-medium leading-[1.05] tracking-[0.035em] text-heritage-gold [text-shadow:0_1px_14px_rgba(7,27,18,0.5)]"
      />
    </aside>
  );
}
