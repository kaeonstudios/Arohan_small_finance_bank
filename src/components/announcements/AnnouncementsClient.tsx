"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Paperclip, Search } from "lucide-react";
import type { Locale } from "@/types/banking";
import {
  ANNOUNCEMENT_CATEGORIES,
  type AnnouncementCategory,
  type AnnouncementItem,
} from "@/data/announcements";
import { getLocalizedHref } from "@/lib/localization";
import { cn } from "@/lib/utils";

interface AnnouncementsClientProps {
  locale: Locale;
  announcements: AnnouncementItem[];
}

export function AnnouncementsClient({
  locale,
  announcements,
}: AnnouncementsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | AnnouncementCategory
  >("all");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(5);
  const hi = locale === "hi";

  const featured =
    announcements.find((a) => a.featured) ?? announcements[0] ?? null;

  const getCategoryLabel = (cat: AnnouncementCategory) => {
    const found = ANNOUNCEMENT_CATEGORIES.find((c) => c.id === cat);
    return found ? (hi ? found.label_hi : found.label_en) : cat;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return announcements.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const catLabel = getCategoryLabel(item.category).toLowerCase();
      return (
        item.title_en.toLowerCase().includes(q) ||
        item.title_hi.toLowerCase().includes(q) ||
        item.excerpt_en.toLowerCase().includes(q) ||
        item.excerpt_hi.toLowerCase().includes(q) ||
        catLabel.includes(q)
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [announcements, selectedCategory, query, locale]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="space-y-10">
      {/* A. Featured Announcement */}
      {featured && (
        <article className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-[#FCEDEF] text-[#A92032] font-semibold">
                  {getCategoryLabel(featured.category)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#626060]">
                  <Calendar className="w-3.5 h-3.5 text-[#DC3741]" />
                  {hi ? featured.published_label_hi : featured.published_label_en}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] leading-snug">
                {hi ? featured.title_hi : featured.title_en}
              </h2>

              <p className="text-sm sm:text-base text-[#626060] leading-relaxed">
                {hi ? featured.excerpt_hi : featured.excerpt_en}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href={getLocalizedHref(`/announcements/${featured.slug}`, locale)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
              >
                <span>{hi ? "पूरा पढ़ें" : "Read More"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* B. Category Filters & Search */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 lg:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label={hi ? "घोषणा श्रेणियाँ" : "Announcement categories"}
          >
            {ANNOUNCEMENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(5);
                }}
                className={cn(
                  "shrink-0 px-3.5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer",
                  selectedCategory === cat.id
                    ? "bg-[#DC3741] text-white border-[#DC3741]"
                    : "bg-white text-[#626060] border-[#EAE8E6] hover:border-[#252525]"
                )}
              >
                {hi ? cat.label_hi : cat.label_en}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#626060] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(5);
              }}
              placeholder={hi ? "शीर्षक या श्रेणी खोजें..." : "Search by title or category..."}
              aria-label={hi ? "घोषणा खोजें" : "Search announcements"}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EAE8E6] bg-white focus:outline-none focus:border-[#DC3741]"
            />
          </div>
        </div>
      </div>

      {/* C. Compact Editorial List */}
      {visibleItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#EAE8E6] p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-[#252525]">
            {hi ? "कोई घोषणा नहीं मिली।" : "No announcements matched your selection."}
          </p>
          <p className="text-xs text-[#626060]">
            {hi
              ? "कृपया खोज बदलें या सभी अपडेट देखें।"
              : "Try clearing the search query or selecting All Updates."}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#EAE8E6] divide-y divide-[#EAE8E6]">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="p-5 sm:p-6 hover:bg-[#FAF8F5]/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FCEDEF] text-[#A92032] font-semibold">
                    {getCategoryLabel(item.category)}
                  </span>
                  <span className="text-[#626060]">
                    {hi ? item.published_label_hi : item.published_label_en}
                  </span>
                  {item.updated_label_en && (
                    <span className="text-[#626060]">
                      • {hi ? "अद्यतन:" : "Updated:"}{" "}
                      {hi ? item.updated_label_hi : item.updated_label_en}
                    </span>
                  )}
                  {item.attachment && (
                    <span className="inline-flex items-center gap-1 text-[#252525] font-medium">
                      <Paperclip className="w-3.5 h-3.5 text-[#DC3741]" />
                      {hi ? item.attachment_label_hi : item.attachment_label_en}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#252525] leading-snug">
                  <Link
                    href={getLocalizedHref(`/announcements/${item.slug}`, locale)}
                    className="hover:text-[#DC3741] transition-colors"
                  >
                    {hi ? item.title_hi : item.title_en}
                  </Link>
                </h3>

                <p className="text-xs sm:text-sm text-[#626060] leading-relaxed">
                  {hi ? item.excerpt_hi : item.excerpt_en}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={getLocalizedHref(`/announcements/${item.slug}`, locale)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DC3741] hover:text-[#A92032] group"
                >
                  <span className="underline-offset-4 group-hover:underline">
                    {hi ? "और पढ़ें" : "Read More"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 5)}
            className="px-6 py-2.5 text-xs sm:text-sm font-semibold bg-white border border-[#EAE8E6] hover:border-[#252525] rounded-md text-[#252525] transition-colors cursor-pointer"
          >
            {hi ? "और घोषणाएँ देखें" : "Load More Announcements"}
          </button>
        </div>
      )}
    </div>
  );
}
