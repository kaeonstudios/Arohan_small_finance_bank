"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Locale } from "@/types/banking";
import { HERO_SLIDES } from "@/data/carousels";
import { getLocalizedHref } from "@/lib/localization";
import { cn } from "@/lib/utils";

interface BilingualHeroProps {
  locale: Locale;
}

const SLIDE_STORAGE_KEY = "aarohan-hero-slide";
const SLIDE_EVENT = "aarohan-hero-slide-change";
const AUTOPLAY_MS = 6500;

function subscribeSlide(callback: () => void) {
  window.addEventListener(SLIDE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SLIDE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSlideSnapshot(): number {
  try {
    const saved = Number(sessionStorage.getItem(SLIDE_STORAGE_KEY));
    if (!Number.isNaN(saved) && saved >= 0 && saved < HERO_SLIDES.length) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 0;
}

function getServerSlideSnapshot(): number {
  return 0;
}

export function BilingualHero({ locale }: BilingualHeroProps) {
  const index = useSyncExternalStore(
    subscribeSlide,
    getSlideSnapshot,
    getServerSlideSnapshot
  );
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const slides = HERO_SLIDES;
  const current = slides[index] ?? slides[0];
  const isHi = locale === "hi";

  const goTo = useCallback((nextIdx: number) => {
    const normalized = (nextIdx + slides.length) % slides.length;
    try {
      sessionStorage.setItem(SLIDE_STORAGE_KEY, String(normalized));
      window.dispatchEvent(new Event(SLIDE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, [slides.length]);

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  // Autoplay (6.5s) — pauses on hover or reduced motion
  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = setInterval(() => {
      goTo(index + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [index, isPaused, prefersReduced, goTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
      if (Math.abs(diff) > 45) {
        if (diff > 0) prev();
        else next();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  return (
    <section
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[670px] flex items-center overflow-hidden bg-[#181515] focus:outline-none"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={isHi ? "मुख्य बैंकिंग स्लाइडर" : "Featured banking highlights"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      {/* Full-Bleed Background Image with Subtle Crossfade & Scale */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current.id}`}
          initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={isHi ? current.alt_hi : current.alt_en}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_22%] sm:object-[68%_center] lg:object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Directional Dark Gradient Overlay Behind Text */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#161313]/90 via-[#161313]/62 to-[#161313]/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#161313]/80 via-[#161313]/25 to-transparent lg:hidden pointer-events-none"
        aria-hidden="true"
      />

      {/* Left-Aligned Vertically Centred Text Overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${locale}-${current.id}`}
            initial={prefersReduced ? false : "hidden"}
            animate="visible"
            exit={prefersReduced ? undefined : "exit"}
            variants={{
              hidden: {},
              visible: {},
              exit: { opacity: 0, transition: { duration: 0.2 } },
            }}
            className="max-w-2xl space-y-5 sm:space-y-6"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="h-0.5 w-8 bg-[#DC3741]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F8BB86]">
                {isHi ? current.eyebrow_hi : current.eyebrow_en}
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-white leading-[1.15] tracking-tight"
            >
              {isHi ? current.title_hi : current.title_en}
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: 0.45, delay: 0.22, ease: "easeOut" },
                },
              }}
              className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl"
            >
              {isHi ? current.description_hi : current.description_en}
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href={getLocalizedHref(current.destination, locale)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors shadow-sm"
              >
                <span>{isHi ? current.cta_label_hi : current.cta_label_en}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={getLocalizedHref(current.secondary_destination, locale)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/75 hover:bg-white hover:text-[#252525] rounded-md transition-colors"
              >
                <span>{isHi ? current.secondary_cta_hi : current.secondary_cta_en}</span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination & Previous / Next Controls */}
      <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20 flex items-center gap-2 bg-[#161313]/65 backdrop-blur-xs px-3 py-1.5 rounded-full border border-white/20">
        <button
          type="button"
          onClick={prev}
          aria-label={isHi ? "पिछली स्लाइड" : "Previous slide"}
          className="p-1 text-white/85 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 px-1">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                i === index ? "w-7 bg-[#DC3741]" : "w-2 bg-white/45 hover:bg-white/80"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label={isHi ? "अगली स्लाइड" : "Next slide"}
          className="p-1 text-white/85 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
