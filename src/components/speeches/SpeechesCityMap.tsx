"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import {
  ARCHIVED_SPEECHES,
  FEATURED_AUG_11_SPEECH,
  PAKISTAN_SPEECH_MAP_ADDITIONS,
} from "@/content/jinnah-speeches";
import type {
  PakistanSpeechMapEntry,
  SpeechEntry,
} from "@/types/heritage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SPEECH_RESULTS_SCROLL_OFFSET = 112;
const SPEECH_RESULTS_SCROLL_FALLBACK_MS = 1400;

const PAKISTAN_SILHOUETTE_PATH =
  "M 482.0 98.5 L 456.3 124.5 L 426.6 129.2 L 386.1 121.6 L 373.1 135.0 L 382.5 162.1 L 391.8 183.1 L 413.3 198.4 L 390.6 216.3 L 391.0 238.4 L 365.1 269.5 L 348.4 301.0 L 320.5 333.5 L 289.6 331.1 L 260.2 363.6 L 277.7 377.5 L 280.7 401.4 L 295.7 417.1 L 301.0 443.7 L 242.3 443.6 L 224.6 464.3 L 205.0 456.5 L 197.1 434.2 L 176.5 410.6 L 127.4 416.4 L 84.1 417.0 L 46.6 421.3 L 56.6 385.3 L 95.1 369.3 L 92.9 355.0 L 80.1 350.0 L 79.4 322.7 L 53.9 309.1 L 43.2 290.4 L 30.0 274.1 L 74.6 289.9 L 101.3 285.3 L 117.2 289.2 L 122.6 282.4 L 141.2 285.1 L 175.8 272.3 L 176.7 245.9 L 191.6 228.3 L 211.4 228.4 L 214.3 219.7 L 234.7 215.7 L 244.6 218.6 L 255.0 209.9 L 253.5 191.2 L 264.8 172.5 L 281.8 164.7 L 271.3 144.2 L 296.7 145.2 L 304.0 134.0 L 302.9 122.1 L 316.1 109.1 L 313.1 93.6 L 306.8 80.5 L 322.4 67.0 L 351.0 60.5 L 381.5 56.9 L 395.1 51.2 L 410.6 47.7 L 430.3 62.1 L 438.2 86.0 L 482.0 98.5 Z";

const GEOGRAPHIC_BOUNDS = {
  west: 60.87,
  east: 77.83,
  north: 37.1,
  south: 23.69,
} as const;

const DRAWING_BOUNDS = {
  left: 30,
  right: 482,
  top: 47,
  bottom: 464,
} as const;

const GOVERNMENT_SPEECH_IDS = new Set<string>([
  "constituent-assembly-11-aug-1947",
  "constituent-assembly-14-aug-1947",
  "inaugural-broadcast-15-aug-1947",
  "educational-conference-1947",
  "broadcast-usa-feb-1948",
  "malir-regiments-1948",
  "state-bank-opening-1948",
  "lahore-presidential-1940",
  "lahore-university-stadium-1947",
]);

function toPakistanSpeechMapEntry(
  speech: SpeechEntry,
): PakistanSpeechMapEntry {
  return {
    id: speech.id,
    title: speech.title,
    date: speech.date,
    location: speech.location,
    category: /address|reply/i.test(speech.title) ? "Address" : "Speech",
    historicalContext: speech.historicalContext,
    summary: speech.summary,
    excerpt: speech.excerpt,
    transcriptParagraphs: speech.transcriptParagraphs,
    transcriptAvailableNote: speech.transcriptAvailableNote,
    audioStatus: speech.audioStatus,
    sourceTitle: speech.sourceTitle,
    sourceInstitution: speech.sourceInstitution,
    sourceUrl: speech.sourceUrl,
    image: speech.image,
  };
}

const PAKISTAN_SPEECH_MAP_ENTRIES = [
  ...[FEATURED_AUG_11_SPEECH, ...ARCHIVED_SPEECHES]
    .filter((speech) => GOVERNMENT_SPEECH_IDS.has(speech.id))
    .map(toPakistanSpeechMapEntry),
  ...PAKISTAN_SPEECH_MAP_ADDITIONS,
];

