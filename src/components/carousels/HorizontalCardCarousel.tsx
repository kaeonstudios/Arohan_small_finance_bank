"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HorizontalCardCarouselProps {
  children: ReactNode[];
  ariaLabel: string;
  itemClassName?: string;
}

export function HorizontalCardCarousel({
  children,
  ariaLabel,
  itemClassName = "w-[85%] sm:w-[48%] lg:w-[32%]",
}: HorizontalCardCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 320;
    el.scrollBy({ left: dir * (cardWidth + 20), behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width ?? 320;
    const idx = Math.round(el.scrollLeft / (cardWidth + 20));
    setActiveIndex(Math.min(children.length - 1, Math.max(0, idx)));
  };

  return (
    <div className="space-y-5" role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      {/* Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, idx) => (
          <div
            key={idx}
            className={cn("shrink-0 snap-start", itemClassName)}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Controls & Animated Pagination */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-1.5">
          {children.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === activeIndex ? "w-6 bg-[#DC3741]" : "w-2 bg-[#EAE8E6]"
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className="w-9 h-9 rounded-full border border-[#EAE8E6] bg-white flex items-center justify-center text-[#252525] hover:border-[#DC3741] hover:text-[#DC3741] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="w-9 h-9 rounded-full border border-[#EAE8E6] bg-white flex items-center justify-center text-[#252525] hover:border-[#DC3741] hover:text-[#DC3741] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
