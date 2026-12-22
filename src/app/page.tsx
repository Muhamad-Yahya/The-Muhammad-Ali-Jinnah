import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { HeroSection } from "@/components/hero/HeroSection";
import { BiographyPrelude } from "@/components/sections/BiographyPrelude";
import { FeaturedMoments } from "@/components/sections/FeaturedMoments";
import { HistoricalStatistics } from "@/components/sections/HistoricalStatistics";
import { FeaturedQuotes } from "@/components/sections/FeaturedQuotes";
import { ArchivalGalleryPreview } from "@/components/sections/ArchivalGalleryPreview";
import { LegacySection } from "@/components/sections/LegacySection";
import { HomeSectionIndicator } from "@/components/navigation/HomeSectionIndicator";
import { PakistanMapIntro } from "@/components/intro/PakistanMapIntro";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <PakistanMapIntro />
      <div id="home-content">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
        >
          Skip to main content
        </a>

        <Navbar />
        <HomeSectionIndicator />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <BiographyPrelude />
          <FeaturedMoments />
          <HistoricalStatistics />
          <FeaturedQuotes />
          <ArchivalGalleryPreview />
          <LegacySection />
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
