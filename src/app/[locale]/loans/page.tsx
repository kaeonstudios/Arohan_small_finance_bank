import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { LOAN_DETAILS } from "@/data/loans";
import { PageBanner } from "@/components/banking/PageBanner";
import { EMICalculator } from "@/components/calculators/EMICalculator";
import { LoanAffordabilityCalculator } from "@/components/calculators/LoanAffordabilityCalculator";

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
        ? "ऋण सेवाएँ एवं कैलकुलेटर | आरोहण स्मॉल फाइनेंस बैंक"
        : "Loans & Calculators | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/loans`, languages: { en: "/en/loans", hi: "/hi/loans" } },
  };
}

export default async function LoansPage({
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
        eyebrow={hi ? "ऋण समाधान" : "LOANS & CREDIT"}
        title={dict.loansSection.title}
        description={dict.loansSection.description}
        primaryCta={{ label: hi ? "EMI कैलकुलेटर देखें" : "Calculate EMI", href: "#calculator" }}
        secondaryCta={{ label: hi ? "ब्याज दरें देखें" : "View Loan Rates", href: "/interest-rates" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {LOAN_DETAILS.map((loan) => (
          <Link
            key={loan.slug}
            href={getLocalizedHref(`/loans/${loan.slug}`, loc)}
            className="group bg-white rounded-2xl border border-[#EAE8E6] p-6 flex flex-col justify-between hover:border-[#DC3741] transition-colors"
          >
            <div className="space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC3741]">
                {loan.eyebrow[loc]}
              </span>
              <h2 className="text-lg font-bold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                {loan.title[loc]}
              </h2>
              <p className="text-xs text-[#626060] leading-relaxed">{loan.shortDesc[loc]}</p>
              <div className="text-xs font-semibold text-[#252525] pt-1">
                {loan.indicativeRate}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#EAE8E6] flex items-center justify-between text-xs font-semibold text-[#DC3741]">
              <span>{hi ? "विवरण देखें" : "View Details"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </section>

      <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
        <EMICalculator locale={loc} dict={dict.calculators} />
      </section>

      <section id="affordability" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <LoanAffordabilityCalculator locale={loc} dict={dict.calculators} />
      </section>
    </div>
  );
}
