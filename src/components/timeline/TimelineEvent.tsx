"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import type { TimelineMilestone } from "@/types/heritage";
import { cn } from "@/lib/utils";

interface TimelineEventProps {
  milestone: TimelineMilestone;
  surface: "ivory" | "emerald" | "forest";
  isActive: boolean;
  onSelect: (milestoneId: string) => void;
}

export function TimelineEvent({
  milestone,
  surface,
  isActive,
  onSelect,
}: TimelineEventProps) {
  const isLight = surface === "ivory";

  const categoryTagClass = (() => {
    if (milestone.category === "Pakistan Movement") {
      return isLight
        ? "border-pakistan-green/50 bg-pakistan-green text-flag-white"
        : "border-heritage-gold/70 bg-heritage-gold/15 text-heritage-gold";
    }
    if (milestone.category === "Political Journey") {
      return isLight
        ? "border-slate-ink/25 bg-slate-ink/8 text-slate-ink"
        : "border-border-dark bg-midnight-emerald/75 text-heritage-ivory";
    }
    return isLight
      ? "border-muted-gold/60 bg-muted-gold/15 text-slate-ink"
      : "border-muted-gold/50 bg-deep-forest text-muted-gold";
  })();

  if (milestone.emphasis === "monumental") {
    return (
      <article
        id={milestone.id}
        data-timeline-event
        className="relative pl-8 sm:pl-12"
      >
        <TimelineNode isActive={isActive} monumental />

        <div className="border border-heritage-gold/45 bg-midnight-emerald p-6 text-flag-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-dark pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border border-heritage-gold/65 bg-heritage-gold/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                {milestone.category}
              </span>
              <span className="text-[11px] tracking-[0.18em] text-heritage-ivory/75 uppercase">
                {milestone.dateLabel}
              </span>
            </div>
            <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
              {milestone.location}
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-display text-[clamp(3rem,6vw,5.25rem)] font-medium leading-none tracking-[-0.03em] text-heritage-gold tabular-nums">
                {milestone.year}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3.1rem)] font-medium leading-[1.04] text-flag-white">
                {milestone.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-heritage-ivory/86">
                {milestone.summary}
              </p>

              {milestone.archivalExcerpt && (
                <blockquote className="mt-6 border-l-2 border-heritage-gold bg-deep-forest/65 px-5 py-4">
                  <p className="font-display text-lg leading-relaxed italic text-heritage-ivory sm:text-xl">
                    &ldquo;{milestone.archivalExcerpt.text}&rdquo;
                  </p>
                  <footer className="mt-2.5 text-[10px] tracking-[0.18em] text-heritage-gold uppercase">
                    {milestone.archivalExcerpt.attribution} ·{" "}
                    {milestone.archivalExcerpt.source}
                  </footer>
                </blockquote>
              )}

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelect(milestone.id)}
                  className="group inline-flex items-center gap-2.5 border border-heritage-gold bg-heritage-gold px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-midnight-emerald uppercase transition-colors hover:border-heritage-ivory hover:bg-heritage-ivory"
                >
                  <span>Inspect Historical Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {milestone.image && (
              <figure className="lg:col-span-6">
                <div
                  data-tl-image-frame
                  className="relative aspect-[16/10] w-full overflow-hidden border border-border-dark bg-deep-forest"
                >
                  <Image
                    src={milestone.image.src}
                    alt={milestone.image.alt}
                    width={milestone.image.width}
                    height={milestone.image.height}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-heritage-ivory/70">
                  <span>{milestone.image.caption}</span>
                  <a
                    href={milestone.image.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                  >
                    <span>{milestone.image.attribution}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </article>
    );
  }

  if (milestone.emphasis === "major") {
    return (
      <article
        id={milestone.id}
        data-timeline-event
        className="relative pl-8 sm:pl-12"
      >
        <TimelineNode isActive={isActive} />

        <div
          className={cn(
            "grid grid-cols-1 gap-8 border p-6 transition-colors duration-300 sm:p-8 lg:grid-cols-12 lg:items-center",
            isLight
              ? isActive
                ? "border-pakistan-green bg-white/75"
                : "border-border-light bg-white/40"
              : isActive
                ? "border-heritage-gold/70 bg-midnight-emerald/80"
                : "border-border-dark bg-midnight-emerald/45",
          )}
        >
          <div
            className={cn(
              milestone.image || milestone.archivalExcerpt
                ? "lg:col-span-7"
                : "lg:col-span-12",
            )}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  "border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase",
                  categoryTagClass,
                )}
              >
                {milestone.category}
              </span>
              <span
                className={cn(
                  "text-[11px] font-medium tracking-[0.16em] uppercase",
                  isLight ? "text-pakistan-green" : "text-heritage-gold",
                )}
              >
                {milestone.dateLabel}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span
                className={cn(
                  "font-display text-4xl font-medium tracking-[-0.02em] tabular-nums sm:text-5xl",
                  isLight ? "text-pakistan-green" : "text-heritage-gold",
                )}
              >
                {milestone.year}
              </span>
              <h3
                className={cn(
                  "font-display text-2xl font-medium leading-tight sm:text-3xl",
                  isLight ? "text-slate-ink" : "text-flag-white",
                )}
              >
                {milestone.title}
              </h3>
            </div>

            <p
              className={cn(
                "mt-2 text-[11px] tracking-[0.18em] uppercase",
                isLight ? "text-slate-ink/60" : "text-muted-gold",
              )}
            >
              {milestone.location}
            </p>

            <p
              className={cn(
                "mt-4 text-sm leading-relaxed sm:text-base",
                isLight ? "text-slate-ink/84" : "text-heritage-ivory/82",
              )}
            >
              {milestone.summary}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelect(milestone.id)}
                className={cn(
                  "group inline-flex items-center gap-2 border-b pb-1 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors",
                  isLight
                    ? "border-pakistan-green text-pakistan-green hover:text-midnight-emerald"
                    : "border-heritage-gold text-heritage-gold hover:text-flag-white",
                )}
              >
                <span>Open Historical Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {milestone.image ? (
            <figure className="lg:col-span-5">
              <div
                data-tl-image-frame
                className={cn(
                  "relative aspect-[4/3] w-full overflow-hidden border",
                  isLight
                    ? "border-border-light bg-slate-ink/10"
                    : "border-border-dark bg-deep-forest",
                )}
              >
                <Image
                  src={milestone.image.src}
                  alt={milestone.image.alt}
                  width={milestone.image.width}
                  height={milestone.image.height}
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                />
              </div>
              <figcaption
                className={cn(
                  "mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]",
                  isLight ? "text-slate-ink/65" : "text-muted-grey",
                )}
              >
                <span>{milestone.image.title}</span>
                <span className="uppercase tracking-[0.12em]">
                  {milestone.image.license}
                </span>
              </figcaption>
            </figure>
          ) : milestone.archivalExcerpt ? (
            <div
              className={cn(
                "border-l-2 p-5 lg:col-span-5",
                isLight
                  ? "border-pakistan-green bg-heritage-ivory/90 text-slate-ink"
                  : "border-heritage-gold bg-deep-forest/65 text-flag-white",
              )}
            >
              <div
                className={cn(
                  "mb-2 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase",
                  isLight ? "text-pakistan-green" : "text-heritage-gold",
                )}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Primary Document Excerpt</span>
              </div>
              <p className="font-display text-lg leading-relaxed italic">
                &ldquo;{milestone.archivalExcerpt.text}&rdquo;
              </p>
              <p
                className={cn(
                  "mt-3 text-[10px] tracking-[0.16em] uppercase",
                  isLight ? "text-slate-ink/65" : "text-muted-gold",
                )}
              >
                {milestone.archivalExcerpt.attribution}
              </p>
            </div>
          ) : null}
        </div>
      </article>
    );
  }

  /* Compact Editorial Layout for Standard Milestones */
  return (
    <article
      id={milestone.id}
      data-timeline-event
      className="relative pl-8 sm:pl-12"
    >
      <TimelineNode isActive={isActive} />

      <div
        className={cn(
          "flex flex-col justify-between gap-5 border-b pb-8 transition-colors sm:flex-row sm:items-start",
          isLight ? "border-border-light" : "border-border-dark",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "font-display text-3xl font-medium tracking-[-0.02em] tabular-nums",
                isLight ? "text-pakistan-green" : "text-heritage-gold",
              )}
            >
              {milestone.year}
            </span>
            <span
              className={cn(
                "border px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase",
                categoryTagClass,
              )}
            >
              {milestone.category}
            </span>
            <span
              className={cn(
                "text-[11px] tracking-[0.16em] uppercase",
                isLight ? "text-slate-ink/60" : "text-heritage-ivory/65",
              )}
            >
              {milestone.dateLabel}
            </span>
          </div>

          <h3
            className={cn(
              "mt-2 font-display text-2xl font-medium sm:text-[1.75rem]",
              isLight ? "text-slate-ink" : "text-flag-white",
            )}
          >
            {milestone.title}
          </h3>

          <p
            className={cn(
              "mt-2 max-w-3xl text-sm leading-relaxed sm:text-base",
              isLight ? "text-slate-ink/82" : "text-heritage-ivory/78",
            )}
          >
            {milestone.summary}
          </p>

          {milestone.archivalExcerpt && (
            <p
              className={cn(
                "mt-3 max-w-2xl border-l-2 pl-4 font-display text-base italic",
                isLight
                  ? "border-pakistan-green/60 text-slate-ink/85"
                  : "border-heritage-gold/60 text-heritage-ivory/85",
              )}
            >
              &ldquo;{milestone.archivalExcerpt.text}&rdquo;
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(milestone.id)}
          className={cn(
            "group inline-flex shrink-0 items-center gap-2 border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors sm:mt-2",
            isLight
              ? "border-border-light text-pakistan-green hover:border-pakistan-green hover:bg-pakistan-green hover:text-flag-white"
              : "border-border-dark text-heritage-gold hover:border-heritage-gold hover:bg-heritage-gold hover:text-midnight-emerald",
          )}
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}

function TimelineNode({
  isActive,
  monumental = false,
}: {
  isActive: boolean;
  monumental?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-2.5 left-[7px] z-10 rotate-45 border transition-all duration-300",
        monumental ? "h-3.5 w-3.5 left-[5px]" : "h-2.5 w-2.5",
        isActive || monumental
          ? "border-heritage-gold bg-heritage-gold scale-110"
          : "border-heritage-gold/75 bg-midnight-emerald",
      )}
    />
  );
}
