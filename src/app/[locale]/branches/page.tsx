import type { Metadata } from "next";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { PageBanner } from "@/components/banking/PageBanner";
import { BranchLocatorClient } from "@/components/branches/BranchLocatorClient";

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
        ? "शाखा खोजें | आरोहण स्मॉल फाइनेंस बैंक"
        : "Branch Locator | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/branches`, languages: { en: "/en/branches", hi: "/hi/branches" } },
  };
}

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(loc);
  const hi = loc === "hi";

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={dict.branchSection.eyebrow}
        title={dict.branchSection.title}
        description={
          hi
            ? "पंजाब, हरियाणा, दिल्ली, राजस्थान, हिमाचल प्रदेश, चंडीगढ़ और जम्मू-कश्मीर में 210+ शाखाओं का नेटवर्क।"
            : "Part of an extensive network of over 210 branches across Punjab, Haryana, Delhi, Rajasthan, Himachal Pradesh, Chandigarh, and Jammu & Kashmir."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <BranchLocatorClient locale={loc} dict={dict.branchSection} />
      </section>
    </div>
  );
}
