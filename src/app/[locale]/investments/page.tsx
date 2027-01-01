import type { Metadata } from "next";
import { TrendingUp, Landmark, ShieldAlert, FileCheck2 } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { PageBanner } from "@/components/banking/PageBanner";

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
        ? "निवेश सेवाएँ | आरोहण स्मॉल फाइनेंस बैंक"
        : "Investment Services | Aarohan Small Finance Bank",
    alternates: {
      canonical: `/${loc}/investments`,
      languages: { en: "/en/investments", hi: "/hi/investments" },
    },
  };
}

export default async function InvestmentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const services = [
    {
      icon: TrendingUp,
      tag: hi ? "साझेदार सेवा" : "Partner-Provided Service",
      title: hi ? "3-इन-1 डीमैट एवं ट्रेडिंग खाता" : "3-in-1 Demat & Trading Account",
      desc: hi
        ? "बैंक बचत खाते को साझेदार ब्रोकिंग फर्म के डीमैट और ट्रेडिंग खाते से जोड़कर सहज फंड ट्रांसफर।"
        : "Seamless integration between your Aarohan Savings Account and a registered partner broking Demat & Trading account.",
    },
    {
      icon: FileCheck2,
      tag: hi ? "प्रत्यक्ष बैंक सेवा" : "Direct Bank Service",
      title: hi ? "ASBA द्वारा IPO आवेदन" : "IPO Applications via ASBA",
      desc: hi
        ? "आवेदन राशि को आपके बैंक खाते में ब्लॉक रखकर सार्वजनिक निर्गमों (IPO) के लिए सुरक्षित आवेदन।"
        : "Apply to IPOs cleanly using ASBA—your funds remain in your savings account until allotment.",
    },
    {
      icon: Landmark,
      tag: hi ? "सरकारी सामाजिक सुरक्षा" : "Government Pension Scheme",
      title: hi ? "अटल पेंशन योजना (APY)" : "Atal Pension Yojana (APY)",
      desc: hi
        ? "असंगठित क्षेत्र के नागरिकों के लिए 60 वर्ष की आयु के बाद निर्धारित मासिक पेंशन की सरकारी योजना।"
        : "Government-backed pension scheme enabling structured monthly retirement contributions.",
    },
    {
      icon: TrendingUp,
      tag: hi ? "साझेदार सेवा" : "Partner-Provided Service",
      title: hi ? "इक्विटी एवं सेवानिवृत्ति योजना" : "Partner Equity & Retirement Access",
      desc: hi
        ? "पंजीकृत तृतीय-पक्ष भागीदारों के माध्यम से इक्विटी, म्यूचुअल फंड और सेवानिवृत्ति विकल्पों की जानकारी।"
        : "Access market-linked equity and retirement products distributed through third-party registered partners.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "निवेश एवं धन प्रबंधन" : "INVESTMENT SERVICES"}
        title={
          hi
            ? "सजग वित्तीय भविष्य का निर्माण करें।"
            : "Build a more informed financial future."
        }
        description={
          hi
            ? "ASBA और अटल पेंशन योजना जैसी प्रत्यक्ष बैंक सेवाओं तथा साझेदार डीमैट व इक्विटी समाधानों के बीच स्पष्ट अंतर जानें।"
            : "Explore direct banking facilities like ASBA and Atal Pension Yojana alongside partner-distributed Demat and equity services."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-6">
        {services.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <Icon className="w-5 h-5 text-[#DC3741]" />
                <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-[#FAF8F5] border border-[#EAE8E6] text-[#626060]">
                  {s.tag}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#252525]">{s.title}</h2>
              <p className="text-sm text-[#626060] leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="rounded-2xl bg-[#FCEDEF] border border-[#DC3741]/25 p-6 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#DC3741] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-[#701E32] space-y-1">
            <p className="font-bold">
              {hi ? "महत्वपूर्ण जोखिम प्रकटीकरण" : "Important Investment & Risk Disclosure"}
            </p>
            <p>
              {hi
                ? "इक्विटी, डीमैट और म्यूचुअल फंड उत्पाद तीसरे पक्ष के साझेदारों द्वारा प्रदान किए जाते हैं और बाजार जोखिमों के अधीन हैं। बैंक किसी भी प्रकार के निश्चित या गारंटीशुदा बाजार प्रतिफल का आश्वासन नहीं देता।"
                : "Demat, broking, and market-linked products are provided by third-party registered partners and are subject to market risks. Aarohan Small Finance Bank (fictional concept) never guarantees stock-market returns."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
