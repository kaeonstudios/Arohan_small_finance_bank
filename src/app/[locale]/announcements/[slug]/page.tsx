import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Info } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref, SUPPORTED_LOCALES } from "@/lib/localization";
import {
  ANNOUNCEMENT_CATEGORIES,
  getPublishedAnnouncements,
} from "@/data/announcements";
import { AttachmentDownloadButton } from "@/components/announcements/AttachmentDownloadButton";

export function generateStaticParams() {
  const published = getPublishedAnnouncements();
  const params: { locale: string; slug: string }[] = [];
  for (const locale of SUPPORTED_LOCALES) {
    for (const item of published) {
      params.push({ locale, slug: item.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const item = getPublishedAnnouncements().find((a) => a.slug === slug);
  if (!item) return {};
  return {
    title: `${loc === "hi" ? item.title_hi : item.title_en} | ${
      loc === "hi" ? "आरोहण स्मॉल फाइनेंस बैंक" : "Aarohan Small Finance Bank"
    }`,
    description: loc === "hi" ? item.excerpt_hi : item.excerpt_en,
    alternates: {
      canonical: `/${loc}/announcements/${slug}`,
      languages: {
        en: `/en/announcements/${slug}`,
        hi: `/hi/announcements/${slug}`,
      },
    },
  };
}

export default async function AnnouncementDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const published = getPublishedAnnouncements();
  const item = published.find((a) => a.slug === slug);
  if (!item) notFound();

  const categoryObj = ANNOUNCEMENT_CATEGORIES.find((c) => c.id === item.category);
  const categoryLabel = categoryObj
    ? hi
      ? categoryObj.label_hi
      : categoryObj.label_en
    : item.category;

  const related = published.filter((a) => a.id !== item.id).slice(0, 3);
  const body = hi ? item.content_hi : item.content_en;

  return (
    <div className="bg-[#FAF8F5] py-10 sm:py-14">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* 10. Back to announcements */}
        <div>
          <Link
            href={getLocalizedHref("/announcements", loc)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#626060] hover:text-[#DC3741] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{hi ? "सभी घोषणाओं पर वापस जाएँ" : "Back to Announcements"}</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 sm:p-10 space-y-6">
          {/* 1. Category + 3. Published Date + 4. Updated Date */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#FCEDEF] text-[#A92032] font-semibold">
              {categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#626060]">
              <Calendar className="w-3.5 h-3.5 text-[#DC3741]" />
              <span>
                {hi ? "प्रकाशित:" : "Published:"}{" "}
                {hi ? item.published_label_hi : item.published_label_en}
              </span>
            </span>
            {item.updated_label_en && (
              <span className="text-[#626060]">
                • {hi ? "अद्यतन:" : "Updated:"}{" "}
                {hi ? item.updated_label_hi : item.updated_label_en}
              </span>
            )}
          </div>

          {/* 2. Heading */}
          <h1 className="text-2xl sm:text-4xl font-bold text-[#252525] leading-snug">
            {hi ? item.title_hi : item.title_en}
          </h1>

          {/* 5. Main Content */}
          <div className="space-y-4 text-sm sm:text-base text-[#252525] leading-relaxed pt-2 border-t border-[#EAE8E6]">
            {body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* 6. Important Information / Action Required */}
          {(item.action_note_en || item.action_note_hi) && (
            <div className="rounded-xl bg-[#FCEDEF] border border-[#DC3741]/20 p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[#701E32]">
              <Info className="w-5 h-5 text-[#DC3741] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold mb-0.5">
                  {hi ? "महत्वपूर्ण जानकारी" : "Important Information"}
                </div>
                <p>{hi ? item.action_note_hi : item.action_note_en}</p>
              </div>
            </div>
          )}

          {/* 7. Related Links & 8. Downloadable Attachment */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EAE8E6]">
            <div className="flex flex-wrap gap-3">
              {item.related_links.map((rl) => (
                <Link
                  key={rl.href}
                  href={getLocalizedHref(rl.href, loc)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
                >
                  <span>{hi ? rl.label_hi : rl.label_en}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>

            {item.attachment && (
              <AttachmentDownloadButton
                filename={item.attachment}
                label={
                  (hi ? item.attachment_label_hi : item.attachment_label_en) ||
                  (hi ? "सूचना डाउनलोड करें" : "Download Notice")
                }
                title={hi ? item.title_hi : item.title_en}
                body={body}
              />
            )}
          </div>
        </div>

        {/* 9. Related Announcements */}
        <section className="space-y-4 pt-4">
          <h2 className="text-xl font-bold text-[#252525]">
            {hi ? "संबंधित घोषणाएँ" : "Related Announcements"}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={getLocalizedHref(`/announcements/${rel.slug}`, loc)}
                className="bg-white rounded-xl border border-[#EAE8E6] p-4 hover:border-[#DC3741] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] text-[#626060] mb-1">
                    {hi ? rel.published_label_hi : rel.published_label_en}
                  </div>
                  <h3 className="text-sm font-bold text-[#252525] leading-snug">
                    {hi ? rel.title_hi : rel.title_en}
                  </h3>
                </div>
                <div className="text-xs font-semibold text-[#DC3741] mt-3 inline-flex items-center gap-1">
                  <span>{hi ? "पढ़ें" : "Read"}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
