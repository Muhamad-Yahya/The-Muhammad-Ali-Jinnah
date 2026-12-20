"use client";

import {
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

interface ExpandableSectionContentProps {
  children: ReactNode;
  className?: string;
  controlClassName: string;
  previewItems?: boolean;
}

export function ExpandableSectionContent({
  children,
  className,
  controlClassName,
  previewItems = false,
}: ExpandableSectionContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const contentId = useId();
  const refreshTimerRef = useRef<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [measurements, setMeasurements] = useState<{
    fullHeight: number;
    collapsedHeight: number;
  } | null>(null);
  const [itemMeasurements, setItemMeasurements] = useState<
    { fullHeight: number; collapsedHeight: number }[]
  >([]);
  const isExpandable = previewItems
    ? itemMeasurements.reduce(
        (total, item) => total + item.fullHeight / item.collapsedHeight,
        0,
      ) > 4
    : measurements !== null &&
      measurements.fullHeight > measurements.collapsedHeight + 1;

  const scheduleScrollTriggerRefresh = () => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      ScrollTrigger.refresh();
    }, 80);
  };

  const toggleExpanded = () => {
    setIsExpanded((expanded) => !expanded);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  };

  useEffect(
    () => () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    },
    [],
  );

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    let active = true;
    let measuredWidth = -1;

    const measure = () => {
      if (!active) return;
      const width = content.clientWidth;
      if (width === 0 || Math.abs(width - measuredWidth) < 1) return;
      measuredWidth = width;

      if (previewItems) {
        const items = Array.from(
          content.querySelectorAll<HTMLElement>("[data-expandable-item]"),
        ).map((item) => {
          const previousMaxHeight = item.style.maxHeight;
          item.style.maxHeight = "none";
          const fullHeight = item.scrollHeight;
          const styles = window.getComputedStyle(item);
          const fontSize = Number.parseFloat(styles.fontSize);
          const lineHeight = Number.parseFloat(styles.lineHeight);
          const collapsedHeight = Number.isFinite(lineHeight)
            ? lineHeight
            : fontSize * 1.2;
          item.style.maxHeight = previousMaxHeight;
          return { fullHeight, collapsedHeight };
        });
        setItemMeasurements(items);
        return;
      }

      const previousMaxHeight = content.style.maxHeight;
      content.style.maxHeight = "none";
      const fullHeight = content.scrollHeight;
      const styles = window.getComputedStyle(content);
      const fontSize = Number.parseFloat(styles.fontSize);
      const lineHeight = Number.parseFloat(styles.lineHeight);
      const collapsedHeight =
        (Number.isFinite(lineHeight) ? lineHeight : fontSize * 1.2) * 4;
      content.style.maxHeight = previousMaxHeight;
      setMeasurements({ fullHeight, collapsedHeight });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    void document.fonts.ready.then(() => {
      measuredWidth = -1;
      measure();
    });

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [previewItems]);

  useLayoutEffect(() => {
    if (!previewItems) return;
    const content = contentRef.current;
    if (!content) return;

    content
      .querySelectorAll<HTMLElement>("[data-expandable-item]")
      .forEach((item, index) => {
        const itemMeasurement = itemMeasurements[index];
        if (!itemMeasurement) return;
        item.style.maxHeight = isExpandable
          ? `${isExpanded ? itemMeasurement.fullHeight : itemMeasurement.collapsedHeight}px`
          : "none";
      });
  }, [isExpanded, isExpandable, itemMeasurements, previewItems]);

  return (
    <div>
      <div
        id={contentId}
        ref={contentRef}
        onTransitionEnd={(event) => {
          const isItemTransition =
            previewItems &&
            event.target instanceof HTMLElement &&
            event.target.hasAttribute("data-expandable-item");
          if (event.propertyName === "max-height") {
            if (event.target === event.currentTarget) {
              ScrollTrigger.refresh();
            } else if (isItemTransition) {
              scheduleScrollTriggerRefresh();
            }
          }
        }}
        style={{
          maxHeight: previewItems
            ? "none"
            : measurements
              ? isExpandable
                ? `${isExpanded ? measurements.fullHeight : measurements.collapsedHeight}px`
                : "none"
              : "7.2em",
        }}
        className={cn(
          "overflow-hidden transition-[max-height] duration-300 ease-in-out motion-reduce:transition-none",
          className,
        )}
      >
        {children}
      </div>
      {isExpandable && (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={contentId}
          onClick={toggleExpanded}
          className={cn(
            "mt-2 text-[10px] font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heritage-gold",
            controlClassName,
          )}
        >
          Read {isExpanded ? "Less" : "More"}
        </button>
      )}
    </div>
  );
}
