import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Serif_Display,
  Manrope,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE WORLD OF JINNAH — Discover the Man. Explore the Legacy.",
  description:
    "An immersive digital heritage experience dedicated to the life, constitutional vision, leadership, and enduring legacy of Quaid-e-Azam Muhammad Ali Jinnah, Founder of Pakistan.",
  keywords: [
    "Muhammad Ali Jinnah",
    "Quaid-e-Azam",
    "THE WORLD OF JINNAH",
    "Founder of Pakistan",
    "Pakistan Movement",
    "11 August 1947",
    "Lahore Resolution",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${dmSerifDisplay.variable} antialiased`}
    >
      <body className="min-h-screen bg-midnight-emerald font-sans text-flag-white selection:bg-heritage-gold selection:text-midnight-emerald">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
