import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { TimelineHero } from "@/components/timeline/TimelineHero";
import { HistoricalTimeline } from "@/components/timeline/HistoricalTimeline";
import { TimelineClosing } from "@/components/timeline/TimelineClosing";

export const metadata: Metadata = {
  title: "1876–1948: Interactive Historical Timeline | THE WORLD OF JINNAH",
  description:
    "Explore the interactive chronological timeline of Quaid-e-Azam Muhammad Ali Jinnah (1876–1948): personal milestones, constitutional leadership, and the Pakistan Movement.",
};

export default function TimelinePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <a
        href="#timeline-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
      >
        Skip to historical timeline
      </a>

      <Navbar />

      <main id="timeline-main" className="flex-1">
        <TimelineHero />
        <HistoricalTimeline />
        <TimelineClosing />
      </main>

      <SiteFooter />
    </div>
  );
}