const SPEECH_MAP_ENTRIES_BY_ID = new Map(
  PAKISTAN_SPEECH_MAP_ENTRIES.map((entry) => [entry.id, entry]),
);

function getSpeechMapEntry(id: string): PakistanSpeechMapEntry {
  const entry = SPEECH_MAP_ENTRIES_BY_ID.get(id);
  if (!entry) {
    throw new Error(`Missing speech map entry: ${id}`);
  }
  return entry;
}

const PAKISTAN_CITY_CONFIGS = [
  {
    id: "karachi",
    name: "Karachi",
    latitude: 24.8607,
    longitude: 67.0011,
    labelSide: "right",
    entryIds: [
      "constituent-assembly-11-aug-1947",
      "constituent-assembly-14-aug-1947",
      "inaugural-broadcast-15-aug-1947",
      "educational-conference-1947",
      "broadcast-usa-feb-1948",
      "malir-regiments-1948",
      "state-bank-opening-1948",
    ],
  },
  {
    id: "lahore",
    name: "Lahore",
    latitude: 31.5204,
    longitude: 74.3587,
    labelSide: "left",
    entryIds: [
      "lahore-presidential-1940",
      "lahore-university-stadium-1947",
    ],
  },
  {
    id: "peshawar",
    name: "Peshawar",
    latitude: 34.0151,
    longitude: 71.5249,
    labelSide: "right",
    entryIds: [
      "peshawar-civil-servants-1948",
      "peshawar-islamia-college-1948",
      "peshawar-edwards-college-1948",
    ],
  },
  {
    id: "sibi",
    name: "Sibi",
    latitude: 29.543,
    longitude: 67.8773,
    labelSide: "right",
    entryIds: ["sibi-shahi-darbar-1948"],
  },
  {
    id: "quetta",
    name: "Quetta",
    latitude: 30.1798,
    longitude: 66.975,
    labelSide: "left",
    entryIds: [
      "quetta-staff-college-1948",
      "quetta-municipality-civic-address-1948",
    ],
  },
] as const;

type PakistanSpeechCityId = (typeof PAKISTAN_CITY_CONFIGS)[number]["id"];

const PAKISTAN_SPEECH_CITIES = PAKISTAN_CITY_CONFIGS.map((city) => {
  const x =
    DRAWING_BOUNDS.left +
    ((city.longitude - GEOGRAPHIC_BOUNDS.west) /
      (GEOGRAPHIC_BOUNDS.east - GEOGRAPHIC_BOUNDS.west)) *
      (DRAWING_BOUNDS.right - DRAWING_BOUNDS.left);
  const y =
    DRAWING_BOUNDS.top +
    ((GEOGRAPHIC_BOUNDS.north - city.latitude) /
      (GEOGRAPHIC_BOUNDS.north - GEOGRAPHIC_BOUNDS.south)) *
      (DRAWING_BOUNDS.bottom - DRAWING_BOUNDS.top);

  return {
    ...city,
    x,
    y,
    speeches: city.entryIds.map(getSpeechMapEntry),
  };
});

