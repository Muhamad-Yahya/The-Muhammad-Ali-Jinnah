import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SpeechesHero } from "@/components/speeches/SpeechesHero";
import { SpeechesCityMap } from "@/components/speeches/SpeechesCityMap";
import { FeaturedSpeechCenterpiece } from "@/components/speeches/FeaturedSpeechCenterpiece";
import { SpeechesQuotationsArchive } from "@/components/speeches/SpeechesQuotationsArchive";
import { SpeechesSourcesDirectory } from "@/components/speeches/SpeechesSourcesDirectory";

export const metadata: Metadata = {
  title: "Speeches & Quotations | The Words That Shaped a Nation | THE WORLD OF JINNAH",
  description:
    "Explore the verified speeches, 11 August 1947 Constituent Assembly address, official transcripts, and authenticated quotations of Quaid-e-Azam Muhammad Ali Jinnah.",
};

export default function SpeechesPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <a
        href="#speeches-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
      >
        Skip to Speeches &amp; Quotations archive
      </a>

      <Navbar />

      <main id="speeches-main" className="flex-1">
        <SpeechesHero />
        <SpeechesCityMap />
        <FeaturedSpeechCenterpiece />
        <SpeechesQuotationsArchive />
        <SpeechesSourcesDirectory />
      </main>

      <SiteFooter />
    </div>
  );
}
