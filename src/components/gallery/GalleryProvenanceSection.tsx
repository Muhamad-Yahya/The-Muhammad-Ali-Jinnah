"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { EXHIBITION_PHOTOGRAPHS } from "@/content/photographs";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROVENANCE_STANDARDS = [
  {
    status: "Verified Photograph",
    detail:
      "Original historical photograph with documented event, approximate or exact date, and established archive attribution.",
  },
  {
    status: "Approximate Date",
    detail:
      "Authentic archival portrait or historical photograph where exact day or studio session date is unrecorded and noted transparently.",
  },
  {
    status: "Later Reproduction",
    detail:
      "Archival reprint, painted portrait photograph, press clipping, or modern heritage-site view clearly distinguished from contemporaneous plates.",
  },
  {
    status: "Archival Document",
    detail:
      "Primary manuscript, handwritten reply, or documentary scan presented alongside date and catalogue caveats.",
  },
] as const;

export function GalleryProvenanceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-prov-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.8,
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
      id="provenance"
      ref={sectionRef}
      aria-labelledby="provenance-heading"
      className="bg-heritage-ivory py-24 text-slate-ink sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div
          data-prov-reveal
          className="flex flex-col gap-5 border-b border-border-light pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-pakistan-green uppercase">
              04 / Sources &amp; Archival Credits
            </p>
            <h2
              id="provenance-heading"
              className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.55rem)] font-medium leading-[0.98] text-slate-ink"
            >
              PRESERVED WITH PROVENANCE.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-ink/80">
            Every photograph in this exhibition carries its archive source,
            date precision, licensing status, and direct catalogue reference.
            Unknown photographers or uncertain dates are explicitly noted.
          </p>
        </div>

        {/* Verification Standards */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-border-light border-y border-border-light md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
          {PROVENANCE_STANDARDS.map((item) => (
            <div
              key={item.status}
              data-prov-reveal
              className="py-7 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-pakistan-green uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{item.status}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-ink/82">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Complete Archival Credit Table */}
        <div className="mt-14 overflow-x-auto border border-border-light bg-white/65">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border-light bg-pakistan-green text-[10px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
                <th className="px-4 py-3.5">Plate</th>
                <th className="px-4 py-3.5">Date / Period</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Archive / Photographer</th>
                <th className="px-4 py-3.5">License</th>
                <th className="px-4 py-3.5 text-right">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {EXHIBITION_PHOTOGRAPHS.map((photo) => (
                <tr key={photo.id} className="hover:bg-heritage-ivory/60">
                  <td className="px-4 py-3 font-medium text-slate-ink">
                    {photo.title}
                  </td>
                  <td className="px-4 py-3 text-slate-ink/75">{photo.date}</td>
                  <td className="px-4 py-3">
                    <span className="border border-pakistan-green/35 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-pakistan-green uppercase">
                      {photo.verificationStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-ink/80">
                    <span className="block">{photo.archiveName}</span>
                    <span className="text-xs text-slate-ink/60">
                      {photo.photographer}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-ink/75">
                    {photo.license}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <a
                      href={photo.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-pakistan-green uppercase hover:underline"
                    >
                      <span>Link</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Closing Cross-Links */}
        <div
          data-prov-reveal
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border-light pt-10 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-pakistan-green uppercase">
              Continue the Journey
            </p>
            <p className="mt-1 font-display text-2xl text-slate-ink sm:text-3xl">
              Pair these portraits with Jinnah&apos;s biography and speeches.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/biography"
              className="group inline-flex items-center gap-2.5 border border-pakistan-green bg-pakistan-green px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-flag-white uppercase transition-colors hover:bg-midnight-emerald"
            >
              <span>Read Biography</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/speeches"
              className="group inline-flex items-center gap-2.5 border border-pakistan-green px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-pakistan-green uppercase transition-colors hover:bg-pakistan-green hover:text-flag-white"
            >
              <span>Speeches &amp; Quotes</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
