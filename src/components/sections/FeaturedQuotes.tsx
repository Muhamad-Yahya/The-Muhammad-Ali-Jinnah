"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, ExternalLink } from "lucide-react";
import { VERIFIED_QUOTES } from "@/content/jinnah-homepage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FeaturedQuotes() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { scrollTo } = useSmoothScroll();

  const activeQuote = VERIFIED_QUOTES[activeIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-quotes-reveal]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleCopy = async () => {
    const formatted = `"${activeQuote.excerpt}" — Muhammad Ali Jinnah, ${activeQuote.speechTitle} (${activeQuote.date}, ${activeQuote.location})`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(activeQuote.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section
      id="speeches"
      ref={sectionRef}
      aria-labelledby="quotes-heading"
      className="relative overflow-hidden bg-pakistan-green py-24 text-flag-white sm:py-32 lg:py-36"
    >
      {/* Subtle atmospheric shift from Pakistan Green to Midnight Emerald */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 22% 30%, rgba(11, 43, 26, 0.45) 0%, rgba(1, 65, 28, 0.9) 48%, rgba(7, 27, 18, 0.98) 100%)",
        }}
      />
      <div className="archival-grain pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div
          data-quotes-reveal
          className="flex flex-col gap-5 border-b border-border-dark pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-heritage-gold uppercase">
              04 / Speeches &amp; Words That Endure
            </p>
            <h2
              id="quotes-heading"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.85rem)] font-medium leading-[0.98] text-flag-white"
            >
              WORDS THAT BUILT A NATION
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-heritage-ivory/80">
            Authenticated verbatim excerpts from Quaid-e-Azam&apos;s historic
            addresses, preserved with exact dates, venues, and archival sources.
          </p>
        </div>

        {/* Main Editorial Speech & Quote Stage */}
        <div
          id="quotes"
          className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Speech Selector Index */}
          <div
            data-quotes-reveal
            className="flex flex-col border-t border-border-dark lg:col-span-4"
            role="tablist"
            aria-label="Verified Historical Speeches and Quotations"
          >
            {VERIFIED_QUOTES.map((quote, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={quote.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex flex-col items-start border-b border-border-dark py-5 pr-4 text-left transition-colors duration-200",
                    selected
                      ? "border-l-2 border-l-heritage-gold bg-midnight-emerald/45 pl-5"
                      : "pl-3 hover:bg-midnight-emerald/25",
                  )}
                >
                  <div className="flex w-full items-center justify-between text-[11px] tracking-[0.2em] uppercase">
                    <span
                      className={cn(
                        selected ? "text-heritage-gold" : "text-muted-gold",
                      )}
                    >
                      0{idx + 1} · {quote.date}
                    </span>
                    <span className="text-heritage-ivory/60">
                      {quote.location}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "mt-2 font-display text-xl leading-snug transition-colors sm:text-2xl",
                      selected
                        ? "text-flag-white"
                        : "text-heritage-ivory/75 group-hover:text-flag-white",
                    )}
                  >
                    {quote.speechTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Oversized Quotation Stage */}
          <div
            data-quotes-reveal
            className="flex flex-col justify-between lg:col-span-8 lg:pl-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Oversized Editorial Quotation Mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none block font-accent text-[5.5rem] leading-[0.6] text-heritage-gold/45 select-none sm:text-[7rem]"
                >
                  &ldquo;
                </span>

                <blockquote className="mt-4">
                  <p className="font-display text-[clamp(1.75rem,3.3vw,3.15rem)] font-normal leading-[1.22] tracking-[-0.01em] text-flag-white">
                    &ldquo;{activeQuote.excerpt}&rdquo;
                  </p>
                </blockquote>

                <div className="mt-8 h-px w-24 bg-heritage-gold/75" aria-hidden="true" />

                <footer className="mt-6 space-y-3">
                  <div>
                    <p className="font-accent text-xl text-heritage-ivory sm:text-2xl">
                      Muhammad Ali Jinnah
                    </p>
                    <p className="mt-1 text-xs tracking-[0.18em] text-heritage-gold uppercase">
                      {activeQuote.speechTitle} · {activeQuote.date} ·{" "}
                      {activeQuote.location}
                    </p>
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-heritage-ivory/78">
                    {activeQuote.context}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 border border-border-dark bg-midnight-emerald/60 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors hover:border-heritage-gold hover:text-heritage-gold"
                    >
                      {copiedId === activeQuote.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-heritage-gold" />
                          <span>Citation Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-heritage-gold" />
                          <span>Copy Quoted Excerpt</span>
                        </>
                      )}
                    </button>

                    <a
                      href={activeQuote.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-muted-gold uppercase transition-colors hover:text-heritage-gold"
                    >
                      <span>{activeQuote.source}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </footer>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-dark pt-7">
              <Link
                href="/speeches"
                className="group inline-flex items-center gap-2.5 border border-heritage-gold/65 px-5 py-2.5 text-xs font-semibold tracking-[0.2em] text-heritage-gold uppercase transition-colors hover:bg-heritage-gold hover:text-midnight-emerald"
              >
                <span>Open Full Speeches &amp; Quotes Archive</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#gallery", -72);
                }}
                className="group inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-heritage-ivory/80 uppercase transition-colors hover:text-heritage-gold"
              >
                <span>View History in Frames</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
