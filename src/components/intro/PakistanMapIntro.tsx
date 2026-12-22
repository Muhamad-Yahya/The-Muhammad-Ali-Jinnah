"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

let hasPlayedPakistanMapIntro = false;

export function PakistanMapIntro() {
  const introRef = useRef<HTMLDivElement>(null);
  const pageLockRef = useRef<{
    homeContent: HTMLElement | null;
    previousOverflow: string;
    wasInert: boolean;
  } | null>(null);
  const [isVisible, setIsVisible] = useState(!hasPlayedPakistanMapIntro);
  const { setScrollLocked } = useSmoothScroll();

  useGSAP(
    () => {
      if (!isVisible || !introRef.current) return;

      hasPlayedPakistanMapIntro = true;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const mapFill = introRef.current.querySelector<SVGPathElement>(
        "[data-intro-map-fill]",
      );
      const mapOutline = introRef.current.querySelector<SVGPathElement>(
        "[data-intro-map-outline]",
      );
      const atmosphere = introRef.current.querySelector<HTMLElement>(
        "[data-intro-atmosphere]",
      );
      const emblem = introRef.current.querySelector<SVGGElement>(
        "[data-intro-emblem]",
      );
      const identity = introRef.current.querySelector<HTMLElement>(
        "[data-intro-identity]",
      );

      if (!mapFill || !mapOutline || !atmosphere || !emblem || !identity) {
        throw new Error("Pakistan map intro is missing a required animation element.");
      }

      const unlockPage = () => {
        const lock = pageLockRef.current;
        if (!lock) return;

        pageLockRef.current = null;
        document.body.style.overflow = lock.previousOverflow;
        if (lock.homeContent) lock.homeContent.inert = lock.wasInert;
        setScrollLocked(false);
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      const homeContent = document.getElementById("home-content");
      pageLockRef.current = {
        homeContent,
        previousOverflow: document.body.style.overflow,
        wasInert: homeContent?.inert ?? false,
      };
      document.body.style.overflow = "hidden";
      if (homeContent) homeContent.inert = true;
      setScrollLocked(true);

      const finishIntro = () => {
        unlockPage();
        setIsVisible(false);
      };

      if (reducedMotion) {
        gsap.set([mapFill, emblem, identity, atmosphere], { opacity: 1 });
        const timeout = window.setTimeout(finishIntro, 650);
        return () => {
          window.clearTimeout(timeout);
          unlockPage();
        };
      }

      const outlineLength = mapOutline.getTotalLength();
      gsap.set(mapFill, { opacity: 0 });
      gsap.set(mapOutline, {
        opacity: 0.9,
        strokeDasharray: outlineLength,
        strokeDashoffset: outlineLength,
      });
      gsap.set([emblem, identity], { opacity: 0, y: 12 });
      gsap.set(atmosphere, { opacity: 0 });

      const timeline = gsap.timeline({ onComplete: finishIntro });
      timeline
        .to(atmosphere, { opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
        .to(
          mapOutline,
          {
            strokeDashoffset: 0,
            duration: 1.45,
            ease: "power2.inOut",
          },
          0.3,
        )
        .to(
          mapFill,
          { opacity: 1, duration: 0.75, ease: "power1.out" },
          1.25,
        )
        .to(
          emblem,
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          1.8,
        )
        .to(
          identity,
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          2.05,
        )
        .to({}, { duration: 0.62 })
        .to(
          introRef.current,
          { opacity: 0, duration: 0.65, ease: "power2.inOut" },
        );

      return () => {
        timeline.kill();
        unlockPage();
      };
    },
    { scope: introRef, dependencies: [isVisible, setScrollLocked] },
  );

  if (!isVisible) return null;

  return (
    <div
      ref={introRef}
      role="status"
      aria-live="polite"
      aria-label="Introducing Pakistan and the legacy of Muhammad Ali Jinnah"
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-midnight-emerald"
    >
      <div
        data-intro-atmosphere
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 58% at 50% 43%, rgba(1, 65, 28, 0.52) 0%, rgba(11, 43, 26, 0.26) 48%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="archival-grain pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative z-10 flex w-full flex-col items-center px-6 py-12 text-center">
        {/* Natural Earth 1:110m Admin-0 Pakistan boundary; the source data is public domain. */}
        <svg
          viewBox="0 0 512 512"
          role="img"
          aria-label="Map silhouette of Pakistan"
          className="h-auto w-[min(74vw,22rem)] overflow-visible drop-shadow-[0_16px_28px_rgba(0,0,0,0.28)] sm:w-[min(60vw,25rem)]"
        >
          <defs>
            <linearGradient
              id="pakistan-map-fill"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
              gradientUnits="objectBoundingBox"
            >
              <stop offset="0%" stopColor="#01411C" />
              <stop offset="100%" stopColor="#0B2B1A" />
            </linearGradient>
          </defs>
          <path
            data-intro-map-fill
            d="M 482.0 98.5 L 456.3 124.5 L 426.6 129.2 L 386.1 121.6 L 373.1 135.0 L 382.5 162.1 L 391.8 183.1 L 413.3 198.4 L 390.6 216.3 L 391.0 238.4 L 365.1 269.5 L 348.4 301.0 L 320.5 333.5 L 289.6 331.1 L 260.2 363.6 L 277.7 377.5 L 280.7 401.4 L 295.7 417.1 L 301.0 443.7 L 242.3 443.6 L 224.6 464.3 L 205.0 456.5 L 197.1 434.2 L 176.5 410.6 L 127.4 416.4 L 84.1 417.0 L 46.6 421.3 L 56.6 385.3 L 95.1 369.3 L 92.9 355.0 L 80.1 350.0 L 79.4 322.7 L 53.9 309.1 L 43.2 290.4 L 30.0 274.1 L 74.6 289.9 L 101.3 285.3 L 117.2 289.2 L 122.6 282.4 L 141.2 285.1 L 175.8 272.3 L 176.7 245.9 L 191.6 228.3 L 211.4 228.4 L 214.3 219.7 L 234.7 215.7 L 244.6 218.6 L 255.0 209.9 L 253.5 191.2 L 264.8 172.5 L 281.8 164.7 L 271.3 144.2 L 296.7 145.2 L 304.0 134.0 L 302.9 122.1 L 316.1 109.1 L 313.1 93.6 L 306.8 80.5 L 322.4 67.0 L 351.0 60.5 L 381.5 56.9 L 395.1 51.2 L 410.6 47.7 L 430.3 62.1 L 438.2 86.0 L 482.0 98.5 Z"
            fill="url(#pakistan-map-fill)"
            opacity="0"
          />
          <path
            data-intro-map-outline
            d="M 482.0 98.5 L 456.3 124.5 L 426.6 129.2 L 386.1 121.6 L 373.1 135.0 L 382.5 162.1 L 391.8 183.1 L 413.3 198.4 L 390.6 216.3 L 391.0 238.4 L 365.1 269.5 L 348.4 301.0 L 320.5 333.5 L 289.6 331.1 L 260.2 363.6 L 277.7 377.5 L 280.7 401.4 L 295.7 417.1 L 301.0 443.7 L 242.3 443.6 L 224.6 464.3 L 205.0 456.5 L 197.1 434.2 L 176.5 410.6 L 127.4 416.4 L 84.1 417.0 L 46.6 421.3 L 56.6 385.3 L 95.1 369.3 L 92.9 355.0 L 80.1 350.0 L 79.4 322.7 L 53.9 309.1 L 43.2 290.4 L 30.0 274.1 L 74.6 289.9 L 101.3 285.3 L 117.2 289.2 L 122.6 282.4 L 141.2 285.1 L 175.8 272.3 L 176.7 245.9 L 191.6 228.3 L 211.4 228.4 L 214.3 219.7 L 234.7 215.7 L 244.6 218.6 L 255.0 209.9 L 253.5 191.2 L 264.8 172.5 L 281.8 164.7 L 271.3 144.2 L 296.7 145.2 L 304.0 134.0 L 302.9 122.1 L 316.1 109.1 L 313.1 93.6 L 306.8 80.5 L 322.4 67.0 L 351.0 60.5 L 381.5 56.9 L 395.1 51.2 L 410.6 47.7 L 430.3 62.1 L 438.2 86.0 L 482.0 98.5 Z"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <g data-intro-emblem opacity="0">
            <path
              d="M250 240a24 24 0 1 0 19 39 19.7 19.7 0 1 1-19-39Z"
              fill="#F5F1E8"
              opacity="0.9"
            />
            <path
              d="m285 244 4.2 9.2 9.9 1.1-7.5 6.4 2.3 9.7-8.9-5.1-8.8 5.1 2.3-9.7-7.5-6.4 9.9-1.1 4.1-9.2Z"
              fill="#D4AF37"
            />
          </g>
        </svg>

        <div data-intro-identity className="mt-5 opacity-0 sm:mt-7">
          <p className="font-display text-2xl font-medium tracking-[0.08em] text-heritage-ivory sm:text-3xl">
            THE WORLD OF JINNAH
          </p>
          <p className="mt-2 text-[9px] font-medium tracking-[0.24em] text-heritage-gold uppercase sm:text-[10px]">
            Discover the Man. Explore the Legacy.
          </p>
        </div>
      </div>
    </div>
  );
}
