import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { MovementHero } from "@/components/movement/MovementHero";
import { HistoricalBackground } from "@/components/movement/HistoricalBackground";
import { MuslimLeagueSection } from "@/components/movement/MuslimLeagueSection";
import { LucknowNehruSection } from "@/components/movement/LucknowNehruSection";
import { FourteenPointsSection } from "@/components/movement/FourteenPointsSection";
import { AllahabadAddressSection } from "@/components/movement/AllahabadAddressSection";
import { LahoreResolutionSection } from "@/components/movement/LahoreResolutionSection";
import { HistoricalNegotiations } from "@/components/movement/HistoricalNegotiations";
import { PartitionIndependenceSection } from "@/components/movement/PartitionIndependenceSection";
import { MovementPersonalities } from "@/components/movement/MovementPersonalities";
import { HistoricalDocuments } from "@/components/movement/HistoricalDocuments";
import { MovementClosing } from "@/components/movement/MovementClosing";
import { MovementProgress } from "@/components/movement/MovementProgress";

export const metadata: Metadata = {
  title: "The Journey Towards Pakistan — Pakistan Movement | THE WORLD OF JINNAH",
  description:
    "Explore the historical journey of the Pakistan Movement (1906–1947): All-India Muslim League, Lucknow Pact, Nehru Report, Jinnah's Fourteen Points, Allahabad Address, Lahore Resolution, Cabinet Mission, and Independence.",
};

export default function MovementPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <a
        href="#movement-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
      >
        Skip to Pakistan Movement content
      </a>

      <Navbar />
      <MovementProgress />

      <main id="movement-main" className="flex-1">
        <MovementHero />
        <HistoricalBackground />
        <MuslimLeagueSection />
        <LucknowNehruSection />
        <FourteenPointsSection />
        <AllahabadAddressSection />
        <LahoreResolutionSection />
        <HistoricalNegotiations />
        <PartitionIndependenceSection />
        <MovementPersonalities />
        <HistoricalDocuments />
        <MovementClosing />
      </main>

      <SiteFooter />
    </div>
  );
}
