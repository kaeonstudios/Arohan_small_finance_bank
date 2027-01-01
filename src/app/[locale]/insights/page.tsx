import type { Metadata } from "next";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { INSIGHTS } from "@/data/insights";
import { PageBanner } from "@/components/banking/PageBanner";
import { InsightsClient } from "@/components/insights/InsightsClient";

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
        ? "समाचार एवं लेख | आरोहण स्मॉल फाइनेंस बैंक"
        : "News & Insights | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/insights`, languages: { en: "/en/insights", hi: "/hi/insights" } },
  };
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "समाचार एवं लेख" : "NEWS & INSIGHTS"}
        title={
          hi
            ? "वित्तीय साक्षरता, बचत और व्यवसाय विकास पर मार्गदर्शन।"
            : "Insights on banking, financial literacy, and growth."
        }
        description={
          hi
            ? "परिवारों और उद्यमियों के लिए व्यावहारिक बैंकिंग जानकारी हिंदी और अंग्रेजी में।"
            : "Practical financial perspectives for households and enterprises in English and Hindi."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <InsightsClient locale={loc} articles={INSIGHTS} />
      </section>
    </div>
  );
}
