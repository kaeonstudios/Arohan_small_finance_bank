import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { FAQS } from "@/data/faqs";
import { PageBanner } from "@/components/banking/PageBanner";
import { DepositCalculator } from "@/components/calculators/DepositCalculator";
import { FAQAccordion } from "@/components/banking/FAQAccordion";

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
        ? "सावधि एवं आवर्ती जमा | आरोहण स्मॉल फाइनेंस बैंक"
        : "Fixed & Recurring Deposits | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/deposits`, languages: { en: "/en/deposits", hi: "/hi/deposits" } },
  };
}

export default async function DepositsPage({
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
        eyebrow={hi ? "जमा योजनाएँ" : "TERM & RECURRING DEPOSITS"}
        title={dict.depositsSection.title}
        description={dict.depositsSection.description}
        primaryCta={{ label: hi ? "कैलकुलेटर उपयोग करें" : "Use Deposit Calculator", href: "#calculator" }}
        secondaryCta={{ label: hi ? "शाखा से जुड़ें" : "Visit a Branch", href: "/branches" }}
      />

      {/* Schemes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {dict.depositsSection.schemes.map((s, idx) => (
          <div
            key={s.title}
            id={idx === 1 ? "rd" : idx === 2 ? "senior" : idx === 3 ? "tax-saver" : "fd"}
            className="bg-white rounded-xl border border-[#EAE8E6] p-6 space-y-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#DC3741]" />
            <h2 className="text-lg font-bold text-[#252525]">{s.title}</h2>
            <p className="text-sm text-[#626060] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </section>

      {/* Rate Transparency Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FCEDEF] border border-[#DC3741]/20 text-xs sm:text-sm text-[#701E32]">
          <Info className="w-5 h-5 text-[#DC3741] shrink-0 mt-0.5" />
          <span>{dict.depositsSection.rateNote}</span>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <DepositCalculator locale={loc} dict={dict.calculators} />
      </section>

      {/* Premature Withdrawal & FAQs */}
      <section className="bg-white border-t border-[#EAE8E6] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-6 space-y-2">
            <h3 className="text-lg font-bold text-[#252525]">
              {hi ? "समयपूर्व निकासी एवं ओवरड्राफ्ट सुविधा" : "Premature Withdrawal & Overdraft Facility"}
            </h3>
            <p className="text-sm text-[#626060] leading-relaxed">
              {hi
                ? "आपातकालीन आवश्यकता होने पर आप अपनी सावधि जमा के विरुद्ध ओवरड्राफ्ट सुविधा ले सकते हैं या बैंक नियमों के अनुसार समयपूर्व निकासी कर सकते हैं (टैक्स सेवर जमा में 5-वर्षीय लॉक-इन लागू होता है)।"
                : "In case of liquidity needs, you may avail an overdraft against your Fixed Deposit or opt for premature withdrawal as per applicable bank terms (5-year lock-in applies to Tax Saver deposits)."}
            </p>
          </div>

          <h2 className="text-2xl font-bold text-[#252525]">
            {hi ? "जमा योजना सामान्य प्रश्न" : "Deposit FAQs"}
          </h2>
          <FAQAccordion items={FAQS.filter((f) => f.category === "deposits" || f.category === "general")} locale={loc} />
        </div>
      </section>
    </div>
  );
}
