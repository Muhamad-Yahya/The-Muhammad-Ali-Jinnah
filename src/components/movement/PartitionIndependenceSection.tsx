"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ExternalLink } from "lucide-react";
import { PARTITION_INDEPENDENCE_DATA } from "@/content/jinnah-movement";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function PartitionIndependenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { primary, secondary } = PARTITION_INDEPENDENCE_DATA.images;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-part-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-part-frame]", {
          clipPath: "inset(0% 100% 0% 0%)",
          x: 16,
          duration: 1.15,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "clipPath,transform",
          scrollTrigger: {
            trigger: "[data-part-frame]",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="partition-independence"
      ref={sectionRef}
      aria-labelledby="partition-heading"
      className="relative overflow-hidden bg-midnight-emerald py-24 text-flag-white sm:py-32"
    >
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-part-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
            {PARTITION_INDEPENDENCE_DATA.index}
          </span>
          <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
            New Delhi · Radcliffe Line · Karachi
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="partition-heading"
              data-part-reveal
              className="font-display text-[clamp(2.45rem,4.8vw,4.85rem)] font-medium tracking-[-0.02em] leading-[0.96] text-flag-white"
            >
              {PARTITION_INDEPENDENCE_DATA.title}
            </h2>
          </div>
          <p
            data-part-reveal
            className="font-display text-xl leading-snug italic text-heritage-gold sm:text-2xl lg:col-span-5"
          >
            {PARTITION_INDEPENDENCE_DATA.lead}
          </p>
        </div>

        {/* Chronological Sequence + Dual Independence Plates */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-7">
            <ExpandableSectionContent
              controlClassName="text-heritage-gold"
              previewItems
              className="space-y-8 text-base leading-relaxed"
            >
              {PARTITION_INDEPENDENCE_DATA.chronology.map((step, index) => (
                <article
                  key={step.date}
                  data-part-reveal
                  className="border-l-2 border-heritage-gold/65 pl-6"
                >
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">/</span>
                    <span>{step.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium text-flag-white sm:text-3xl">
                    {step.title}
                  </h3>
                  <p
                    data-expandable-item
                    className="mt-2.5 overflow-hidden text-sm leading-relaxed text-heritage-ivory/82 transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none sm:text-base"
                  >
                    {step.detail}
                  </p>
                </article>
              ))}

              <p
                data-part-reveal
                className="border-t border-border-dark pt-4 text-[11px] tracking-[0.14em] text-muted-grey uppercase"
              >
                Sources: {PARTITION_INDEPENDENCE_DATA.source}
              </p>
            </ExpandableSectionContent>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <figure>
              <div
                data-part-frame
                className="relative aspect-[1282/715] w-full overflow-hidden border border-border-dark bg-deep-forest"
              >
                <Image
                  src={primary.src}
                  alt={primary.alt}
                  width={primary.width}
                  height={primary.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
                />
              </div>
              <figcaption className="mt-3 flex flex-col gap-1 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75">
                <span className="font-medium text-flag-white">
                  {primary.title} · {primary.date}
                </span>
                <span>{primary.caption}</span>
                <a
                  href={primary.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                >
                  <span>{primary.attribution}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </figcaption>
            </figure>

            <figure>
              <div
                data-part-frame
                className="relative aspect-[7/5] w-full overflow-hidden border border-border-dark bg-deep-forest"
              >
                <Image
                  src={secondary.src}
                  alt={secondary.alt}
                  width={secondary.width}
                  height={secondary.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-center grayscale contrast-[1.07]"
                />
              </div>
              <figcaption className="mt-3 flex flex-col gap-1 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75">
                <span className="font-medium text-flag-white">
                  {secondary.title} · {secondary.date}
                </span>
                <span>{secondary.caption}</span>
                <a
                  href={secondary.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 text-[10px] tracking-[0.14em] text-heritage-gold uppercase hover:underline"
                >
                  <span>{secondary.attribution}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
