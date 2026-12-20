"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  Archive,
  ArrowRight,
  Expand,
  ExternalLink,
  Search,
  Users,
  X,
} from "lucide-react";
import { EXHIBITION_PERSONALITIES } from "@/content/personalities";
import { EXHIBITION_PHOTOGRAPHS } from "@/content/photographs";
import { HISTORICAL_CONNECTION_EVENTS } from "@/content/historical-events";
import type {
  ExhibitionPersonality,
  ExhibitionPhotograph,
  PersonalityRoleGroup,
  PhotographCategory,
} from "@/types/heritage";
import { ImageViewerLightbox } from "@/components/gallery/ImageViewerLightbox";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ROLE_GROUPS: readonly ("All" | PersonalityRoleGroup)[] = [
  "All",
  "Founding Leadership",
  "Intellectual Pioneers",
  "League & Regional Leaders",
  "Family & Women's Movement",
];

const PHOTO_CATEGORIES: readonly ("All" | PhotographCategory)[] = [
  "All",
  "Portraits of Jinnah",
  "Early Life",
  "Political Career",
  "All-India Muslim League",
  "Pakistan Movement",
  "Independence",
  "Final Years",
  "Historical Personalities",
];

function getGridSpan(photo: ExhibitionPhotograph, index: number): string {
  if (photo.layoutHint === "wide") return "lg:col-span-8";
  if (photo.layoutHint === "tall" && index % 4 === 0) return "lg:col-span-4";
  if (index % 5 === 1) return "lg:col-span-7";
  if (index % 5 === 2) return "lg:col-span-5";
  return "lg:col-span-4";
}

