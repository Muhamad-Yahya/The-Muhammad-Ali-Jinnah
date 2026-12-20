"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  HISTORICAL_MOMENTS,
  SITE_BRAND,
  VERIFIED_STATISTICS,
} from "@/content/jinnah-homepage";
import { BIOGRAPHY_CHAPTERS } from "@/content/jinnah-biography";
import { TIMELINE_MILESTONES } from "@/content/jinnah-timeline";
import { ARCHIVAL_DOCUMENTS } from "@/content/jinnah-movement";
import {
  ARCHIVED_SPEECHES,
  CURATED_QUOTATIONS,
  FEATURED_AUG_11_SPEECH,
} from "@/content/jinnah-speeches";
import { EXHIBITION_PERSONALITIES } from "@/content/personalities";
import { EXHIBITION_PHOTOGRAPHS } from "@/content/photographs";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface ArchiveEntry {
  id: string;
  category:
    | "Biography"
    | "Timeline"
    | "Pakistan Movement"
    | "Moments"
    | "Milestones"
    | "Speeches & Quotes"
    | "People & Photos";
  date: string;
  title: string;
  subtitle: string;
  targetRoute: "/" | "/biography" | "/timeline" | "/movement" | "/speeches" | "/gallery";
  targetHash: string;
}

interface ArchiveExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ArchiveExplorer({ isOpen, onClose }: ArchiveExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const inputRef = useRef<HTMLInputElement>(null);
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();

  const entries = useMemo<ArchiveEntry[]>(() => {
    const bioEntries: ArchiveEntry[] = BIOGRAPHY_CHAPTERS.map((ch) => ({
      id: `bio-${ch.id}`,
      category: "Biography",
      date: ch.period,
      title: `Chapter ${ch.number} — ${ch.title}`,
      subtitle: `${ch.location} — ${ch.lead}`,
      targetRoute: "/biography",
      targetHash: `#${ch.id}`,
    }));

    const momentEntries: ArchiveEntry[] = HISTORICAL_MOMENTS.map((m) => ({
      id: `moment-${m.id}`,
      category: "Moments",
      date: m.period,
      title: m.title,
      subtitle: `${m.location} — ${m.summary}`,
      targetRoute: "/",
      targetHash: m.anchorId ? `#${m.anchorId}` : `#moment-${m.id}`,
    }));

    const statEntries: ArchiveEntry[] = VERIFIED_STATISTICS.map((s) => ({
      id: `stat-${s.id}`,
      category: "Milestones",
      date: s.subDate,
      title: s.label,
      subtitle: s.detail,
      targetRoute: "/",
      targetHash: "#verified-milestones",
    }));

    const speechEntries: ArchiveEntry[] = [
      FEATURED_AUG_11_SPEECH,
      ...ARCHIVED_SPEECHES,
    ].map((sp) => ({
      id: `sp-${sp.id}`,
      category: "Speeches & Quotes",
      date: sp.date,
      title: sp.title,
      subtitle: `${sp.location} — "${sp.excerpt}"`,
      targetRoute: "/speeches",
      targetHash:
        sp.id === FEATURED_AUG_11_SPEECH.id
          ? "#featured-11-august"
          : "#speeches-archive",
    }));

    const quoteEntries: ArchiveEntry[] = CURATED_QUOTATIONS.slice(0, 6).map(
      (q) => ({
        id: `quote-${q.id}`,
        category: "Speeches & Quotes",
        date: q.date,
        title: `${q.category} — ${q.occasion}`,
        subtitle: `"${q.text}"`,
        targetRoute: "/speeches",
        targetHash: "#quotes",
      }),
    );

    const peopleEntries: ArchiveEntry[] = EXHIBITION_PERSONALITIES.map((p) => ({
      id: `person-${p.id}`,
      category: "People & Photos",
      date: p.dates,
      title: p.name,
      subtitle: `${p.role} — ${p.intro}`,
      targetRoute: "/gallery",
      targetHash: "#personalities",
    }));

    const galleryEntries: ArchiveEntry[] = EXHIBITION_PHOTOGRAPHS.map((g) => ({
      id: `plate-${g.id}`,
      category: "People & Photos",
      date: g.date,
      title: g.title,
      subtitle: `${g.archiveName} — ${g.caption}`,
      targetRoute: "/gallery",
      targetHash: "#photographs",
    }));

    const timelineEntries: ArchiveEntry[] = TIMELINE_MILESTONES.map((tl) => ({
      id: `tl-${tl.id}`,
      category: "Timeline",
      date: tl.dateLabel,
      title: `${tl.year} — ${tl.title}`,
      subtitle: `${tl.category} · ${tl.summary}`,
      targetRoute: "/timeline",
      targetHash: `#${tl.id}`,
    }));

    const movementEntries: ArchiveEntry[] = ARCHIVAL_DOCUMENTS.map((doc) => ({
      id: `mv-${doc.id}`,
      category: "Pakistan Movement",
      date: doc.date,
      title: doc.title,
      subtitle: `${doc.category} · ${doc.shortDescription}`,
      targetRoute: "/movement",
      targetHash: "#historical-documents",
    }));

    return [
      ...bioEntries,
      ...timelineEntries,
      ...movementEntries,
      ...speechEntries,
      ...quoteEntries,
      ...peopleEntries,
      ...galleryEntries,
      ...momentEntries,
      ...statEntries,
    ];
  }, []);

  const categories = [
    "All",
    "Biography",
    "Timeline",
    "Pakistan Movement",
    "Speeches & Quotes",
    "People & Photos",
    "Moments",
    "Milestones",
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory =
        activeCategory === "All" || entry.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.date.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [entries, query, activeCategory]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNavigate = (entry: ArchiveEntry) => {
    onClose();
    if (pathname === entry.targetRoute) {
      window.setTimeout(() => {
        scrollTo(entry.targetHash, -88);
      }, 120);
    } else {
      router.push(`${entry.targetRoute}${entry.targetHash}`);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Explore the Historical Archive"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-midnight-emerald/92 px-4 pt-16 pb-10 backdrop-blur-md sm:px-6 sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] w-full max-w-4xl flex-col overflow-hidden border border-border-dark bg-deep-forest shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-dark px-6 py-4 sm:px-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-heritage-gold uppercase">
                  {SITE_BRAND.name} · Archive Index
                </p>
                <p className="mt-0.5 text-xs text-muted-grey">
                  Jump directly to biography chapters, moments, dates, speeches,
                  and archival plates
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Archive Index"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-dark text-heritage-ivory transition-colors hover:border-heritage-gold hover:text-heritage-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-border-dark px-6 py-4 sm:px-8">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-0 h-4 w-4 text-heritage-gold" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by year, city, chapter, or event (e.g. 1940, Lincoln, Lahore, Ziarat)..."
                  aria-label="Search historical archive"
                  className="w-full bg-transparent py-2 pl-7 pr-4 text-sm text-flag-white placeholder:text-muted-grey focus:outline-none sm:text-base"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`border px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                        active
                          ? "border-heritage-gold bg-heritage-gold font-semibold text-midnight-emerald"
                          : "border-border-dark text-heritage-ivory/80 hover:border-muted-gold hover:text-flag-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 sm:px-8">
              {filtered.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-display text-2xl text-heritage-ivory">
                    No matching archival entries found.
                  </p>
                  <p className="mt-2 text-sm text-muted-grey">
                    Try searching for 1940, 1947, Karachi, Lahore, or Lincoln.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-border-dark">
                  {filtered.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(entry)}
                        className="-mx-2 flex w-full items-start justify-between gap-4 px-2 py-4 text-left transition-colors hover:bg-midnight-emerald/40"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] tracking-[0.18em] uppercase">
                            <span className="text-heritage-gold">
                              {entry.category}
                            </span>
                            <span className="text-muted-grey">/</span>
                            <span className="text-heritage-ivory/75">
                              {entry.date}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-xl font-medium text-flag-white transition-colors group-hover:text-heritage-gold sm:text-2xl">
                            {entry.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-heritage-ivory/70 sm:text-sm">
                            {entry.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-grey transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-heritage-gold" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
