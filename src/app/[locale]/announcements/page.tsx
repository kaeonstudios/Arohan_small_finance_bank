import type { Metadata } from "next";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { getPublishedAnnouncements } from "@/data/announcements";
import { PageBanner } from "@/components/banking/PageBanner";
import { AnnouncementsClient } from "@/components/announcements/AnnouncementsClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  return {
    title:
      loc === "hi"
        ? "घोषणाएँ और महत्वपूर्ण अपडेट | आरोहण स्मॉल फाइनेंस बैंक"
        : "Announcements & Important Updates | Aarohan Small Finance Bank",
    description:
      loc === "hi"
        ? "बैंकिंग सेवाओं, महत्वपूर्ण सूचनाओं और ग्राहक घोषणाओं से जुड़ी नवीनतम जानकारी प्राप्त करें।"
        : "Stay informed about the latest banking updates, service announcements, customer notices and important information from Aarohan.",
    alternates: {
      canonical: `/${loc}/announcements`,
      languages: { en: "/en/announcements", hi: "/hi/announcements" },
    },
  };
}

export default async function AnnouncementsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";
  const published = getPublishedAnnouncements();

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "घोषणाएँ" : "ANNOUNCEMENTS"}
        title={hi ? "घोषणाएँ और महत्वपूर्ण अपडेट" : "Announcements & Important Updates"}
        description={
          hi
            ? "बैंकिंग सेवाओं, महत्वपूर्ण सूचनाओं और ग्राहक घोषणाओं से जुड़ी नवीनतम जानकारी प्राप्त करें।"
            : "Stay informed about the latest banking updates, service announcements, customer notices and important information from Aarohan."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <AnnouncementsClient locale={loc} announcements={published} />
      </section>
    </div>
  );
}
