"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE_BRAND } from "@/content/jinnah-homepage";
import type { NavItem } from "@/types/heritage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function SiteFooter() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    if (item.route) {
      if (pathname === item.route) {
        event.preventDefault();
        scrollTo(0);
      }
      return;
    }

    if (pathname === "/") {
      event.preventDefault();
      if (item.href === "/") {
        scrollTo(0);
      } else {
        const hashIndex = item.href.indexOf("#");
        const target =
          hashIndex !== -1 ? item.href.slice(hashIndex) : `#${item.sectionId}`;
        scrollTo(target, -72);
      }
    }
  };

  return (
    <footer className="border-t border-border-dark bg-midnight-emerald py-14 text-heritage-ivory/80 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-border-dark pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.14em] text-flag-white">
              {SITE_BRAND.name}
            </p>
            <p className="mt-2 text-[11px] font-medium tracking-[0.22em] text-heritage-gold uppercase">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted-grey sm:text-sm">
              A digital historical tribute preserving the documented life,
              constitutional struggle, speeches, and archival photography of
              Quaid-e-Azam Muhammad Ali Jinnah.
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
              Sections &amp; Pages
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className="text-heritage-ivory/75 transition-colors hover:text-heritage-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase">
              Historical Sources
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted-grey">
              <li>National Assembly of Pakistan Official Transcripts</li>
              <li>Press Information Department of Pakistan</li>
              <li>Imperial War Museum / Army Film &amp; Photographic Unit</li>
              <li>Wikimedia Commons Public Domain Archives</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[11px] tracking-[0.16em] text-muted-grey uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_BRAND.name} · Digital Heritage Archive</p>
          <p>
            All archival imagery &amp; quotations strictly verified &amp;
            attributed
          </p>
        </div>
      </div>
    </footer>
  );
}