export function PeoplePhotographsExhibition() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeRoleGroup, setActiveRoleGroup] = useState<
    "All" | PersonalityRoleGroup
  >("All");
  const [selectedPersonId, setSelectedPersonId] = useState<string>(
    EXHIBITION_PERSONALITIES[0].id,
  );
  const [activePhotoCategory, setActivePhotoCategory] = useState<
    "All" | PhotographCategory
  >("All");
  const [photoPersonFilterId, setPhotoPersonFilterId] = useState<string | null>(
    null,
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string>(
    HISTORICAL_CONNECTION_EVENTS[7].id, // 1940 Lahore Resolution
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPersonalities = useMemo(() => {
    return EXHIBITION_PERSONALITIES.filter((person) => {
      const matchesRole =
        activeRoleGroup === "All" || person.roleGroup === activeRoleGroup;
      if (!matchesRole) return false;
      if (!normalizedQuery) return true;

      return [
        person.name,
        person.honorific ?? "",
        person.dates,
        person.role,
        person.roleGroup,
        person.intro,
        person.contributions,
        person.relationshipToJinnah,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [activeRoleGroup, normalizedQuery]);

  const activePersonality = useMemo(() => {
    return (
      filteredPersonalities.find((p) => p.id === selectedPersonId) ??
      filteredPersonalities[0] ??
      null
    );
  }, [filteredPersonalities, selectedPersonId]);

  const filteredPhotographs = useMemo(() => {
    return EXHIBITION_PHOTOGRAPHS.filter((photo) => {
      const matchesCat =
        activePhotoCategory === "All" || photo.category === activePhotoCategory;
      if (!matchesCat) return false;

      const matchesPerson =
        !photoPersonFilterId || photo.peopleIds.includes(photoPersonFilterId);
      if (!matchesPerson) return false;

      if (!normalizedQuery) return true;
      return [
        photo.title,
        photo.date,
        photo.location,
        photo.caption,
        photo.category,
        photo.peopleLabel,
        photo.archiveName,
        photo.verificationStatus,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [activePhotoCategory, photoPersonFilterId, normalizedQuery]);

  const filteredPersonLabel = photoPersonFilterId
    ? EXHIBITION_PERSONALITIES.find((p) => p.id === photoPersonFilterId)?.name ??
      null
    : null;

  const activeEvent = useMemo(() => {
    return (
      HISTORICAL_CONNECTION_EVENTS.find((ev) => ev.id === selectedEventId) ??
      HISTORICAL_CONNECTION_EVENTS[0]
    );
  }, [selectedEventId]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-people-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#personalities",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-conn-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#connections",
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: wrapperRef },
  );

  const handleJumpToPerson = (personId: string) => {
    setActiveRoleGroup("All");
    setSearchQuery("");
    setSelectedPersonId(personId);
    scrollTo("#personalities", -130);
  };

  const handleFilterPhotosByPerson = (personId: string) => {
    setActivePhotoCategory("All");
    setSearchQuery("");
    setPhotoPersonFilterId(personId);
    scrollTo("#photographs", -130);
  };

  const handleOpenPhotoById = (photoId: string) => {
    const existingIdx = filteredPhotographs.findIndex((p) => p.id === photoId);
    if (existingIdx !== -1) {
      setLightboxIndex(existingIdx);
      return;
    }
    setActivePhotoCategory("All");
    setPhotoPersonFilterId(null);
    setSearchQuery("");
    const fullIdx = EXHIBITION_PHOTOGRAPHS.findIndex((p) => p.id === photoId);
    if (fullIdx !== -1) {
      setLightboxIndex(fullIdx);
    }
  };

  const activePortrait = activePersonality?.portraitPhotoId
    ? EXHIBITION_PHOTOGRAPHS.find(
        (p) => p.id === activePersonality.portraitPhotoId,
      )
    : undefined;

  return (
    <div ref={wrapperRef}>
      {/* Unified Search & Discovery Bar */}
      <div className="sticky top-18 z-30 border-y border-border-dark bg-midnight-emerald/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-0 h-4 w-4 text-heritage-gold" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search personalities, roles, photograph titles, captions, or locations..."
              aria-label="Search personalities and historical photographs"
              className="w-full bg-transparent py-1.5 pr-8 pl-7 text-sm text-flag-white placeholder:text-muted-grey focus:outline-none sm:text-base"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-0 inline-flex h-7 w-7 items-center justify-center text-muted-grey hover:text-heritage-gold"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold tracking-[0.18em] uppercase">
            <button
              type="button"
              onClick={() => scrollTo("#personalities", -130)}
              className="text-heritage-gold tabular-nums hover:underline"
            >
              {filteredPersonalities.length}{" "}
              {filteredPersonalities.length === 1 ? "Person" : "People"}
            </button>
            <span className="text-border-dark" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => scrollTo("#photographs", -130)}
              className="text-heritage-ivory/85 tabular-nums hover:text-heritage-gold hover:underline"
            >
              {filteredPhotographs.length}{" "}
              {filteredPhotographs.length === 1 ? "Photograph" : "Photographs"}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2 — HISTORICAL PERSONALITIES */}
      <section
        id="personalities"
        aria-labelledby="people-story-heading"
        className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-people-reveal
            className="flex flex-col gap-6 border-b border-border-light pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
                01 / Historical Personalities Archive
              </p>
              <h2
                id="people-story-heading"
                className="mt-3 font-display text-[clamp(2.4rem,4.7vw,4.75rem)] font-medium leading-[0.98] text-slate-ink"
              >
                THE PEOPLE BEHIND THE STORY.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-ink/80">
              Select a personality to examine their biography, documented role
              in the Pakistan Movement, linked events, and archival photographs.
            </p>
          </div>

          {/* Role Filter Tabs */}
          <div
            data-people-reveal
            role="tablist"
            aria-label="Filter personalities by historical role"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-border-light pb-6"
          >
            {ROLE_GROUPS.map((group) => {
              const active = activeRoleGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveRoleGroup(group)}
                  className={cn(
                    "border px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors",
                    active
                      ? "border-pakistan-green bg-pakistan-green text-flag-white"
                      : "border-border-light bg-white/60 text-slate-ink hover:border-pakistan-green/60",
                  )}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {filteredPersonalities.length === 0 ? (
            <div className="my-14 border border-border-light bg-white/65 p-10 text-center">
              <p className="font-display text-3xl text-slate-ink">
                No personalities matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveRoleGroup("All");
                }}
                className="mt-5 border border-pakistan-green bg-pakistan-green px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase hover:bg-midnight-emerald"
              >
                Reset People Filter
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Featured Personality Dossier */}
              {activePersonality && (
                <div className="border border-border-light bg-white/75 p-6 sm:p-10 lg:col-span-8">
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={activePersonality.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
                    >
                      <div className="md:col-span-5">
                        {activePortrait ? (
                          <figure>
                            <button
                              type="button"
                              onClick={() =>
                                handleOpenPhotoById(activePortrait.id)
                              }
                              aria-label={`Inspect portrait of ${activePersonality.name}`}
                              className="group relative block aspect-[3/4] w-full overflow-hidden border border-border-light bg-slate-ink/10 text-left"
                            >
                              <Image
                                src={activePortrait.src}
                                alt={activePortrait.alt}
                                width={activePortrait.width}
                                height={activePortrait.height}
                                sizes="(max-width: 768px) 90vw, 280px"
                                className="h-full w-full object-cover object-top grayscale contrast-[1.07] transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border border-border-dark bg-midnight-emerald/85 px-2 py-1 text-[9px] tracking-[0.16em] text-heritage-ivory uppercase">
                                <Expand className="h-3 w-3" />
                                <span>Inspect</span>
                              </span>
                            </button>
                            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-ink/70">
                              <span>{activePortrait.date}</span>
                              <span className="uppercase tracking-[0.12em]">
                                {activePortrait.license}
                              </span>
                            </figcaption>
                          </figure>
                        ) : (
                          <div className="flex aspect-[3/4] flex-col justify-between border border-border-light bg-heritage-ivory p-5 text-slate-ink">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-pakistan-green uppercase">
                              <Archive className="h-3.5 w-3.5" />
                              <span>Solo Portrait Pending</span>
                            </span>
                            <div>
                              <p className="font-display text-2xl font-medium">
                                {activePersonality.name}
                              </p>
                              <p className="mt-2 text-xs leading-relaxed text-slate-ink/75">
                                {activePersonality.portraitPlaceholderNote}
                              </p>
                            </div>
                            <span className="text-[10px] tracking-[0.14em] text-slate-ink/55 uppercase">
                              {activePersonality.dates}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase">
                          <span className="border border-pakistan-green bg-pakistan-green px-2.5 py-0.5 text-flag-white">
                            {activePersonality.roleGroup}
                          </span>
                          <span className="text-pakistan-green">
                            {activePersonality.dates}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-slate-ink sm:text-4xl">
                          {activePersonality.name}
                        </h3>
                        {activePersonality.honorific && (
                          <p className="mt-1 font-display text-lg italic text-pakistan-green">
                            {activePersonality.honorific}
                          </p>
                        )}
                        <p className="mt-1 text-xs font-medium tracking-[0.12em] text-slate-ink/65 uppercase">
                          {activePersonality.role}
                        </p>

                        <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-ink/86 sm:text-base">
                          <p>{activePersonality.intro}</p>
                          <p>{activePersonality.contributions}</p>
                        </div>

                        <div className="mt-5 border-l-2 border-pakistan-green bg-heritage-ivory/90 px-4 py-3.5">
                          <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                            Relationship to Jinnah &amp; the Movement
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-ink/82 sm:text-sm">
                            {activePersonality.relationshipToJinnah}
                          </p>
                        </div>

                        {/* Connected People */}
                        {activePersonality.relatedPeopleIds.length > 0 && (
                          <div className="mt-5">
                            <p className="text-[10px] font-semibold tracking-[0.2em] text-slate-ink/65 uppercase">
                              Connected Figures
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {activePersonality.relatedPeopleIds.map((rid) => {
                                const rel = EXHIBITION_PERSONALITIES.find(
                                  (p) => p.id === rid,
                                );
                                if (!rel) return null;
                                return (
                                  <button
                                    key={rid}
                                    type="button"
                                    onClick={() => handleJumpToPerson(rid)}
                                    className="border border-border-light bg-heritage-ivory px-2.5 py-1 text-[11px] font-medium text-slate-ink transition-colors hover:border-pakistan-green hover:text-pakistan-green"
                                  >
                                    {rel.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-light pt-5">
                          <button
                            type="button"
                            onClick={() =>
                              handleFilterPhotosByPerson(activePersonality.id)
                            }
                            className="inline-flex items-center gap-2 border border-pakistan-green bg-pakistan-green px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-flag-white uppercase transition-colors hover:bg-midnight-emerald"
                          >
                            <span>View Related Photographs</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>

                          {activePersonality.internalHref && (
                            <Link
                              href={activePersonality.internalHref}
                              className="inline-flex items-center gap-1.5 border border-border-light px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-slate-ink uppercase transition-colors hover:border-pakistan-green hover:text-pakistan-green"
                            >
                              <span>Biography Chapter</span>
                            </Link>
                          )}

                          <a
                            href={activePersonality.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-pakistan-green hover:underline"
                          >
                            <span>Source Reference</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>
              )}

              {/* Editorial Index of All Personalities */}
              <div
                role="tablist"
                aria-label="Historical Personalities Directory"
                className="divide-y divide-border-light border-y border-border-light lg:col-span-4"
              >
                {filteredPersonalities.map((person, index) => {
                  const selected = activePersonality?.id === person.id;
                  return (
                    <button
                      key={person.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedPersonId(person.id)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors",
                        selected
                          ? "bg-pakistan-green text-flag-white"
                          : "hover:bg-white/65",
                      )}
                    >
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "text-[10px] font-semibold tracking-[0.18em] uppercase",
                            selected
                              ? "text-heritage-gold"
                              : "text-pakistan-green",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")} · {person.dates}
                        </p>
                        <p className="mt-1 truncate font-display text-xl font-medium">
                          {person.name}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 truncate text-xs",
                            selected
                              ? "text-heritage-ivory/80"
                              : "text-slate-ink/68",
                          )}
                        >
                          {person.roleGroup}
                        </p>
                      </div>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0",
                          selected ? "text-heritage-gold" : "text-slate-ink/40",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3 — HISTORICAL PHOTOGRAPHY COLLECTION */}
      <section
        id="photographs"
        aria-labelledby="photographs-heading"
        className="relative overflow-hidden bg-midnight-emerald py-24 text-flag-white sm:py-32"
      >
        <div
          className="archival-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
                02 / Archival Photography Exhibition
              </p>
              <h2
                id="photographs-heading"
                className="mt-3 font-display text-[clamp(2.4rem,4.7vw,4.75rem)] font-medium leading-[0.98] text-flag-white"
              >
                MOMENTS PRESERVED IN HISTORY.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/78">
              Click any archival plate to open the full-screen museum viewer
              with keyboard navigation, touch swipe support, and complete source
              provenance.
            </p>
          </div>

          {/* 8 Category Filters + Optional Personality Cross-Filter Pill */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-border-dark pb-6">
            {PHOTO_CATEGORIES.map((category) => {
              const active = activePhotoCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActivePhotoCategory(category)}
                  className={cn(
                    "border px-3.5 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors",
                    active
                      ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                      : "border-border-dark text-heritage-ivory/78 hover:border-heritage-gold/60 hover:text-flag-white",
                  )}
                >
                  {category}
                </button>
              );
            })}

            {filteredPersonLabel && (
              <button
                type="button"
                onClick={() => setPhotoPersonFilterId(null)}
                className="inline-flex items-center gap-2 border border-heritage-gold bg-pakistan-green px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-heritage-gold uppercase hover:bg-deep-forest"
              >
                <Users className="h-3.5 w-3.5" />
                <span>Showing: {filteredPersonLabel}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {filteredPhotographs.length === 0 ? (
            <div className="my-16 border border-border-dark bg-deep-forest/45 p-10 text-center">
              <p className="font-display text-3xl text-flag-white">
                No archival photographs match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActivePhotoCategory("All");
                  setPhotoPersonFilterId(null);
                  setSearchQuery("");
                }}
                className="mt-5 border border-heritage-gold px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-heritage-gold uppercase hover:bg-heritage-gold hover:text-midnight-emerald"
              >
                Show All {EXHIBITION_PHOTOGRAPHS.length} Photographs
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
            >
              {filteredPhotographs.map((photo, index) => (
                <motion.figure
                  layout
                  key={photo.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32 }}
                  className={cn(
                    "group flex flex-col justify-between border border-border-dark bg-deep-forest/45 p-3 sm:p-4",
                    getGridSpan(photo, index),
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Open full-screen view: ${photo.title} (${photo.date})`}
                    className="relative block w-full overflow-hidden bg-midnight-emerald text-left"
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden",
                        photo.layoutHint === "wide"
                          ? "aspect-[16/10] lg:h-[380px] lg:aspect-auto"
                          : "aspect-[4/3] lg:h-[340px] lg:aspect-auto",
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 48vw"
                        className="h-full w-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/80 via-transparent to-transparent"
                      />
                    </div>

                    <span className="absolute top-3 left-3 border border-border-dark bg-midnight-emerald/85 px-2.5 py-1 text-[9px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                      {photo.verificationStatus}
                    </span>

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-border-dark bg-midnight-emerald/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-heritage-ivory uppercase transition-colors group-hover:border-heritage-gold group-hover:text-heritage-gold">
                      <Expand className="h-3 w-3" />
                      <span>View Plate</span>
                    </span>
                  </button>

                  <figcaption className="mt-4 flex flex-col gap-1.5 px-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-medium text-flag-white sm:text-2xl">
                        {photo.title}
                      </h3>
                      <span className="shrink-0 text-[11px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                        {photo.date}
                      </span>
                    </div>
                    <p className="text-[11px] tracking-[0.14em] text-muted-gold uppercase">
                      {photo.category} · {photo.location}
                    </p>
                    <p className="text-xs leading-relaxed text-heritage-ivory/74">
                      {photo.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* SECTION 5 — CONNECTING PEOPLE TO MOMENTS */}
      <section
        id="connections"
        aria-labelledby="connections-heading"
        className="relative overflow-hidden bg-deep-forest py-24 text-flag-white sm:py-32"
      >
        <div
          className="archival-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-conn-reveal
            className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
                03 / Interactive Historical Constellation
              </p>
              <h2
                id="connections-heading"
                className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium leading-[0.98] text-flag-white"
              >
                CONNECTING PEOPLE TO MOMENTS.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/78">
              Choose a milestone from 1875 to 1948 to see which personalities
              shaped it, which archival photographs preserve it, and jump right
              into the full historical record.
            </p>
          </div>

          {/* Year Event Pills */}
          <div
            data-conn-reveal
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          >
            {HISTORICAL_CONNECTION_EVENTS.map((ev) => {
              const selected = ev.id === activeEvent.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setSelectedEventId(ev.id)}
                  className={cn(
                    "shrink-0 border px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase tabular-nums transition-colors",
                    selected
                      ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                      : "border-border-dark bg-midnight-emerald/55 text-heritage-ivory/78 hover:border-heritage-gold/60 hover:text-flag-white",
                  )}
                >
                  {ev.year} · {ev.title.split(",")[0]}
                </button>
              );
            })}
          </div>

          {/* Active Connection Stage */}
          <div className="mt-8 border border-heritage-gold/40 bg-midnight-emerald/85 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                    {activeEvent.dateLabel}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-medium text-flag-white sm:text-4xl">
                    {activeEvent.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-heritage-ivory/84 sm:text-base">
                    {activeEvent.summary}
                  </p>

                  <div className="mt-7 border-t border-border-dark pt-5">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                      Participating &amp; Connected Personalities
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeEvent.peopleIds.map((pid) => {
                        const person: ExhibitionPersonality | undefined =
                          EXHIBITION_PERSONALITIES.find((p) => p.id === pid);
                        if (!person) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => handleJumpToPerson(pid)}
                            className="border border-heritage-gold/55 bg-deep-forest px-3.5 py-2 text-xs font-medium text-flag-white transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                          >
                            {person.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={activeEvent.targetHref}
                      className="group inline-flex items-center gap-2.5 border border-heritage-gold bg-heritage-gold px-5 py-3 text-xs font-semibold tracking-[0.18em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
                    >
                      <span>Open Full Record on Archive</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {activeEvent.photoIds.map((photoId) => {
                    const photo = EXHIBITION_PHOTOGRAPHS.find(
                      (p) => p.id === photoId,
                    );
                    if (!photo) return null;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => handleOpenPhotoById(photo.id)}
                        className="group flex flex-col overflow-hidden border border-border-dark bg-deep-forest text-left transition-colors hover:border-heritage-gold"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            sizes="(max-width: 768px) 92vw, 24vw"
                            className="h-full w-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="p-3.5">
                          <p className="text-[10px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                            {photo.date}
                          </p>
                          <p className="mt-1 font-display text-lg text-flag-white group-hover:text-heritage-gold">
                            {photo.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 4 — IMMERSIVE FULL-SCREEN IMAGE VIEWER */}
      <ImageViewerLightbox
        photographs={filteredPhotographs}
        selectedIndex={lightboxIndex}
        personalities={EXHIBITION_PERSONALITIES}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onSelectPerson={handleJumpToPerson}
      />
    </div>
  );
}
