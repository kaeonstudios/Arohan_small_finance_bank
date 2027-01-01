import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, CreditCard, Landmark } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
import { FAQS } from "@/data/faqs";
import { PageBanner } from "@/components/banking/PageBanner";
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
        ? "व्यक्तिगत बैंकिंग | आरोहण स्मॉल फाइनेंस बैंक"
        : "Personal Banking | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/personal-banking`, languages: { en: "/en/personal-banking", hi: "/hi/personal-banking" } },
  };
}

export default async function PersonalBankingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const offerings = [
    {
      title: hi ? "बचत खाते" : "Savings Accounts",
      desc: hi
        ? "नियमित बचत, कैपिटल ई-सेविंग, सेवर और सुपर सेवर खाते।"
        : "Regular Savings, Capital E-Saving, Saver, and Super Saver variants.",
      href: "/savings-accounts",
    },
    {
      title: hi ? "चालू खाते (व्यक्तिगत / पेशेवर)" : "Current Accounts",
      desc: hi
        ? "स्व-नियोजित पेशेवरों और व्यक्तिगत व्यापारियों के लिए सुगम लेन-देन।"
        : "Seamless day-to-day banking for professionals and sole proprietors.",
      href: "/business-banking",
    },
    {
      title: hi ? "सावधि जमा (Fixed Deposits)" : "Fixed Deposits",
      desc: hi
        ? "संचयी, मासिक एवं तिमाही ब्याज भुगतान और वरिष्ठ नागरिक लाभ।"
        : "Cumulative, monthly, and quarterly payout options with senior citizen benefits.",
      href: "/deposits",
    },
    {
      title: hi ? "आवर्ती जमा (Recurring Deposits)" : "Recurring Deposits",
      desc: hi
        ? "नियमित मासिक बचत द्वारा भविष्य के लक्ष्यों की सुरक्षित तैयारी।"
        : "Disciplined monthly savings for planned family milestones.",
      href: "/deposits#rd",
    },
    {
      title: hi ? "व्यक्तिगत ऋण" : "Personal Loans",
      desc: hi
        ? "शिक्षा, चिकित्सा, विवाह या यात्रा की ज़रूरतों के लिए सरल वित्तपोषण।"
        : "Multi-purpose financing for education, medical needs, or family milestones.",
      href: "/loans#personal",
    },
    {
      title: hi ? "गृह ऋण" : "Housing Loans",
      desc: hi
        ? "घर खरीदने, निर्माण और विस्तार के लिए पारदर्शी गृह ऋण।"
        : "Transparent home purchase, construction, and renovation financing.",
      href: "/loans#housing",
    },
    {
      title: hi ? "वाहन ऋण" : "Vehicle Loans",
      desc: hi
        ? "नए और प्री-ओन्ड दोपहिया व चारपहिया वाहनों के लिए ऋण।"
        : "Financing for new and pre-owned two-wheelers and cars.",
      href: "/loans#auto",
    },
    {
      title: hi ? "स्वर्ण ऋण" : "Gold Loans",
      desc: hi
        ? "सुरक्षित वॉल्ट संरक्षण और त्वरित मूल्यांकन के साथ स्वर्ण ऋण।"
        : "Quick liquidity against gold ornaments with insured vault custody.",
      href: "/loans#gold",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "व्यक्तिगत बैंकिंग" : "PERSONAL BANKING"}
        title={
          hi
            ? "जीवन के हर पड़ाव के लिए बैंकिंग समाधान।"
            : "Banking for every stage of life."
        }
        description={
          hi
            ? "उत्तर भारत के परिवारों, वेतनभोगियों और वरिष्ठ नागरिकों के लिए भरोसेमंद बचत, जमा, ऋण और डिजिटल सेवाएँ।"
            : "Thoughtful savings, term deposits, secured loans, and digital banking built around North Indian families and individuals."
        }
        primaryCta={{
          label: hi ? "बचत खाता देखें" : "Explore Savings Accounts",
          href: "/savings-accounts",
        }}
        secondaryCta={{
          label: hi ? "शाखा खोजें" : "Find a Branch",
          href: "/branches",
        }}
      />

      {/* Core Personal Offerings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-8">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "व्यक्तिगत उत्पाद श्रृंखला" : "Personal Product Suite"}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {offerings.map((item) => (
            <Link
              key={item.title}
              href={getLocalizedHref(item.href, loc)}
              className="group bg-white rounded-xl border border-[#EAE8E6] p-5 flex flex-col justify-between hover:border-[#DC3741] transition-colors"
            >
              <div>
                <Landmark className="w-5 h-5 text-[#DC3741] mb-3" />
                <h3 className="text-base font-bold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#626060] mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EAE8E6] flex items-center gap-1 text-xs font-semibold text-[#DC3741]">
                <span>{hi ? "और जानें" : "Learn More"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Cards & Insurance */}
      <section className="bg-white border-y border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 sm:p-8 space-y-4">
            <CreditCard className="w-6 h-6 text-[#DC3741]" />
            <h3 className="text-xl font-bold text-[#252525]">
              {hi ? "डेबिट कार्ड सेवाएँ" : "Debit Cards"}
            </h3>
            <p className="text-sm text-[#626060] leading-relaxed">
              {hi
                ? "RuPay क्लासिक और प्लैटिनम डेबिट कार्ड—कॉन्टैक्टलेस भुगतान, एटीएम निकासी और डिजिटल कार्ड नियंत्रण के साथ।"
                : "RuPay Classic and Platinum Debit Cards with contactless payments, ATM access, and instant card limit controls."}
            </p>
            <Link
              href={getLocalizedHref("/cards", loc)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741]"
            >
              <span>{hi ? "कार्ड देखें" : "Explore Cards"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 sm:p-8 space-y-4">
            <Shield className="w-6 h-6 text-[#DC3741]" />
            <h3 className="text-xl font-bold text-[#252525]">
              {hi
                ? "बीमा एवं सामाजिक सुरक्षा सेवाएँ"
                : "Insurance & Protection Services"}
            </h3>
            <p className="text-sm text-[#626060] leading-relaxed">
              {hi
                ? "साझेदार बीमा कंपनियों के माध्यम से जीवन, स्वास्थ्य, मोटर और सामान्य बीमा तथा सरकारी योजनाएँ (PMJJBY, PMSBY, APY)।"
                : "Life, health, general, and motor insurance distributed through partner tie-ups, alongside government social security schemes (PMJJBY, PMSBY, APY)."}
            </p>
            <ul className="space-y-1.5 text-xs text-[#252525]">
              {[
                hi ? "जीवन एवं स्वास्थ्य सुरक्षा योजनाएँ" : "Life & Health Insurance Tie-ups",
                hi ? "मोटर एवं संपत्ति बीमा" : "Motor & General Insurance",
                hi ? "अटल पेंशन योजना (APY)" : "Atal Pension Yojana (APY)",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#DC3741]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
        </h2>
        <FAQAccordion items={FAQS} locale={loc} />
      </section>
    </div>
  );
}
