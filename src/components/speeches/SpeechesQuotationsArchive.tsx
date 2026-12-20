"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Search,
  Share2,
  VolumeX,
  X,
} from "lucide-react";
import {
  ARCHIVED_SPEECHES,
  CURATED_QUOTATIONS,
  FEATURED_AUG_11_SPEECH,
} from "@/content/jinnah-speeches";
import type {
  CuratedQuotation,
  QuoteCategory,
  SpeechEntry,
} from "@/types/heritage";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ALL_SPEECHES: readonly SpeechEntry[] = [
  FEATURED_AUG_11_SPEECH,
  ...ARCHIVED_SPEECHES,
];

const SPEECH_YEARS = ["All Years", "1940", "1944", "1947", "1948"] as const;

const QUOTE_CATEGORIES: readonly ("All" | QuoteCategory)[] = [
  "All",
  "Education",
  "Unity",
  "Democracy",
  "Faith",
  "National Identity",
  "Leadership",
  "Equality",
];

export function SpeechesQuotationsArchive() {
  const archiveRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] =
    useState<(typeof SPEECH_YEARS)[number]>("All Years");
  const [selectedSpeechId, setSelectedSpeechId] = useState<string>(
    ARCHIVED_SPEECHES[2].id, // 14 August 1947 Constituent Assembly reply
  );
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | QuoteCategory
  >("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSpeeches = useMemo(() => {
    return ALL_SPEECHES.filter((speech) => {
      const matchesYear =
        selectedYear === "All Years" || speech.year === selectedYear;
      if (!matchesYear) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        speech.title,
        speech.date,
        speech.location,
        speech.occasion,
        speech.summary,
        speech.historicalContext,
        speech.excerpt,
        ...speech.transcriptParagraphs,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [selectedYear, normalizedQuery]);

  const activeSpeech = useMemo(() => {
    return (
      filteredSpeeches.find((s) => s.id === selectedSpeechId) ??
      filteredSpeeches[0] ??
      null
    );
  }, [filteredSpeeches, selectedSpeechId]);

  const filteredQuotations = useMemo(() => {
    return CURATED_QUOTATIONS.filter((quote) => {
      const matchesCategory =
        selectedCategory === "All" || quote.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        quote.text,
        quote.category,
        quote.date,
        quote.occasion,
        quote.location,
        quote.sourceTitle,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-voices-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#speeches-archive",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-quotes-section-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#quotes",
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: archiveRef },
  );

  const handleCopyQuote = async (quote: CuratedQuotation) => {
    const formatted = `"${quote.text}" — Muhammad Ali Jinnah, ${quote.occasion} (${quote.date}, ${quote.location}) [${quote.sourceTitle}]`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(quote.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleShareQuote = async (quote: CuratedQuotation) => {
    const formatted = `"${quote.text}" — Muhammad Ali Jinnah (${quote.date})`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Quaid-e-Azam Muhammad Ali Jinnah — ${quote.category}`,
          text: formatted,
          url: window.location.href,
        });
        setSharedId(quote.id);
        window.setTimeout(() => setSharedId(null), 2200);
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    await handleCopyQuote(quote);
    setSharedId(quote.id);
    window.setTimeout(() => setSharedId(null), 2200);
  };

  const handleDownloadSpeech = (speech: SpeechEntry) => {
    const text = [
      "THE WORLD OF JINNAH — SPEECH TRANSCRIPT RECORD",
      `Title: ${speech.title}`,
      `Date: ${speech.date}`,
      `Location: ${speech.location}`,
      `Classification: ${speech.recordType}`,
      `Source: ${speech.sourceTitle} (${speech.sourceInstitution})`,
      `Reference URL: ${speech.sourceUrl}`,
      "",
      "--- VERIFIED TRANSCRIPT ---",
      "",
      ...speech.transcriptParagraphs,
      "",
      `Archive Note: ${speech.transcriptAvailableNote}`,
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${speech.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const featuredQuote = filteredQuotations[0] ?? null;
  const remainingQuotes = filteredQuotations.slice(1);

  return (
    <div ref={archiveRef}>
      {/* Unified Search & Discovery Bar */}
      <div className="sticky top-18 z-30 border-y border-border-dark bg-midnight-emerald/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="relative flex flex-1 items-center">
            <Search className="pointer-events-none absolute left-0 h-4 w-4 text-heritage-gold" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search speech titles, transcript text, or verified quotations across both collections..."
              aria-label="Search speeches and quotations"
              className="w-full bg-transparent py-1.5 pr-8 pl-7 text-sm text-flag-white placeholder:text-muted-grey focus:outline-none sm:text-base"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear archive search"
                className="absolute right-0 inline-flex h-7 w-7 items-center justify-center text-muted-grey hover:text-heritage-gold"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold tracking-[0.18em] uppercase">
            <span className="text-heritage-gold tabular-nums">
              {filteredSpeeches.length}{" "}
              {filteredSpeeches.length === 1 ? "Speech" : "Speeches"}
            </span>
            <span className="text-border-dark" aria-hidden="true">
              /
            </span>
            <span className="text-heritage-ivory/80 tabular-nums">
              {filteredQuotations.length}{" "}
              {filteredQuotations.length === 1 ? "Quotation" : "Quotations"}
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 2 — SPEECHES ARCHIVE: VOICES OF A VISION */}
      <section
        id="speeches-archive"
        aria-labelledby="voices-heading"
        className="relative overflow-hidden bg-midnight-emerald py-24 text-flag-white sm:py-32"
      >
        <div
          className="archival-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-voices-reveal
            className="flex flex-col gap-6 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
                02 / Documented Speeches &amp; Official Addresses
              </p>
              <h2
                id="voices-heading"
                className="mt-3 font-display text-[clamp(2.4rem,4.7vw,4.75rem)] font-medium leading-[0.98] text-flag-white"
              >
                VOICES OF A VISION.
              </h2>
            </div>

            {/* Year Filter */}
            <div
              role="tablist"
              aria-label="Filter speeches by year"
              className="flex flex-wrap items-center gap-2"
            >
              {SPEECH_YEARS.map((year) => {
                const active = selectedYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedYear(year)}
                    className={cn(
                      "border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors",
                      active
                        ? "border-heritage-gold bg-heritage-gold text-midnight-emerald"
                        : "border-border-dark text-heritage-ivory/75 hover:border-heritage-gold/60 hover:text-flag-white",
                    )}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSpeeches.length === 0 ? (
            <div className="my-16 border border-border-dark bg-deep-forest/45 p-10 text-center">
              <p className="font-display text-3xl text-flag-white">
                No speeches matched &ldquo;{searchQuery}&rdquo;
                {selectedYear !== "All Years" ? ` in ${selectedYear}` : ""}.
              </p>
              <p className="mt-2 text-sm text-muted-grey">
                Reset the search query or choose All Years to browse all
                documented addresses chronologically.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedYear("All Years");
                }}
                className="mt-6 border border-heritage-gold px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-heritage-gold uppercase hover:bg-heritage-gold hover:text-midnight-emerald"
              >
                Reset Speech Filters
              </button>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Chronological Speech Index */}
              <div
                data-voices-reveal
                role="tablist"
                aria-label="Chronological Speech Index"
                className="divide-y divide-border-dark border-y border-border-dark lg:col-span-5"
              >
                {filteredSpeeches.map((speech) => {
                  const isActive = activeSpeech?.id === speech.id;
                  return (
                    <button
                      key={speech.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSpeechId(speech.id)}
                      className={cn(
                        "flex w-full flex-col items-start border-l-2 px-4 py-5 text-left transition-colors",
                        isActive
                          ? "border-l-heritage-gold bg-deep-forest"
                          : "border-l-transparent hover:bg-deep-forest/45",
                      )}
                    >
                      <div className="flex w-full flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                        <span className="text-heritage-gold">{speech.date}</span>
                        <span className="text-muted-gold">{speech.location}</span>
                      </div>

                      <h3
                        className={cn(
                          "mt-2 font-display text-xl leading-snug sm:text-2xl",
                          isActive
                            ? "text-flag-white"
                            : "text-heritage-ivory/80",
                        )}
                      >
                        {speech.title}
                      </h3>

                      <span className="mt-2 border border-border-dark px-2 py-0.5 text-[9px] tracking-[0.16em] text-heritage-ivory/65 uppercase">
                        {speech.recordType}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Expandable / Open Speech Reading Panel */}
              <div className="lg:col-span-7">
                {activeSpeech && (
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={activeSpeech.id}
                      role="tabpanel"
                      initial={{ opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }}
                      animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={{ opacity: 0, clipPath: "inset(0% 0% 0% 100%)" }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="border border-border-dark bg-deep-forest/65 p-6 sm:p-10"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-dark pb-4">
                        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase">
                          <span className="text-heritage-gold">
                            {activeSpeech.date}
                          </span>
                          <span className="text-border-dark" aria-hidden="true">
                            /
                          </span>
                          <span className="text-heritage-ivory/80">
                            {activeSpeech.location}
                          </span>
                        </div>
                        <span className="border border-heritage-gold/45 bg-midnight-emerald px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-heritage-gold uppercase">
                          {activeSpeech.recordType}
                        </span>
                      </div>

                      <p className="mt-4 text-xs tracking-[0.16em] text-muted-gold uppercase">
                        {activeSpeech.occasion}
                      </p>

                      <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-flag-white sm:text-4xl">
                        {activeSpeech.title}
                      </h3>

                      <div className="mt-6 grid grid-cols-1 gap-5 border-y border-border-dark py-5 sm:grid-cols-2">
                        <div>
                          <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                            Historical Context
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-heritage-ivory/82">
                            {activeSpeech.historicalContext}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                            Summary of Address
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-heritage-ivory/82">
                            {activeSpeech.summary}
                          </p>
                        </div>
                      </div>

                      {activeSpeech.image && (
                        <figure className="mt-6">
                          <div className="relative aspect-[16/9] w-full overflow-hidden border border-border-dark bg-midnight-emerald">
                            <Image
                              src={activeSpeech.image.src}
                              alt={activeSpeech.image.alt}
                              width={activeSpeech.image.width}
                              height={activeSpeech.image.height}
                              sizes="(max-width: 1024px) 92vw, 52vw"
                              className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
                            />
                          </div>
                          <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-grey">
                            <span>{activeSpeech.image.caption}</span>
                            <span>{activeSpeech.image.attribution}</span>
                          </figcaption>
                        </figure>
                      )}

                      {/* Verified Transcript Reading Panel */}
                      <div className="mt-7 border-l-2 border-heritage-gold bg-midnight-emerald/75 p-6">
                        <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                          Verified Verbatim Transcript / Extract
                        </p>
                        <div className="mt-4 space-y-4 font-display text-xl leading-[1.6] text-flag-white sm:text-2xl">
                          {activeSpeech.transcriptParagraphs.map((para, i) => (
                            <p key={i}>&ldquo;{para}&rdquo;</p>
                          ))}
                        </div>
                        <p className="mt-5 text-xs text-muted-grey">
                          {activeSpeech.transcriptAvailableNote}
                        </p>
                      </div>

                      {/* Transparent Audio & Attribution Footer */}
                      <div className="mt-6 flex items-start gap-2.5 border border-border-dark bg-midnight-emerald/45 p-3.5 text-xs text-heritage-ivory/75">
                        <VolumeX className="mt-0.5 h-4 w-4 shrink-0 text-heritage-gold" />
                        <span>
                          <strong className="font-semibold text-heritage-gold">
                            Audio Status:
                          </strong>{" "}
                          {activeSpeech.audioStatus}
                        </span>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-dark pt-5">
                        <a
                          href={activeSpeech.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-heritage-gold uppercase hover:underline"
                        >
                          <span>
                            {activeSpeech.sourceTitle} ·{" "}
                            {activeSpeech.sourceInstitution}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        {activeSpeech.downloadPermitted && (
                          <button
                            type="button"
                            onClick={() => handleDownloadSpeech(activeSpeech)}
                            className="inline-flex items-center gap-2 border border-heritage-gold/65 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download Transcript</span>
                          </button>
                        )}
                      </div>
                    </motion.article>
                  </AnimatePresence>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4 — QUOTATIONS COLLECTION: WORDS THAT ENDURE */}
      <section
        id="quotes"
        aria-labelledby="words-endure-heading"
        className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            data-quotes-section-reveal
            className="flex flex-col gap-6 border-b border-border-light pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
                03 / Curated Quotations Collection
              </p>
              <h2
                id="words-endure-heading"
                className="mt-3 font-display text-[clamp(2.45rem,4.8vw,4.85rem)] font-medium leading-[0.98] text-slate-ink"
              >
                WORDS THAT ENDURE.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-ink/80">
              Every quotation below is preserved verbatim with its exact date,
              occasion, and verified archival source. Filter by theme or search
              across the collection.
            </p>
          </div>

          {/* 7-Category Filter Bar */}
          <div
            data-quotes-section-reveal
            role="tablist"
            aria-label="Filter quotations by theme"
            className="mt-8 flex flex-wrap items-center gap-2 border-b border-border-light pb-6"
          >
            {QUOTE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "border px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors",
                    active
                      ? "border-pakistan-green bg-pakistan-green text-flag-white"
                      : "border-border-light bg-white/60 text-slate-ink hover:border-pakistan-green/60",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredQuotations.length === 0 ? (
            <div className="my-16 border border-border-light bg-white/65 p-10 text-center">
              <p className="font-display text-3xl text-slate-ink">
                No verified quotations matched your current filter.
              </p>
              <p className="mt-2 text-sm text-slate-ink/70">
                Clear the search bar or select &ldquo;All&rdquo; to explore the
                complete curated collection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-6 border border-pakistan-green bg-pakistan-green px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase hover:bg-midnight-emerald"
              >
                Show All Quotations
              </button>
            </div>
          ) : (
            <div className="mt-12 space-y-12">
              {/* Featured Monumental Quotation Plate */}
              {featuredQuote && (
                <article className="relative border border-border-light bg-white/80 p-7 sm:p-12">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-light pb-4">
                    <span className="border border-pakistan-green bg-pakistan-green px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-flag-white uppercase">
                      {featuredQuote.category}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-pakistan-green uppercase">
                      {featuredQuote.date} · {featuredQuote.location}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none mt-6 block font-accent text-[5.5rem] leading-[0.6] text-pakistan-green/25 select-none sm:text-[7rem]"
                  >
                    &ldquo;
                  </span>

                  <blockquote className="mt-2">
                    <p className="font-display text-[clamp(1.85rem,3.4vw,3.15rem)] font-medium leading-[1.2] text-slate-ink">
                      &ldquo;{featuredQuote.text}&rdquo;
                    </p>
                  </blockquote>

                  <footer className="mt-8 flex flex-col gap-5 border-t border-border-light pt-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-accent text-xl text-slate-ink">
                        Muhammad Ali Jinnah
                      </p>
                      <p className="mt-1 text-xs font-medium tracking-[0.14em] text-pakistan-green uppercase">
                        {featuredQuote.occasion} · {featuredQuote.recordType}
                      </p>
                      <a
                        href={featuredQuote.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-slate-ink/70 hover:text-pakistan-green hover:underline"
                      >
                        <span>Source: {featuredQuote.sourceTitle}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    <QuoteActions
                      quote={featuredQuote}
                      copied={copiedId === featuredQuote.id}
                      shared={sharedId === featuredQuote.id}
                      onCopy={handleCopyQuote}
                      onShare={handleShareQuote}
                    />
                  </footer>
                </article>
              )}

              {/* Varied Editorial Two-Column & Asymmetric Quotation Compositions */}
              {remainingQuotes.length > 0 && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {remainingQuotes.map((quote, idx) => {
                    const isWide = idx % 3 === 2;
                    return (
                      <article
                        key={quote.id}
                        className={cn(
                          "flex flex-col justify-between border border-border-light p-7 sm:p-9",
                          isWide
                            ? "bg-pakistan-green text-flag-white lg:col-span-12"
                            : "bg-white/55 text-slate-ink lg:col-span-6",
                        )}
                      >
                        <div>
                          <div
                            className={cn(
                              "flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-[10px] font-semibold tracking-[0.2em] uppercase",
                              isWide
                                ? "border-border-dark text-heritage-gold"
                                : "border-border-light text-pakistan-green",
                            )}
                          >
                            <span>{quote.category}</span>
                            <span>
                              {quote.date} · {quote.location}
                            </span>
                          </div>

                          <blockquote className="mt-6">
                            <p
                              className={cn(
                                "font-display leading-[1.32]",
                                isWide
                                  ? "text-2xl sm:text-3xl lg:text-4xl text-flag-white"
                                  : "text-2xl sm:text-[1.7rem] text-slate-ink",
                              )}
                            >
                              &ldquo;{quote.text}&rdquo;
                            </p>
                          </blockquote>
                        </div>

                        <footer
                          className={cn(
                            "mt-7 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-end sm:justify-between",
                            isWide
                              ? "border-border-dark"
                              : "border-border-light",
                          )}
                        >
                          <div className="min-w-0">
                            <p
                              className={cn(
                                "text-xs font-semibold tracking-[0.14em] uppercase",
                                isWide
                                  ? "text-heritage-gold"
                                  : "text-pakistan-green",
                              )}
                            >
                              {quote.occasion}
                            </p>
                            <a
                              href={quote.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(
                                "mt-1 inline-flex items-center gap-1.5 text-[11px] hover:underline",
                                isWide
                                  ? "text-heritage-ivory/75 hover:text-heritage-gold"
                                  : "text-slate-ink/70 hover:text-pakistan-green",
                              )}
                            >
                              <span>
                                {quote.recordType} · {quote.sourceTitle}
                              </span>
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            </a>
                          </div>

                          <QuoteActions
                            quote={quote}
                            dark={isWide}
                            copied={copiedId === quote.id}
                            shared={sharedId === quote.id}
                            onCopy={handleCopyQuote}
                            onShare={handleShareQuote}
                          />
                        </footer>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function QuoteActions({
  quote,
  dark = false,
  copied,
  shared,
  onCopy,
  onShare,
}: {
  quote: CuratedQuotation;
  dark?: boolean;
  copied: boolean;
  shared: boolean;
  onCopy: (q: CuratedQuotation) => void;
  onShare: (q: CuratedQuotation) => void;
}) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={() => onCopy(quote)}
        className={cn(
          "inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors",
          dark
            ? "border-border-dark bg-midnight-emerald/55 text-heritage-ivory hover:border-heritage-gold hover:text-heritage-gold"
            : "border-border-light bg-heritage-ivory text-slate-ink hover:border-pakistan-green hover:text-pakistan-green",
        )}
      >
        {copied ? (
          <>
            <Check className="h-3 w-3" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            <span>Copy</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => onShare(quote)}
        className={cn(
          "inline-flex items-center gap-1.5 border px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors",
          dark
            ? "border-border-dark bg-midnight-emerald/55 text-heritage-ivory hover:border-heritage-gold hover:text-heritage-gold"
            : "border-border-light bg-heritage-ivory text-slate-ink hover:border-pakistan-green hover:text-pakistan-green",
        )}
      >
        {shared ? (
          <>
            <Check className="h-3 w-3" />
            <span>Shared</span>
          </>
        ) : (
          <>
            <Share2 className="h-3 w-3" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