function SpeechRecord({
  speech,
  isLead,
}: {
  speech: PakistanSpeechMapEntry;
  isLead: boolean;
}) {
  const sources = [
    {
      title: speech.sourceTitle,
      institution: speech.sourceInstitution,
      url: speech.sourceUrl,
    },
    ...(speech.additionalSources ?? []),
  ];

  return (
    <article
      className={cn(
        "grid gap-6 border-b border-border-dark md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.38fr)] md:gap-10",
        isLead
          ? "border-t py-10 sm:py-12"
          : "border-l border-l-heritage-gold/30 py-7 pl-5 sm:py-8 sm:pl-7",
      )}
    >
        <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
          <span>{speech.category}</span>
          <span aria-hidden="true" className="text-border-dark">
            /
          </span>
          <span>{speech.date}</span>
        </div>

        <h4
          className={cn(
            "mt-3 font-display leading-tight text-flag-white",
            isLead
              ? "text-3xl sm:text-4xl"
              : "text-2xl sm:text-3xl",
          )}
        >
          {speech.title}
        </h4>
        <p className="mt-2 text-xs font-medium tracking-[0.12em] text-muted-gold uppercase">
          {speech.location}
        </p>

        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-heritage-ivory/85">
          {speech.summary}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-heritage-ivory/70">
          {speech.historicalContext}
        </p>

        {speech.excerpt ? (
          <blockquote className="mt-5 border-l border-heritage-gold/65 pl-4 font-display text-lg leading-relaxed text-heritage-ivory sm:text-xl">
            “{speech.excerpt}”
          </blockquote>
        ) : (
          <p className="mt-5 border-l border-border-dark pl-4 text-xs leading-relaxed text-muted-grey">
            No verbatim excerpt is reproduced for this address; consult the
            linked publication for its record.
          </p>
        )}

        {speech.transcriptParagraphs &&
          speech.transcriptParagraphs.length > 0 && (
            <details className="mt-5 max-w-3xl border-t border-border-dark pt-4">
              <summary className="w-fit cursor-pointer text-[10px] font-semibold tracking-[0.17em] text-heritage-gold uppercase marker:text-heritage-gold hover:text-heritage-ivory">
                Read speech text
              </summary>
              <div className="mt-4 space-y-3 font-display text-base leading-relaxed text-heritage-ivory/90">
                {speech.transcriptParagraphs.map((paragraph, index) => (
                  <p key={`${speech.id}-transcript-${index}`}>{paragraph}</p>
                ))}
              </div>
              {speech.transcriptAvailableNote && (
                <p className="mt-4 text-xs leading-relaxed text-muted-grey">
                  {speech.transcriptAvailableNote}
                </p>
              )}
            </details>
          )}

        <div className="mt-5 flex flex-col gap-3 border-t border-border-dark pt-4 text-xs text-heritage-ivory/70 sm:flex-row sm:items-start sm:justify-between">
          {speech.audioStatus && (
            <p className="max-w-xl leading-relaxed">{speech.audioStatus}</p>
          )}
          <div className="flex shrink-0 flex-col gap-3 sm:text-right">
            {sources.map((source) => (
              <div key={source.url} className="flex flex-col gap-1">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 font-semibold tracking-[0.08em] text-heritage-gold hover:text-heritage-ivory sm:ml-auto"
                >
                  <span>{source.title}</span>
                  <ExternalLink aria-hidden="true" className="h-3 w-3" />
                </a>
                <span className="text-[10px] text-muted-grey">
                  {source.institution}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {speech.image && (
        <figure className="self-start">
          <div className="relative aspect-[4/3] overflow-hidden border border-border-dark bg-deep-forest">
            <Image
              src={speech.image.src}
              alt={speech.image.alt}
              width={speech.image.width}
              height={speech.image.height}
              sizes="(max-width: 768px) 100vw, 32vw"
              className="h-full w-full object-cover grayscale contrast-[1.08]"
            />
          </div>
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-muted-grey">
            <span>{speech.image.title}</span>
            <a
              href={speech.image.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-heritage-gold hover:text-heritage-ivory"
            >
              {speech.image.attribution}
              <ExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
          </figcaption>
        </figure>
      )}
    </article>
  );
}

export function SpeechesCityMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapFrameRef = useRef<HTMLDivElement>(null);
  const mapShapeRef = useRef<SVGPathElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [selectedCityId, setSelectedCityId] =
    useState<PakistanSpeechCityId | null>(null);
  const [citySelectionCount, setCitySelectionCount] = useState(0);
  const cityScrollPendingRef = useRef(false);
  const cityScrollTimeoutRef = useRef<number | null>(null);
  const { scrollTo, reducedMotion: scrollReducedMotion } = useSmoothScroll();
  const reduceMotion = useReducedMotion();
  const selectedCity = PAKISTAN_SPEECH_CITIES.find(
    (city) => city.id === selectedCityId,
  );

  const clearCityScrollPending = useCallback(() => {
    if (cityScrollTimeoutRef.current !== null) {
      window.clearTimeout(cityScrollTimeoutRef.current);
      cityScrollTimeoutRef.current = null;
    }
    cityScrollPendingRef.current = false;
  }, []);

  const handleCitySelection = useCallback((cityId: PakistanSpeechCityId) => {
    setSelectedCityId(cityId);
    setCitySelectionCount((count) => count + 1);
  }, []);

  useEffect(() => {
    if (!selectedCityId || citySelectionCount === 0) return;

    const results = resultsRef.current;
    if (!results) return;

    const resultsTop = results.getBoundingClientRect().top;
    const heading = results.querySelector("h3");
    const headingRect = heading?.getBoundingClientRect();
    const alreadyInView = headingRect
      ? headingRect.top >= SPEECH_RESULTS_SCROLL_OFFSET &&
        headingRect.bottom <= window.innerHeight
      : resultsTop >= SPEECH_RESULTS_SCROLL_OFFSET &&
        resultsTop <= window.innerHeight - 180;
    if (alreadyInView || cityScrollPendingRef.current) return;

    cityScrollPendingRef.current = true;
    scrollTo("#speeches-city-results", -SPEECH_RESULTS_SCROLL_OFFSET);

    cityScrollTimeoutRef.current = window.setTimeout(
      clearCityScrollPending,
      scrollReducedMotion ? 100 : SPEECH_RESULTS_SCROLL_FALLBACK_MS,
    );
  }, [
    citySelectionCount,
    clearCityScrollPending,
    scrollTo,
    scrollReducedMotion,
    selectedCityId,
  ]);

  useEffect(
    () => () => {
      clearCityScrollPending();
    },
    [clearCityScrollPending],
  );

  useGSAP(
    () => {
      const matchMedia = gsap.matchMedia();

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        const mapShape = mapShapeRef.current;
        const mapFrame = mapFrameRef.current;
        if (!mapShape || !mapFrame) return;

        const outlineLength = mapShape.getTotalLength();
        gsap.set(mapShape, {
          strokeDasharray: outlineLength,
          strokeDashoffset: outlineLength,
          fillOpacity: 0,
        });

        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: mapFrame,
            start: "top 78%",
            once: true,
          },
        });
        reveal
          .to(mapShape, {
            strokeDashoffset: 0,
            duration: 1.25,
            ease: "power2.inOut",
          })
          .to(
            mapShape,
            {
              fillOpacity: 1,
              duration: 0.7,
              ease: "power2.out",
              onComplete: () =>
                gsap.set(mapShape, {
                  clearProps:
                    "strokeDasharray,strokeDashoffset,fillOpacity",
                }),
            },
            "-=0.2",
          )
          .fromTo(
            "[data-speech-map-grid]",
            { opacity: 0 },
            { opacity: 0.55, duration: 0.55, ease: "power2.out" },
            "-=0.35",
          );

        gsap.from("[data-speech-map-marker]", {
          autoAlpha: 0,
          scale: 0.7,
          transformOrigin: "center center",
          duration: 0.5,
          stagger: 0.14,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
          scrollTrigger: {
            trigger: mapFrameRef.current,
            start: "top 76%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="speeches-map-heading"
      className="relative overflow-hidden bg-midnight-emerald py-20 text-flag-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="archival-grain pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="speeches-map-heading"
            className="font-display text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] text-flag-white"
          >
            THE PLACES WHERE HIS WORDS SHAPED A NATION.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-heritage-ivory/75 sm:text-base">
            Explore the documented addresses, speeches and historical records
            associated with five cities across present-day Pakistan.
          </p>
        </header>

        <p className="mx-auto mt-10 max-w-[820px] text-center text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase sm:mt-12 sm:text-xs">
          SELECT A CITY ON THE MAP OR IN THE INDEX BELOW
        </p>

        <div
          ref={mapFrameRef}
          className="relative mx-auto mt-3 aspect-square w-full max-w-[820px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5%] rounded-full opacity-70"
            style={{
              background:
                "radial-gradient(ellipse at 50% 48%, rgba(1,65,28,0.36) 0%, rgba(11,43,26,0.2) 48%, transparent 76%)",
            }}
          />

          <svg
            viewBox="0 0 512 512"
            role="img"
            aria-labelledby="speech-map-svg-title speech-map-svg-description"
            className="absolute inset-0 h-full w-full"
          >
            <title id="speech-map-svg-title">
              Map of Pakistan with five documented speech locations
            </title>
            <desc id="speech-map-svg-description">
              A geographic outline of Pakistan with selectable markers for
              Karachi, Lahore, Peshawar, Sibi and Quetta.
            </desc>
            <defs>
              <linearGradient
                id="speech-map-fill"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
                gradientUnits="objectBoundingBox"
              >
                <stop offset="0%" stopColor="#01411C" />
                <stop offset="100%" stopColor="#0B2B1A" />
              </linearGradient>
              <pattern
                id="speech-map-grid"
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="#F5F1E8"
                  strokeOpacity="0.16"
                  strokeWidth="0.65"
                />
              </pattern>
              <clipPath id="speech-map-clip">
                <path d={PAKISTAN_SILHOUETTE_PATH} />
              </clipPath>
            </defs>
            <path
              ref={mapShapeRef}
              data-speech-map-shape
              d={PAKISTAN_SILHOUETTE_PATH}
              fill="url(#speech-map-fill)"
              stroke="#D4AF37"
              strokeOpacity="0.82"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <rect
              x="0"
              y="0"
              width="512"
              height="512"
              fill="url(#speech-map-grid)"
              clipPath="url(#speech-map-clip)"
              data-speech-map-grid
              opacity="0.55"
            />
            <path
              d={PAKISTAN_SILHOUETTE_PATH}
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.3"
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
            {selectedCity && (
              <motion.path
                key={`route-${selectedCity.id}`}
                d={`M 256 255 L ${selectedCity.x} ${selectedCity.y}`}
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.68"
                strokeWidth="1.2"
                strokeDasharray="3 5"
                strokeLinecap="round"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.68 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
              />
            )}
          </svg>

          {PAKISTAN_SPEECH_CITIES.map((city) => {
            const isSelected = selectedCityId === city.id;
            const labelPosition =
              city.labelSide === "left"
                ? "right-[calc(100%+0.75rem)]"
                : "left-[calc(100%+0.75rem)]";

            return (
              <button
                key={city.id}
                type="button"
                aria-pressed={isSelected}
                aria-controls="speeches-city-results"
                aria-label={`${city.name}: ${city.speeches.length} documented entries`}
                onClick={() => handleCitySelection(city.id)}
                className={cn(
                  "group absolute z-10 flex min-h-6 min-w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-ivory sm:min-h-11 sm:min-w-11",
                  selectedCityId && !isSelected && "opacity-45",
                  "hover:opacity-100 focus-visible:opacity-100",
                )}
                style={{
                  left: `${(city.x / 512) * 100}%`,
                  top: `${(city.y / 512) * 100}%`,
                }}
              >
                <span
                  data-speech-map-marker
                  className={cn(
                    "relative flex h-4 w-4 items-center justify-center rounded-full border shadow-[0_0_0_5px_rgba(7,27,18,0.6)] transition-[transform,background-color,border-color] duration-200 group-hover:scale-125 group-focus-visible:scale-125",
                    isSelected
                      ? "scale-110 border-heritage-ivory bg-heritage-gold"
                      : "border-heritage-gold bg-midnight-emerald",
                  )}
                >
                  {isSelected && (
                    <motion.span
                      key={`ripple-${selectedCityId}`}
                      aria-hidden="true"
                      className="absolute inset-[-4px] rounded-full border border-heritage-gold/75 motion-reduce:hidden"
                      initial={
                        reduceMotion ? false : { scale: 0.9, opacity: 0.8 }
                      }
                      animate={
                        reduceMotion
                          ? { scale: 1, opacity: 0.5 }
                          : { scale: [0.9, 2.5], opacity: [0.8, 0] }
                      }
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 1.8,
                              repeat: Infinity,
                              ease: "easeOut",
                            }
                      }
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                      isSelected ? "bg-midnight-emerald" : "bg-heritage-gold",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-sans text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors sm:text-xs",
                    labelPosition,
                    isSelected
                      ? "text-heritage-gold"
                      : "text-heritage-ivory/85 group-hover:text-heritage-gold",
                  )}
                >
                  {city.name}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mx-auto -mt-2 max-w-2xl text-center text-[10px] leading-relaxed text-muted-grey sm:text-xs">
          Boundary:{" "}
          <a
            href="https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-heritage-gold underline decoration-heritage-gold/40 underline-offset-4 hover:text-heritage-ivory"
          >
            Natural Earth 1:110m Admin-0
          </a>
          . City markers use geographic coordinates; placement is illustrative.
        </p>

        <div
          role="group"
          aria-label="Select a city"
          className="mx-auto mt-7 flex max-w-[820px] flex-wrap justify-center gap-2.5 sm:gap-3"
        >
          {PAKISTAN_SPEECH_CITIES.map((city) => (
            <button
              key={`city-list-${city.id}`}
              type="button"
              aria-pressed={selectedCityId === city.id}
              aria-controls="speeches-city-results"
              aria-label={`${city.name}, ${city.speeches.length} documented entries`}
              onClick={() => handleCitySelection(city.id)}
              className={cn(
                "min-h-11 border px-4 py-2.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-[color,background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-gold sm:px-5",
                selectedCityId === city.id
                  ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                  : "border-border-dark text-heritage-ivory hover:border-heritage-gold hover:text-heritage-gold",
              )}
            >
              {city.name}
              <span className="ml-2 text-[9px] opacity-75">
                {city.speeches.length}
              </span>
            </button>
          ))}
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {selectedCity
            ? `Showing ${selectedCity.speeches.length} documented entries for ${selectedCity.name}.`
            : "No city selected. Choose a city to explore its documented addresses and speeches."}
        </p>

        <div
          ref={resultsRef}
          id="speeches-city-results"
          className="mx-auto mt-10 max-w-[1120px] border-t border-border-dark pt-8 sm:mt-14 sm:pt-10"
        >
          <AnimatePresence initial={false} mode="wait">
            {selectedCity ? (
              <motion.div
                key={selectedCity.id}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
              <header className="mb-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-heritage-gold uppercase">
                    {selectedCity.speeches.length} documented{" "}
                    {selectedCity.speeches.length === 1
                      ? "entry"
                      : "entries"}
                  </p>
                  <h3 className="mt-2 font-display text-4xl text-flag-white sm:text-5xl">
                    JINNAH IN {selectedCity.name.toUpperCase()}
                  </h3>
                </div>
                <p className="max-w-lg text-xs leading-relaxed text-muted-grey sm:text-right">
                  Explore the addresses, speeches and surviving excerpts
                  connected to this place. Each entry links to its cited
                  source.
                </p>
              </header>

              <div>
                {selectedCity.speeches.map((speech, index) => (
                  <SpeechRecord
                    key={speech.id}
                    speech={speech}
                    isLead={index === 0}
                  />
                ))}
              </div>
              </motion.div>
            ) : (
              <motion.div
                key="select-a-city"
                initial={
                  reduceMotion ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-8 text-center"
              >
                <p className="font-display text-xl tracking-[0.08em] text-heritage-gold sm:text-2xl">
                  SELECT A CITY TO EXPLORE THE WORDS OF QUAID-E-AZAM.
                </p>
                <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-muted-grey">
                  The map includes documented locations in present-day
                  Pakistan. Historical locations outside the country&apos;s
                  current borders are not plotted.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
