"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { Archive, ArrowRight, ExternalLink } from "lucide-react";
import { MOVEMENT_PERSONALITIES } from "@/content/jinnah-movement";
import { cn } from "@/lib/utils";
import { ExpandableSectionContent } from "@/components/shared/ExpandableSectionContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MovementPersonalities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>(
    MOVEMENT_PERSONALITIES[0].id,
  );

  const selectedPerson =
    MOVEMENT_PERSONALITIES.find((p) => p.id === selectedId) ??
    MOVEMENT_PERSONALITIES[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pers-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="personalities"
      ref={sectionRef}
      aria-labelledby="personalities-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-pers-reveal
          className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-5"
        >
          <span className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
            09 / Key Historical Personalities
          </span>
          <span className="text-[11px] tracking-[0.18em] text-slate-ink/65 uppercase">
            Distinct Contributions · 1817 — 1973
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="personalities-heading"
              data-pers-reveal
              className="font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium tracking-[-0.02em] leading-[0.98] text-slate-ink"
            >
              VOICES &amp; ARCHITECTS OF THE MOVEMENT
            </h2>
          </div>
          <p
            data-pers-reveal
            className="text-sm leading-relaxed text-slate-ink/80 sm:text-base lg:col-span-5"
          >
            From nineteenth-century educational reformers to twentieth-century
            constitutionalists, poets, provincial premiers, and women organizers,
            each figure shaped a distinct dimension of the historical arc.
          </p>
        </div>

        {/* Interactive Portrait Roster + Featured Dossier */}
        <div
          data-pers-reveal
          className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Roster List */}
          <div
            role="tablist"
            aria-label="Personalities of the Pakistan Movement"
            className="divide-y divide-border-light border-y border-border-light lg:col-span-5"
          >
            {MOVEMENT_PERSONALITIES.map((person, index) => {
              const selected = person.id === selectedPerson.id;
              return (
                <button
                  key={person.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(person.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors",
                    selected
                      ? "bg-pakistan-green text-flag-white"
                      : "hover:bg-white/60",
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.18em] uppercase">
                      <span
                        className={
                          selected ? "text-heritage-gold" : "text-pakistan-green"
                        }
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={
                          selected
                            ? "text-heritage-ivory/75"
                            : "text-slate-ink/60"
                        }
                      >
                        {person.dates}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-2xl font-medium leading-tight">
                      {person.name}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 truncate text-xs",
                        selected ? "text-heritage-ivory/80" : "text-slate-ink/68",
                      )}
                    >
                      {person.role}
                    </p>
                  </div>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      selected
                        ? "translate-x-0.5 text-heritage-gold"
                        : "text-slate-ink/40",
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Profile Stage */}
          <div className="border border-border-light bg-white/65 p-6 sm:p-9 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedPerson.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start"
              >
                <div className="sm:col-span-5">
                  {selectedPerson.image ? (
                    <figure>
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-border-light bg-slate-ink/10">
                        <Image
                          src={selectedPerson.image.src}
                          alt={selectedPerson.image.alt}
                          width={selectedPerson.image.width}
                          height={selectedPerson.image.height}
                          sizes="(max-width: 768px) 90vw, 240px"
                          className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                        />
                      </div>
                      <figcaption className="mt-2.5 text-[11px] text-slate-ink/70">
                        <a
                          href={selectedPerson.image.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-pakistan-green hover:underline"
                        >
                          <span>{selectedPerson.image.attribution}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="flex aspect-[3/4] flex-col justify-between border border-border-light bg-heritage-ivory p-5 text-slate-ink">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-pakistan-green uppercase">
                        <Archive className="h-3.5 w-3.5" />
                        <span>Portrait Pending</span>
                      </span>
                      <div>
                        <p className="font-display text-2xl font-medium">
                          {selectedPerson.name}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-ink/75">
                          {selectedPerson.placeholderNote}
                        </p>
                      </div>
                      <span className="text-[10px] tracking-[0.14em] text-slate-ink/55 uppercase">
                        {selectedPerson.dates}
                      </span>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-7">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                    {selectedPerson.dates}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-medium text-slate-ink sm:text-4xl">
                    {selectedPerson.name}
                  </h3>
                  <p className="mt-1 font-display text-lg italic text-pakistan-green">
                    {selectedPerson.role}
                  </p>

                  <ExpandableSectionContent
                    controlClassName="text-pakistan-green"
                    className="mt-5 space-y-4 text-sm leading-relaxed text-slate-ink/84 sm:text-base"
                  >
                    <p>{selectedPerson.contribution}</p>
                    <p>{selectedPerson.biographyNote}</p>
                  </ExpandableSectionContent>

                  <div className="mt-6 border-t border-border-light pt-4">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
                      Key Historical Milestones
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {selectedPerson.keyEvents.map((ev) => (
                        <li
                          key={ev}
                          className="border border-border-light bg-heritage-ivory px-3 py-1 text-xs font-medium text-slate-ink"
                        >
                          {ev}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-light pt-4 text-xs">
                    <span className="text-slate-ink/65">
                      Source: {selectedPerson.source}
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      {selectedPerson.internalHref && (
                        <Link
                          href={selectedPerson.internalHref}
                          className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-pakistan-green uppercase hover:underline"
                        >
                          <span>Read Biography</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link
                        href="/gallery#personalities"
                        className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-slate-ink uppercase hover:text-pakistan-green hover:underline"
                      >
                        <span>Full People &amp; Photos</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
