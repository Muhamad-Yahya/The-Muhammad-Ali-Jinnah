import Image from "next/image";
import { Archive, ExternalLink } from "lucide-react";
import type { BiographyMediaPlate } from "@/types/heritage";
import { cn } from "@/lib/utils";

interface HistoricalImageProps {
  media: BiographyMediaPlate;
  surface: "ivory" | "emerald" | "forest";
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function HistoricalImage({
  media,
  surface,
  aspectClass = "aspect-[4/3]",
  className,
  priority = false,
}: HistoricalImageProps) {
  const isLight = surface === "ivory";

  if (media.kind === "placeholder" || !media.image) {
    return (
      <figure className={cn("relative", className)}>
        <div
          data-chapter-frame
          className={cn(
            "relative flex flex-col justify-between overflow-hidden border p-6 sm:p-8",
            aspectClass,
            isLight
              ? "border-border-light bg-slate-ink/[0.04] text-slate-ink"
              : "border-border-dark bg-midnight-emerald/75 text-flag-white",
          )}
        >
          {/* Subtle architectural blueprint corner marks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-heritage-gold/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r border-b border-heritage-gold/55"
          />

          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.22em] uppercase",
                isLight ? "text-pakistan-green" : "text-heritage-gold",
              )}
            >
              <Archive className="h-3.5 w-3.5" />
              <span>Archival Plate Pending Verification</span>
            </span>
            {media.placeholderPeriod && (
              <span
                className={cn(
                  "text-[10px] tracking-[0.18em] uppercase",
                  isLight ? "text-slate-ink/60" : "text-muted-gold",
                )}
              >
                {media.placeholderPeriod}
              </span>
            )}
          </div>

          <div className="my-auto py-6">
            <p
              className={cn(
                "font-display text-2xl font-medium leading-snug sm:text-3xl",
                isLight ? "text-slate-ink" : "text-flag-white",
              )}
            >
              {media.placeholderTitle}
            </p>
            {media.placeholderLocation && (
              <p
                className={cn(
                  "mt-1.5 text-[11px] tracking-[0.2em] uppercase",
                  isLight ? "text-pakistan-green" : "text-heritage-gold",
                )}
              >
                {media.placeholderLocation}
              </p>
            )}
            {media.placeholderNote && (
              <p
                className={cn(
                  "mt-4 max-w-md text-xs leading-relaxed sm:text-sm",
                  isLight ? "text-slate-ink/75" : "text-heritage-ivory/75",
                )}
              >
                {media.placeholderNote}
              </p>
            )}
          </div>

          {media.requiredAsset && (
            <div
              className={cn(
                "border-t pt-3 text-[11px] leading-relaxed",
                isLight
                  ? "border-border-light text-slate-ink/65"
                  : "border-border-dark text-muted-grey",
              )}
            >
              <span className="font-semibold uppercase tracking-[0.14em]">
                Required Asset:{" "}
              </span>
              {media.requiredAsset}
            </div>
          )}
        </div>
      </figure>
    );
  }

  const { image } = media;

  return (
    <figure className={cn("relative", className)}>
      <div
        data-chapter-frame
        className={cn(
          "relative w-full overflow-hidden border",
          aspectClass,
          isLight
            ? "border-border-light bg-slate-ink/10"
            : "border-border-dark bg-midnight-emerald",
        )}
      >
        <Image
          data-chapter-image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          preload={priority}
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="h-full w-full object-cover object-top grayscale contrast-[1.07] transition-transform duration-700 hover:scale-[1.025]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/35 via-transparent to-transparent"
        />
      </div>

      <figcaption
        className={cn(
          "mt-3.5 flex flex-col gap-1 border-t pt-3 text-xs",
          isLight
            ? "border-border-light text-slate-ink/75"
            : "border-border-dark text-heritage-ivory/75",
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span
            className={cn(
              "font-medium",
              isLight ? "text-slate-ink" : "text-flag-white",
            )}
          >
            {image.title}
          </span>
          <span
            className={cn(
              "text-[11px] font-semibold tracking-[0.18em] uppercase",
              isLight ? "text-pakistan-green" : "text-heritage-gold",
            )}
          >
            {image.date}
          </span>
        </div>
        <p className="leading-relaxed">{image.caption}</p>
        <a
          href={image.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-0.5 inline-flex w-fit items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase hover:underline",
            isLight ? "text-pakistan-green" : "text-muted-gold hover:text-heritage-gold",
          )}
        >
          <span>
            {image.attribution} · {image.license}
          </span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </figcaption>
    </figure>
  );
}
