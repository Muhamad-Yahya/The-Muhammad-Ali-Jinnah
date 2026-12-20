import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { PeoplePhotographsExhibition } from "@/components/gallery/PeoplePhotographsExhibition";
import { GalleryProvenanceSection } from "@/components/gallery/GalleryProvenanceSection";

export const metadata: Metadata = {
  title:
    "People & Photographs | The People. The Moments. The Legacy. | THE WORLD OF JINNAH",
  description:
    "Explore the unified historical photography exhibition and personalities archive of THE WORLD OF JINNAH: authentic portraits, verified archival plates, provenance records, and connections to Pakistan's founding.",
};

export default function GalleryPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <a
        href="#gallery-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
      >
        Skip to People &amp; Photographs exhibition
      </a>

      <Navbar />

      <main id="gallery-main" className="flex-1">
        <GalleryHero />
        <PeoplePhotographsExhibition />
        <GalleryProvenanceSection />
      </main>

      <SiteFooter />
    </div>
  );
}
