"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { cx } from "./ui";

/* Horizontal scroll-snap carousel with arrow buttons. No auto-advance. */
export function Carousel({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <div className={cx("relative", className)} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-line bg-white text-navy-900 hover:bg-navy-50">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-line bg-white text-navy-900 hover:bg-navy-50">
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="Scrollable list: use the arrow keys" className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8">
        {children}
      </div>
    </div>
  );
}

/* Filter buttons for server-rendered project cards. Cards carry data-tags="|Tag|Tag|"; a style rule hides the rest. */
export function ProjectFilter({ categories, children }: { categories: string[]; children: ReactNode }) {
  const [filter, setFilter] = useState("All");
  const box = useRef<HTMLDivElement>(null);
  const choose = (c: string) => {
    setFilter(c);
    box.current?.querySelector(".snap-x")?.scrollTo({ left: 0 });
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by property type">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => choose(c)}
            className={cx(
              "min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors",
              filter === c ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-ink hover:border-navy-800",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      {filter !== "All" && <style>{`[data-project-filter] article:not([data-tags*="|${filter}|"]) { display: none; }`}</style>}
      <div ref={box} data-project-filter className="mt-2">{children}</div>
    </div>
  );
}
