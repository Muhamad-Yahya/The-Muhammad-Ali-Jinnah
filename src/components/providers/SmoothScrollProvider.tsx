"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number, offset?: number) => void;
  reducedMotion: boolean;
  setScrollLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  reducedMotion: false,
  setScrollLocked: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const pageNames: Record<string, string> = {
    "/": "Cinematic Opening",
    "/biography": "A Life Unfolding",
    "/timeline": "Travel Through Time",
    "/movement": "Making of a Nation",
    "/speeches": "Power of Words",
    "/gallery": "The Living Archive",
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();

    mediaQuery.addEventListener("change", updatePreference);

    if (mediaQuery.matches) {
      return () => {
        mediaQuery.removeEventListener("change", updatePreference);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!scrollLocked) return;

    lenisRef.current?.stop();

    return () => {
      lenisRef.current?.start();
    };
  }, [scrollLocked]);

  const scrollTo = useCallback(
    (target: string | number, offset = -72) => {
      if (typeof target === "number") {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(target, { duration: 1.1 });
        } else {
          window.scrollTo({ top: target, behavior: "auto" });
        }
        return;
      }

      const selector = target.startsWith("#") ? target : `#${target}`;
      const el = document.querySelector<HTMLElement>(selector);
      if (!el) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset, duration: 1.2 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
      }
    },
    [reducedMotion],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const hash = window.location.hash;
      if (hash) {
        scrollTo(hash, -76);
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [pathname, scrollTo]);

  return (
    <SmoothScrollContext.Provider
      value={{ scrollTo, reducedMotion, setScrollLocked }}
    >
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[55] origin-top bg-midnight-emerald"
            initial={reducedMotion ? { scaleY: 0 } : { scaleY: 1 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-x-0 bottom-8 flex items-end justify-between px-5 text-heritage-gold sm:px-8 lg:px-12">
              <span className="font-display text-2xl text-heritage-ivory sm:text-3xl">
                THE WORLD OF JINNAH
              </span>
              <span className="text-[10px] font-semibold tracking-[0.24em] uppercase">
                {pageNames[pathname] ?? "Historical Archive"}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
        {children}
      </MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
