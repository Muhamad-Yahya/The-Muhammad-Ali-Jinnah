"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, BookMarked } from "lucide-react";
import type { BiographyChapterData } from "@/types/heritage";
import { HistoricalImage } from "@/components/biography/HistoricalImage";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface BiographyChapterProps {
  chapter: BiographyChapterData;
  nextChapter?: BiographyChapterData;
  onNavigateChapter: (chapterId: string) => void;
}

export function BiographyChapter({
  chapter,
  nextChapter,
  onNavigateChapter,
}: BiographyChapterProps) {
  const chapterRef = useRef<HTMLElement>(null);
  const isLight = chapter.surface === "ivory";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-chapter-reveal]", {
          y: 14,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: chapterRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.utils
          .toArray<HTMLElement>("[data-chapter-heading]")
          .forEach((heading) => {
            gsap.from(heading, {
              clipPath: "inset(0% 100% 0% 0%)",
              x: chapter.layout === "dual-plate" ? -24 : 24,
              opacity: 0,
              duration: 1.05,
              ease: "expo.out",
              clearProps: "clipPath,transform,opacity",
              scrollTrigger: {
                trigger: heading,
                start: "top 84%",
                once: true,
              },
            });
          });

        const frames = gsap.utils.toArray<HTMLElement>("[data-chapter-frame]");
        frames.forEach((frame, idx) => {
          const clipStart =
            idx % 2 === 0
              ? "inset(100% 0% 0% 0%)"
              : "inset(0% 100% 0% 0%)";
          gsap.from(frame, {
            clipPath: clipStart,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: frame,
              start: "top 82%",
              once: true,
            },
          });
        });
      });
    },
    { scope: chapterRef },
  );

  const surfaceClasses =
    chapter.surface === "ivory"
      ? "bg-heritage-ivory text-slate-ink"
      : chapter.surface === "emerald"
        ? "bg-midnight-emerald text-flag-white"
        : "bg-deep-forest text-flag-white";

  const borderClass = isLight ? "border-border-light" : "border-border-dark";
  const accentTextClass = isLight ? "text-pakistan-green" : "text-heritage-gold";
  const mutedTextClass = isLight ? "text-slate-ink/70" : "text-heritage-ivory/75";
  const bodyTextClass = isLight ? "text-slate-ink/86" : "text-heritage-ivory/84";

  return (
    <section
      id={chapter.id}
      ref={chapterRef}
      aria-labelledby={`${chapter.id}-heading`}
      className={cn(
        "relative overflow-hidden py-20 sm:py-28 lg:py-32",
        surfaceClasses,
      )}
    >
      {!isLight && (
        <div
          className="archival-grain pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:pr-12 xl:pl-[292px]">
        {/* Chapter Header Bar */}
        <div
          data-chapter-reveal
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 border-b pb-4",
            borderClass,
          )}
        >
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.22em] uppercase">
            <span className={accentTextClass}>Chapter {chapter.number}</span>
            <span className={mutedTextClass} aria-hidden="true">
              /
            </span>
            <span className={mutedTextClass}>{chapter.period}</span>
          </div>
          <span
            className={cn(
              "text-[11px] tracking-[0.18em] uppercase",
              mutedTextClass,
            )}
          >
            {chapter.location}
          </span>
        </div>

        {/* Distinct Chapter Compositions */}
        {chapter.layout === "dual-plate" ? (
          <DualPlateLayout
            chapter={chapter}
            isLight={isLight}
            borderClass={borderClass}
            accentTextClass={accentTextClass}
            bodyTextClass={bodyTextClass}
            mutedTextClass={mutedTextClass}
          />
        ) : chapter.layout === "editorial-wide" ? (
          <EditorialWideLayout
            chapter={chapter}
            isLight={isLight}
            borderClass={borderClass}
            accentTextClass={accentTextClass}
            bodyTextClass={bodyTextClass}
            mutedTextClass={mutedTextClass}
          />
        ) : chapter.layout === "monograph-dark" ? (
          <MonographLayout
            chapter={chapter}
            isLight={isLight}
            borderClass={borderClass}
            accentTextClass={accentTextClass}
            bodyTextClass={bodyTextClass}
            mutedTextClass={mutedTextClass}
          />
        ) : (
          <SplitLayout
            chapter={chapter}
            imageFirst={chapter.layout === "split-left"}
            isLight={isLight}
            borderClass={borderClass}
            accentTextClass={accentTextClass}
            bodyTextClass={bodyTextClass}
            mutedTextClass={mutedTextClass}
          />
        )}

        {/* Historical Key Facts, Sources & Next Chapter Footer */}
        <div
          data-chapter-reveal
          className={cn(
            "mt-14 grid grid-cols-1 gap-8 border-t pt-8 lg:grid-cols-12",
            borderClass,
          )}
        >
          {/* Key Milestones */}
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            {chapter.keyFacts.map((fact) => (
              <div
                key={fact.label}
                className={cn("border-l pl-4", borderClass)}
              >
                <dt
                  className={cn(
                    "text-[10px] font-semibold tracking-[0.2em] uppercase",
                    accentTextClass,
                  )}
                >
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-xl font-medium leading-snug">
                  {fact.value}
                </dd>
                {fact.detail && (
                  <dd className={cn("mt-1 text-xs leading-relaxed", mutedTextClass)}>
                    {fact.detail}
                  </dd>
                )}
              </div>
            ))}
          </dl>

          {/* Verified Sources */}
          <div className="lg:col-span-5">
            <p
              className={cn(
                "flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase",
                accentTextClass,
              )}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Historical Sources</span>
            </p>
            <ul className={cn("mt-2.5 space-y-1.5 text-xs", mutedTextClass)}>
              {chapter.sources.map((src) => (
                <li key={src.title}>
                  <span
                    className={cn(
                      "font-medium",
                      isLight ? "text-slate-ink" : "text-flag-white",
                    )}
                  >
                    {src.title}
                  </span>{" "}
                  — {src.authorOrInstitution}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chapter Transition Bar */}
        {(chapter.movementLink || nextChapter) && (
          <div
            data-chapter-reveal
            className={cn(
              "mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6",
              borderClass,
            )}
          >
            {chapter.movementLink ? (
              <Link
                href={chapter.movementLink.href}
                className={cn(
                  "group inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase transition-colors",
                  accentTextClass,
                )}
              >
                <span>{chapter.movementLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ) : (
              <span
                className={cn(
                  "text-[11px] tracking-[0.18em] uppercase",
                  mutedTextClass,
                )}
              >
                Chronological Record · {chapter.period}
              </span>
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onNavigateChapter(nextChapter.id)}
                className={cn(
                  "group inline-flex items-center gap-2.5 border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors",
                  isLight
                    ? "border-pakistan-green/50 text-pakistan-green hover:bg-pakistan-green hover:text-flag-white"
                    : "border-heritage-gold/55 text-heritage-gold hover:bg-heritage-gold hover:text-midnight-emerald",
                )}
              >
                <span>
                  Next: Ch. {nextChapter.number} · {nextChapter.shortTitle}
                </span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

interface LayoutProps {
  chapter: BiographyChapterData;
  isLight: boolean;
  borderClass: string;
  accentTextClass: string;
  bodyTextClass: string;
  mutedTextClass: string;
  imageFirst?: boolean;
}

function SplitLayout({
  chapter,
  imageFirst = false,
  isLight,
  accentTextClass,
  bodyTextClass,
}: LayoutProps) {
  return (
    <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
      <div
        className={cn(
          "lg:col-span-5",
          imageFirst ? "lg:order-1" : "lg:order-2",
        )}
      >
        <HistoricalImage
          media={chapter.primaryMedia}
          surface={chapter.surface}
          aspectClass={
            chapter.id === "chapter-01" || chapter.id === "chapter-02"
              ? "aspect-[16/10]"
              : "aspect-[4/5]"
          }
        />
      </div>

      <div
        className={cn(
          "lg:col-span-7",
          imageFirst ? "lg:order-2" : "lg:order-1",
        )}
      >
        <h2
          id={`${chapter.id}-heading`}
          data-chapter-heading
          className="font-display text-[clamp(2.2rem,4.1vw,4.1rem)] font-medium tracking-[-0.015em] leading-[1.0]"
        >
          {chapter.title}
        </h2>

        <p
          data-chapter-reveal
          className={cn(
            "mt-6 font-display text-xl leading-snug italic sm:text-2xl",
            accentTextClass,
          )}
        >
          {chapter.lead}
        </p>

        <div data-chapter-reveal className="mt-7">
          <ExpandableSectionContent
            controlClassName={accentTextClass}
            className={cn(
              "space-y-5 text-base leading-[1.8] sm:text-[17px]",
              bodyTextClass,
            )}
          >
            {chapter.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={cn(
                  index === 0 &&
                    "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-[0.86] first-letter:font-medium",
                  index === 0 &&
                    (isLight
                      ? "first-letter:text-pakistan-green"
                      : "first-letter:text-heritage-gold"),
                )}
              >
                {paragraph}
              </p>
            ))}
          </ExpandableSectionContent>
        </div>
      </div>
    </div>
  );
}

function MonographLayout({
  chapter,
  borderClass,
  accentTextClass,
  bodyTextClass,
}: LayoutProps) {
  return (
    <div className="mt-12 lg:mt-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2
            id={`${chapter.id}-heading`}
            data-chapter-heading
            className="font-display text-[clamp(2.35rem,4.4vw,4.45rem)] font-medium tracking-[-0.02em] leading-[0.98]"
          >
            {chapter.title}
          </h2>
          <p
            data-chapter-reveal
            className={cn(
              "mt-5 max-w-2xl font-display text-xl leading-snug italic sm:text-2xl",
              accentTextClass,
            )}
          >
            {chapter.lead}
          </p>
        </div>

        <div
          data-chapter-reveal
          aria-hidden="true"
          className="hidden text-right lg:col-span-4 lg:block"
        >
          <span className="font-display text-[6.5rem] leading-none font-normal text-pakistan-green/18">
            {chapter.number}
          </span>
        </div>
      </div>

      {/* Contrasting Dark Brief Band inside Ivory Chapter */}
      <div className="mt-10 grid grid-cols-1 gap-10 border border-border-dark bg-midnight-emerald p-6 text-flag-white sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <HistoricalImage
            media={chapter.primaryMedia}
            surface="emerald"
            aspectClass="aspect-[1080/1308]"
          />
        </div>

        <div
          data-chapter-reveal
          className={cn(
            "space-y-5 text-base leading-[1.8] text-heritage-ivory/86 sm:text-[17px] lg:col-span-7 lg:border-l lg:pl-10",
            borderClass === "border-border-light"
              ? "lg:border-border-dark"
              : borderClass,
          )}
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
            Advocate · Bombay High Court · 1896–1913
          </p>
          <ExpandableSectionContent
            controlClassName="text-heritage-gold"
            className="space-y-5"
          >
            {chapter.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? undefined : bodyTextClass}>
                {paragraph}
              </p>
            ))}
          </ExpandableSectionContent>
        </div>
      </div>
    </div>
  );
}

function DualPlateLayout({
  chapter,
  borderClass,
  accentTextClass,
  bodyTextClass,
}: LayoutProps) {
  const stageLabels =
    chapter.id === "chapter-09"
      ? [
          "I · Ziarat & Quetta",
          "II · 11 September 1948",
          "III · National Remembrance",
        ]
      : [
          "Stage I · 1940 Resolution",
          "Stage II · Talks & Mandate",
          "Stage III · 1946–47 Transfer",
        ];

  return (
    <div className="mt-12 lg:mt-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2
            id={`${chapter.id}-heading`}
            data-chapter-heading
            className="font-display text-[clamp(2.45rem,4.7vw,4.75rem)] font-medium tracking-[-0.02em] leading-[0.96]"
          >
            {chapter.title}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p
            data-chapter-reveal
            className={cn(
              "font-display text-xl leading-snug italic sm:text-2xl",
              accentTextClass,
            )}
          >
            {chapter.lead}
          </p>
        </div>
      </div>

      {/* Dual Historic Photography Spread */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <HistoricalImage
            media={chapter.primaryMedia}
            surface={chapter.surface}
            aspectClass="aspect-[4/3]"
          />
        </div>
        {chapter.secondaryMedia && (
          <div className="lg:col-span-5">
            <HistoricalImage
              media={chapter.secondaryMedia}
              surface={chapter.surface}
              aspectClass="aspect-[4/3]"
            />
          </div>
        )}
      </div>

      {/* Three-Phase Chronological Narrative */}
      <div data-chapter-reveal className="mt-12">
        <ExpandableSectionContent
          controlClassName={accentTextClass}
          className={cn(
            "grid grid-cols-1 gap-7 text-base leading-[1.78] lg:grid-cols-3 lg:gap-9",
            bodyTextClass,
          )}
        >
          {chapter.paragraphs.map((paragraph, index) => (
            <div key={index} className={cn("border-t pt-5", borderClass)}>
              <p
                className={cn(
                  "mb-3 text-[10px] font-semibold tracking-[0.22em] uppercase",
                  accentTextClass,
                )}
              >
                {stageLabels[index] ?? `Part 0${index + 1}`}
              </p>
              <p>{paragraph}</p>
            </div>
          ))}
        </ExpandableSectionContent>
      </div>
    </div>
  );
}

function EditorialWideLayout({
  chapter,
  accentTextClass,
  bodyTextClass,
}: LayoutProps) {
  return (
    <div className="mt-12 lg:mt-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <h2
            id={`${chapter.id}-heading`}
            data-chapter-heading
            className="font-display text-[clamp(2.4rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98]"
          >
            {chapter.title}
          </h2>
          <p
            data-chapter-reveal
            className={cn(
              "mt-5 font-display text-xl leading-snug italic sm:text-2xl",
              accentTextClass,
            )}
          >
            {chapter.lead}
          </p>

          <div data-chapter-reveal className="mt-7">
            <ExpandableSectionContent
              controlClassName={accentTextClass}
              className={cn(
                "space-y-5 text-base leading-[1.8] sm:text-[17px]",
                bodyTextClass,
              )}
            >
              {chapter.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </ExpandableSectionContent>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <HistoricalImage
            media={chapter.primaryMedia}
            surface={chapter.surface}
            aspectClass="aspect-[16/9]"
          />

          {chapter.quote && (
            <blockquote
              data-chapter-reveal
              className="border-l-2 border-heritage-gold bg-midnight-emerald/70 p-6"
            >
              <p className="font-display text-xl leading-relaxed text-flag-white sm:text-2xl">
                &ldquo;{chapter.quote.text}&rdquo;
              </p>
              <footer className="mt-4 text-[11px] tracking-[0.16em] text-heritage-gold uppercase">
                <span className="block">{chapter.quote.attribution}</span>
                <span className="mt-0.5 block text-muted-gold">
                  {chapter.quote.date} · {chapter.quote.source}
                </span>
              </footer>
            </blockquote>
          )}

          {chapter.secondaryMedia && (
            <HistoricalImage
              media={chapter.secondaryMedia}
              surface={chapter.surface}
              aspectClass="aspect-[7/5]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
