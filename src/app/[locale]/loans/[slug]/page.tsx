import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, FileText, UserCheck, ArrowRight } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref, SUPPORTED_LOCALES } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { LOAN_DETAILS } from "@/data/loans";
import { FAQS } from "@/data/faqs";
import { EMICalculator } from "@/components/calculators/EMICalculator";
import { FAQAccordion } from "@/components/banking/FAQAccordion";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of SUPPORTED_LOCALES) {
    for (const loan of LOAN_DETAILS) {
      params.push({ locale, slug: loan.slug });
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
  const loan = LOAN_DETAILS.find((l) => l.slug === slug);
  if (!loan) return {};
  return {
    title: `${loan.title[loc]} | ${loc === "hi" ? "आरोहण स्मॉल फाइनेंस बैंक" : "Aarohan Small Finance Bank"}`,
    description: loan.shortDesc[loc],
    alternates: {
      canonical: `/${loc}/loans/${slug}`,
      languages: { en: `/en/loans/${slug}`, hi: `/hi/loans/${slug}` },
    },
  };
}

export default async function LoanDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const loan = LOAN_DETAILS.find((l) => l.slug === slug);
  if (!loan) notFound();

  const dict = getDictionary(loc);
  const hi = loc === "hi";
  const related = LOAN_DETAILS.filter((l) => loan.relatedSlugs.includes(l.slug));

  return (
    <div>
      {/* 1. Hero Image + 2. Product Introduction */}
      <section className="bg-[#FAF8F5] border-b border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
          <div className="relative w-full h-[240px] sm:h-[340px] rounded-2xl overflow-hidden border border-[#EAE8E6] bg-white">
            <Image
              src={loan.image}
              alt={loan.title[loc]}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {loan.eyebrow[loc]}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#252525]">
                {loan.title[loc]}
              </h1>
              <p className="text-base text-[#626060] leading-relaxed">{loan.intro[loc]}</p>
            </div>
            <div className="lg:col-span-4 bg-white rounded-xl border border-[#EAE8E6] p-5 space-y-2">
              <div className="text-xs text-[#626060]">
                {hi ? "संकेतक ब्याज दर (नमूना)" : "Indicative Rate (Sample)"}
              </div>
              <div className="text-2xl font-bold text-[#DC3741]">{loan.indicativeRate}</div>
              <div className="text-xs text-[#252525] font-medium">
                {hi ? "अवधि:" : "Tenure:"} {loan.maxTenureLabel[loc]}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Benefits + 4. Eligibility + 5. Documents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4">
          <div className="flex items-center gap-2 font-bold text-[#252525]">
            <CheckCircle2 className="w-5 h-5 text-[#DC3741]" />
            <h2>{hi ? "प्रमुख लाभ" : "Key Benefits"}</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#626060]">
            {loan.benefits[loc].map((b) => (
              <li key={b}>• {b}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4">
          <div className="flex items-center gap-2 font-bold text-[#252525]">
            <UserCheck className="w-5 h-5 text-[#DC3741]" />
            <h2>{hi ? "पात्रता" : "Eligibility"}</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#626060]">
            {loan.eligibility[loc].map((e) => (
              <li key={e}>• {e}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4">
          <div className="flex items-center gap-2 font-bold text-[#252525]">
            <FileText className="w-5 h-5 text-[#DC3741]" />
            <h2>{hi ? "आवश्यक दस्तावेज़" : "Required Documents"}</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#626060]">
            {loan.documents[loc].map((d) => (
              <li key={d}>• {d}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Interest Rate Info & 7. Charges & Fees */}
      <section className="bg-white border-y border-[#EAE8E6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 space-y-2">
            <h2 className="text-lg font-bold text-[#252525]">
              {hi ? "ब्याज दर जानकारी" : "Interest Rate Information"}
            </h2>
            <p className="text-sm text-[#626060]">
              {hi
                ? `इस ऋण के लिए नमूना संकेतक दर ${loan.indicativeRate} है। पूर्ण तुलना के लिए ब्याज दर केंद्र देखें।`
                : `Sample indicative rate for this facility is ${loan.indicativeRate}. Visit our Interest Rates Hub for full comparisons.`}
            </p>
            <Link
              href={getLocalizedHref("/interest-rates", loc)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC3741] pt-1"
            >
              <span>{hi ? "ब्याज दर केंद्र देखें" : "View Interest Rates Hub"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#252525]">
              {hi ? "शुल्क एवं प्रभार (नमूना)" : "Charges & Fees (Sample)"}
            </h2>
            <div className="space-y-2 text-sm">
              {loan.charges.map((c) => (
                <div key={c.label.en} className="flex justify-between">
                  <span className="text-[#626060]">{c.label[loc]}</span>
                  <span className="font-semibold text-[#252525]">{c.value[loc]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. EMI Calculator */}
      <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <EMICalculator locale={loc} dict={dict.calculators} />
      </section>

      {/* 9. Application Process */}
      <section className="bg-white border-y border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-2xl font-bold text-[#252525]">
            {hi ? "आवेदन प्रक्रिया" : "Application Process"}
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {loan.processSteps.map((step) => (
              <div key={step.title.en} className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-5 space-y-1.5">
                <h3 className="text-base font-bold text-[#DC3741]">{step.title[loc]}</h3>
                <p className="text-sm text-[#626060]">{step.desc[loc]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "सामान्य प्रश्न" : "Frequently Asked Questions"}
        </h2>
        <FAQAccordion items={FAQS.slice(0, 4)} locale={loc} />
      </section>

      {/* 11. Related Products + 12. CTA */}
      <section className="bg-white border-t border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <h2 className="text-2xl font-bold text-[#252525]">
            {hi ? "संबंधित ऋण उत्पाद" : "Related Loan Products"}
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={getLocalizedHref(`/loans/${rel.slug}`, loc)}
                className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-5 hover:border-[#DC3741] transition-colors"
              >
                <h3 className="text-base font-bold text-[#252525]">{rel.title[loc]}</h3>
                <p className="text-xs text-[#626060] mt-1">{rel.shortDesc[loc]}</p>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-[#252525] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">
                {hi ? "आवेदन या परामर्श के लिए तैयार हैं?" : "Ready to enquire about this loan?"}
              </h3>
              <p className="text-sm text-white/75 mt-1">
                {hi ? "हमारी शाखा टीम से जुड़ें या डेमो पूछताछ भेजें।" : "Connect with our regional team or submit a demo enquiry."}
              </p>
            </div>
            <Link
              href={getLocalizedHref("/contact", loc)}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors shrink-0"
            >
              {hi ? "अभी पूछताछ करें" : "Submit Enquiry"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
