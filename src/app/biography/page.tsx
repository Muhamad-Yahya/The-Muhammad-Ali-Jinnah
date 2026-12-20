import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/Navbar";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { BiographyHero } from "@/components/biography/BiographyHero";
import { BiographyExperience } from "@/components/biography/BiographyExperience";
import { BiographyClosing } from "@/components/biography/BiographyClosing";

export const metadata: Metadata = {
  title: "The Man Behind the Nation | Biography | THE WORLD OF JINNAH",
  description:
    "Explore the chronological biography of Quaid-e-Azam Muhammad Ali Jinnah (1876–1948): from Karachi and Lincoln's Inn to the Bombay Bar, constitutional leadership, the Pakistan Movement, and his service as Pakistan's first Governor-General.",
};

export default function BiographyPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-midnight-emerald">
      <a
        href="#biography-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-heritage-gold focus:bg-midnight-emerald focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-[0.18em] focus:text-heritage-gold focus:uppercase"
      >
        Skip to biography content
      </a>

      <Navbar />

      <main id="biography-main" className="flex-1">
        <BiographyHero />
        <BiographyExperience />
        <BiographyClosing />
      </main>

      <SiteFooter />
    </div>
  );
}
