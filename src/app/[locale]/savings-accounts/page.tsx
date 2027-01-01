import type { Metadata } from "next";
import { Check, FileText, UserCheck } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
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
        ? "बचत खाते | आरोहण स्मॉल फाइनेंस बैंक"
        : "Savings Accounts | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/savings-accounts`, languages: { en: "/en/savings-accounts", hi: "/hi/savings-accounts" } },
  };
}

export default async function SavingsAccountsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const variants = [
    {
      name: hi ? "नियमित बचत खाता" : "Regular Savings Account",
      audience: hi ? "दैनिक पारिवारिक बैंकिंग" : "Everyday Household Banking",
      debit: hi ? "RuPay क्लासिक कार्ड" : "RuPay Classic Card",
      digital: hi ? "मोबाइल+ एवं नेट बैंकिंग" : "Mobile+ & Net Banking",
      onboarding: hi ? "शाखा द्वारा" : "Branch Assisted",
    },
    {
      name: hi ? "कैपिटल ई-सेविंग" : "Capital E-Saving",
      audience: hi ? "डिजिटल-प्रथम ग्राहक" : "Digital-First Customers",
      debit: hi ? "वर्चुअल / भौतिक डेबिट कार्ड" : "Virtual / Physical Debit Card",
      digital: hi ? "पूर्ण 24×7 डिजिटल एक्सेस" : "Full 24×7 Digital Access",
      onboarding: hi ? "ऑनलाइन कागज़-रहित" : "Paperless Online",
    },
    {
      name: hi ? "कैपिटल सेवर / सुपर सेवर" : "Capital Saver / Super Saver",
      audience: hi ? "उच्च शेष एवं प्राथमिकता सेवा" : "Higher Balances & Priority Care",
      debit: hi ? "प्लैटिनम डेबिट कार्ड" : "Platinum Debit Card",
      digital: hi ? "निःशुल्क NEFT / RTGS" : "Complimentary NEFT / RTGS",
      onboarding: hi ? "शाखा एवं रिलेशनशिप डेस्क" : "Branch & Relationship Desk",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "बचत खाता" : "SAVINGS ACCOUNTS"}
        title={
          hi
            ? "हर परिवार और जीवनशैली के अनुरूप बचत खाते।"
            : "Savings accounts built for clarity, access, and trust."
        }
        description={
          hi
            ? "नियमित बचत से लेकर कागज़-रहित कैपिटल ई-सेविंग तक, अपनी आवश्यकता के अनुसार सही खाता चुनें।"
            : "From everyday family banking to paperless Capital E-Saving, choose an account that fits how you bank."
        }
        primaryCta={{ label: hi ? "अभी पूछताछ करें" : "Apply / Enquire", href: "/contact" }}
        secondaryCta={{ label: hi ? "शाखा खोजें" : "Find Nearest Branch", href: "/branches" }}
      />

      {/* Product Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "बचत खाता तुलना" : "Compare Savings Account Variants"}
        </h2>

        <div className="overflow-x-auto bg-white rounded-2xl border border-[#EAE8E6]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#FAF8F5] border-b border-[#EAE8E6] text-xs font-bold uppercase tracking-wider text-[#626060]">
                <th className="p-4">{hi ? "खाता प्रकार" : "Account Variant"}</th>
                <th className="p-4">{hi ? "उपयुक्त वर्ग" : "Best Suited For"}</th>
                <th className="p-4">{hi ? "डेबिट कार्ड" : "Debit Card"}</th>
                <th className="p-4">{hi ? "डिजिटल सुविधा" : "Digital Access"}</th>
                <th className="p-4">{hi ? "खाता खोलने की प्रक्रिया" : "Onboarding"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE8E6] text-sm">
              {variants.map((v) => (
                <tr key={v.name} className="hover:bg-[#FAF8F5]/60">
                  <td className="p-4 font-bold text-[#252525]">{v.name}</td>
                  <td className="p-4 text-[#626060]">{v.audience}</td>
                  <td className="p-4 text-[#252525]">{v.debit}</td>
                  <td className="p-4 text-[#252525]">{v.digital}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCEDEF] text-[#701E32] text-xs font-semibold">
                      <Check className="w-3 h-3" />
                      {v.onboarding}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Eligibility & Documentation */}
      <section className="bg-white border-y border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <UserCheck className="w-5 h-5 text-[#DC3741]" />
              <h3 className="text-lg font-bold text-[#252525]">
                {hi ? "पात्रता" : "Eligibility"}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-[#626060]">
              <li>• {hi ? "निवासी भारतीय व्यक्ति (एकल या संयुक्त)" : "Resident Indian individuals (single or joint)"}</li>
              <li>• {hi ? "10 वर्ष से अधिक आयु के नाबालिग (अभिभावक सहित)" : "Minors aged 10+ (with parent/guardian)"}</li>
              <li>• {hi ? "HUF, ट्रस्ट एवं पात्र संस्थाएँ" : "HUFs, trusts, and eligible associations"}</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#EAE8E6] bg-[#FAF8F5] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#DC3741]" />
              <h3 className="text-lg font-bold text-[#252525]">
                {hi ? "आवश्यक दस्तावेज़" : "Documentation"}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-[#626060]">
              <li>• {hi ? "पहचान एवं पता प्रमाण: आधार कार्ड / पासपोर्ट / मतदाता पहचान पत्र" : "Identity & Address Proof: Aadhaar / Passport / Voter ID / Driving Licence"}</li>
              <li>• {hi ? "पैन कार्ड (या फॉर्म 60)" : "PAN Card (or Form 60)"}</li>
              <li>• {hi ? "नवीनतम पासपोर्ट आकार के फोटो" : "Recent passport-size photographs"}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "सामान्य प्रश्न" : "Savings Account FAQs"}
        </h2>
        <FAQAccordion items={FAQS.slice(0, 3)} locale={loc} />
      </section>
    </div>
  );
}
