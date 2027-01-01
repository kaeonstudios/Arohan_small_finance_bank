import type { Metadata } from "next";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { PageBanner } from "@/components/banking/PageBanner";
import { InterestRatesDashboard } from "@/components/rates/InterestRatesDashboard";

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
        ? "ब्याज दर केंद्र | आरोहण स्मॉल फाइनेंस बैंक"
        : "Interest Rates Hub | Aarohan Small Finance Bank",
    alternates: {
      canonical: `/${loc}/interest-rates`,
      languages: { en: "/en/interest-rates", hi: "/hi/interest-rates" },
    },
  };
}

export default async function InterestRatesPage({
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
        eyebrow={hi ? "ब्याज दर एवं शुल्क केंद्र" : "INTEREST RATES & CHARGES"}
        title={
          hi
            ? "बचत, सावधि जमा और ऋण की पारदर्शी दरें।"
            : "Transparent rates across deposits, loans, and services."
        }
        description={
          hi
            ? "एक ही स्थान पर बचत खाता, घरेलू FD, वरिष्ठ नागरिक दरें, NRE/NRO जमा, ऋण ब्याज दरें और सेवा शुल्क देखें।"
            : "Compare savings, domestic FD, senior citizen, NRE/NRO, bulk deposit, and loan sample rates in one central hub."
        }
        primaryCta={{ label: hi ? "रिटर्न की गणना करें" : "Open Deposit Calculator", href: "/deposits#calculator" }}
        secondaryCta={{ label: hi ? "EMI कैलकुलेटर" : "Open EMI Calculator", href: "/loans#calculator" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <InterestRatesDashboard locale={loc} />
      </section>
    </div>
  );
}
