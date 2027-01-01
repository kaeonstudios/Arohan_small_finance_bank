import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Locale } from "@/types/banking";
import {
  ANNOUNCEMENT_CATEGORIES,
  getPublishedAnnouncements,
} from "@/data/announcements";
import { getLocalizedHref } from "@/lib/localization";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export function LatestUpdatesSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const published = getPublishedAnnouncements();
  const featured = published.find((a) => a.featured) ?? published[0];
  const recent = published.filter((a) => a.id !== featured?.id).slice(0, 3);

  const getCategoryLabel = (cat: string) => {
    const found = ANNOUNCEMENT_CATEGORIES.find((c) => c.id === cat);
    return found ? (hi ? found.label_hi : found.label_en) : cat;
  };

  if (!featured) return null;

  return (
    <section className="bg-white py-14 lg:py-18 border-t border-[#EAE8E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              {hi ? "घोषणाएँ" : "ANNOUNCEMENTS"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
              {hi ? "नवीनतम अपडेट" : "Latest Updates"}
            </h2>
            <p className="text-sm sm:text-base text-[#626060] mt-1.5">
              {hi
                ? "बैंकिंग सेवाओं और महत्वपूर्ण घोषणाओं की जानकारी प्राप्त करें।"
                : "Stay connected with important banking announcements and service updates."}
            </p>
          </div>

          <Link
            href={getLocalizedHref("/announcements", locale)}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] shrink-0"
          >
            <span>{hi ? "सभी घोषणाएँ देखें" : "View All Announcements"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Announcement */}
          <Reveal className="lg:col-span-5">
            <article className="bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-6 sm:p-7 flex flex-col justify-between h-full hover:border-[#DC3741]/60 transition-colors">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FCEDEF] text-[#A92032] font-semibold">
                    {getCategoryLabel(featured.category)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#626060]">
                    <Calendar className="w-3.5 h-3.5 text-[#DC3741]" />
                    {hi ? featured.published_label_hi : featured.published_label_en}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#252525] leading-snug">
                  {hi ? featured.title_hi : featured.title_en}
                </h3>

                <p className="text-xs sm:text-sm text-[#626060] leading-relaxed">
                  {hi ? featured.excerpt_hi : featured.excerpt_en}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#EAE8E6]">
                <Link
                  href={getLocalizedHref(`/announcements/${featured.slug}`, locale)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DC3741] hover:text-[#A92032]"
                >
                  <span>{hi ? "पूरा पढ़ें" : "Read More"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Right: 3 Recent Updates */}
          <StaggerGrid className="lg:col-span-7 bg-white rounded-2xl border border-[#EAE8E6] divide-y divide-[#EAE8E6]">
            {recent.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href={getLocalizedHref(`/announcements/${item.slug}`, locale)}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 hover:bg-[#FAF8F5]/80 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-semibold text-[#DC3741]">
                        {getCategoryLabel(item.category)}
                      </span>
                      <span className="text-[#626060]">
                        • {hi ? item.published_label_hi : item.published_label_en}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                      {hi ? item.title_hi : item.title_en}
                    </h3>
                    <p className="text-xs text-[#626060] line-clamp-1">
                      {hi ? item.excerpt_hi : item.excerpt_en}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#626060] group-hover:text-[#DC3741] shrink-0 hidden sm:block" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Mobile Full-Width CTA */}
        <div className="sm:hidden">
          <Link
            href={getLocalizedHref("/announcements", locale)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
          >
            <span>{hi ? "सभी घोषणाएँ देखें" : "View All Announcements"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
