"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ExternalLink } from "lucide-react";
import { ALLAHABAD_ADDRESS_DATA } from "@/content/jinnah-movement";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AllahabadAddressSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { image } = ALLAHABAD_ADDRESS_DATA;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-iqbal-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });

        gsap.from("[data-iqbal-frame]", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.15,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: "[data-iqbal-frame]",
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
      id="allahabad-address"
      ref={sectionRef}
      aria-labelledby="allahabad-heading"
      className="relative overflow-hidden bg-midnight-emerald py-24 text-flag-white sm:py-32"
    >
      <div
        className="archival-grain pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-iqbal-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
            {ALLAHABAD_ADDRESS_DATA.index}
          </span>
          <span className="text-[11px] tracking-[0.18em] text-muted-gold uppercase">
            Presidential Address by {ALLAHABAD_ADDRESS_DATA.speaker}
          </span>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Portrait of Allama Iqbal */}
          <figure className="lg:col-span-5">
            <div
              data-iqbal-frame
              className="relative aspect-[1491/2136] w-full max-w-[440px] overflow-hidden border border-border-dark bg-deep-forest"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 92vw, 440px"
                className="h-full w-full object-cover object-top grayscale contrast-[1.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-emerald/80 via-transparent to-transparent"
              />
            </div>
            <figcaption
              data-iqbal-reveal
              className="mt-3.5 flex max-w-[440px] flex-col gap-1 border-t border-border-dark pt-3 text-xs text-heritage-ivory/75"
            >
              <div className="flex items-baseline justify-between gap-2 font-medium text-flag-white">
                <span>{image.title}</span>
                <span className="text-[11px] tracking-[0.18em] text-heritage-gold uppercase">
                  {image.date}
                </span>
              </div>
              <p className="leading-relaxed">{image.caption}</p>
              <a
                href={image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 inline-flex w-fit items-center gap-1.5 text-[11px] tracking-[0.12em] text-heritage-gold uppercase hover:underline"
              >
                <span>{image.attribution}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </figcaption>
          </figure>

          {/* Address Excerpt & Context */}
          <div className="lg:col-span-7">
            <p
              data-iqbal-reveal
              className="text-[11px] font-semibold tracking-[0.22em] text-heritage-gold uppercase"
            >
              {ALLAHABAD_ADDRESS_DATA.location}
            </p>
            <h2
              id="allahabad-heading"
              data-iqbal-reveal
              className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98] text-flag-white"
            >
              {ALLAHABAD_ADDRESS_DATA.title}
            </h2>
            <p
              data-iqbal-reveal
              className="mt-5 font-display text-xl leading-snug italic text-heritage-ivory/90 sm:text-2xl"
            >
              {ALLAHABAD_ADDRESS_DATA.lead}
            </p>

            <blockquote
              data-iqbal-reveal
              className="mt-8 border-l-2 border-heritage-gold bg-deep-forest/65 p-6 sm:p-8"
            >
              <p className="font-display text-xl leading-relaxed text-flag-white sm:text-2xl">
                &ldquo;{ALLAHABAD_ADDRESS_DATA.excerpt}&rdquo;
              </p>
              <footer className="mt-4 text-[11px] tracking-[0.18em] text-heritage-gold uppercase">
                Allama Muhammad Iqbal · {ALLAHABAD_ADDRESS_DATA.date}
              </footer>
            </blockquote>

            <div
              data-iqbal-reveal
              className="mt-7"
            >
              <ExpandableSectionContent
                controlClassName="text-heritage-gold"
                className="space-y-4 border border-border-dark bg-deep-forest/40 p-6 text-sm leading-relaxed text-heritage-ivory/82 sm:text-base"
              >
                <p className="text-[10px] font-semibold tracking-[0.22em] text-heritage-gold uppercase">
                  Historical Distinction &amp; Scholarship Note
                </p>
                {ALLAHABAD_ADDRESS_DATA.contextParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p className="pt-1 text-[11px] tracking-[0.14em] text-muted-grey uppercase">
                  Source: {ALLAHABAD_ADDRESS_DATA.source}
                </p>
              </ExpandableSectionContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
