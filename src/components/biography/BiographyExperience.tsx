"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BIOGRAPHY_CHAPTERS } from "@/content/jinnah-biography";
import { BiographyChapterNavigation } from "@/components/biography/BiographyChapterNavigation";
import { BiographyChapter } from "@/components/biography/BiographyChapter";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BiographyExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    BIOGRAPHY_CHAPTERS[0].id,
  );
  const [progress, setProgress] = useState<number>(0);
  const [railVisible, setRailVisible] = useState<boolean>(false);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        start: "top 35%",
        end: "bottom 65%",
        onEnter: () => setRailVisible(true),
        onLeave: () => setRailVisible(false),
        onEnterBack: () => setRailVisible(true),
        onLeaveBack: () => setRailVisible(false),
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      BIOGRAPHY_CHAPTERS.forEach((chapter) => {
        const el = document.getElementById(chapter.id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveChapterId(chapter.id),
          onEnterBack: () => setActiveChapterId(chapter.id),
        });
      });
    },
    { scope: containerRef },
  );

  // Sync deep-link hashes like /biography#chapter-04 on initial mount
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      scrollTo(hash, -84);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [scrollTo]);

  const handleSelectChapter = useCallback(
    (chapterId: string) => {
      scrollTo(`#${chapterId}`, -84);
    },
    [scrollTo],
  );

  return (
    <div ref={containerRef} className="relative">
      <BiographyChapterNavigation
        chapters={BIOGRAPHY_CHAPTERS}
        activeChapterId={activeChapterId}
        progress={progress}
        railVisible={railVisible}
        onSelectChapter={handleSelectChapter}
      />

      <div>
        {BIOGRAPHY_CHAPTERS.map((chapter, index) => (
          <BiographyChapter
            key={chapter.id}
            chapter={chapter}
            nextChapter={BIOGRAPHY_CHAPTERS[index + 1]}
            onNavigateChapter={handleSelectChapter}
          />
        ))}
      </div>
    </div>
  );
}
