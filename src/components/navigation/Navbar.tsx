"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Compass, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_BRAND } from "@/content/jinnah-homepage";
import type { NavItem } from "@/types/heritage";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ArchiveExplorer } from "@/components/navigation/ArchiveExplorer";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      if (pathname !== "/") {
        setActiveSection(
          pathname === "/biography"
            ? "biography"
            : pathname === "/timeline"
              ? "timeline"
              : pathname === "/movement"
                ? "movement"
                : pathname === "/speeches"
                  ? "speeches"
                  : pathname === "/gallery"
                    ? "gallery"
                    : "",
        );
        return;
      }

      const offset = 160;
      let current = "hero";
      for (const item of NAV_ITEMS) {
        if (item.route) continue;
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.sectionId;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    setMobileOpen(false);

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

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.route) return pathname === item.route;
    if (pathname !== "/") return false;
    return activeSection === item.sectionId;
  };

  return (
    <>
      <header
        data-hero-nav
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          scrolled
            ? "border-b border-border-dark bg-midnight-emerald/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-midnight-emerald/85 via-midnight-emerald/40 to-transparent",
        )}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Identity */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollTo(0);
              }
            }}
            className="group flex items-center gap-3 text-left"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center border border-heritage-gold/45 bg-pakistan-green/50 transition-colors duration-200 group-hover:border-heritage-gold"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-heritage-gold"
                fill="currentColor"
              >
                <path d="M13.6 4.4a7.7 7.7 0 1 0 6.1 12.4A6.3 6.3 0 1 1 13.6 4.4Z" />
                <path d="m17.5 6.8.7 1.6 1.7.2-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2.7-1.6Z" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-display text-base font-semibold tracking-[0.14em] text-flag-white sm:text-lg">
                {SITE_BRAND.name}
              </span>
              <span className="hidden text-[9px] font-medium tracking-[0.26em] text-muted-gold uppercase sm:block">
                Digital Heritage Archive
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className={cn(
                    "relative py-1.5 text-[13px] font-medium tracking-[0.06em] transition-colors duration-200",
                    isActive
                      ? "text-flag-white"
                      : "text-heritage-ivory/75 hover:text-flag-white",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-heritage-gold transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Compact Desktop/Tablet Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setExplorerOpen(true)}
              className="group inline-flex items-center gap-2 border border-heritage-gold/55 bg-pakistan-green/45 px-3.5 py-2 text-[11px] font-semibold tracking-[0.18em] text-heritage-ivory uppercase transition-colors duration-200 hover:border-heritage-gold hover:bg-heritage-gold hover:text-midnight-emerald sm:px-4"
            >
              <Compass className="h-3.5 w-3.5 text-heritage-gold transition-colors group-hover:text-midnight-emerald" />
              <span>Explore</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-border-dark bg-midnight-emerald/70 text-flag-white transition-colors hover:border-heritage-gold hover:text-heritage-gold xl:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Editorial Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-midnight-emerald px-6 py-6 sm:px-10"
          >
            <div className="archival-grain fixed inset-0" aria-hidden="true" />

            <div className="relative z-10 flex items-center justify-between border-b border-border-dark pb-4">
              <span className="font-display text-lg font-semibold tracking-[0.14em] text-flag-white">
                {SITE_BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-dark text-flag-white transition-colors hover:border-heritage-gold hover:text-heritage-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation Links"
              className="relative z-10 my-auto flex flex-col gap-3 py-6"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isNavItemActive(item);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.04 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      className={cn(
                        "group flex items-baseline justify-between border-b border-border-dark/60 py-2.5 transition-colors",
                        isActive
                          ? "text-heritage-gold"
                          : "text-flag-white hover:text-heritage-gold",
                      )}
                    >
                      <span className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                        {item.label}
                      </span>
                      <span className="text-[11px] tracking-[0.2em] text-muted-grey">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="relative z-10 flex flex-col gap-3 border-t border-border-dark pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] tracking-[0.2em] text-muted-gold uppercase">
                {SITE_BRAND.tagline}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setExplorerOpen(true);
                }}
                className="inline-flex w-fit items-center gap-2 border border-heritage-gold px-4 py-2 text-[11px] font-semibold tracking-[0.2em] text-heritage-gold uppercase"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Open Archive Index</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ArchiveExplorer
        isOpen={explorerOpen}
        onClose={() => setExplorerOpen(false)}
      />
    </>
  );
}
