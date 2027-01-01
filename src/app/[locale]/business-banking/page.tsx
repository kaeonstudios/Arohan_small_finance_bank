import type { Metadata } from "next";
import { Briefcase, Building, ShieldCheck, CreditCard, Globe, Landmark } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { PageBanner } from "@/components/banking/PageBanner";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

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
        ? "व्यावसायिक बैंकिंग | आरोहण स्मॉल फाइनेंस बैंक"
        : "Business Banking | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/business-banking`, languages: { en: "/en/business-banking", hi: "/hi/business-banking" } },
  };
}

export default async function BusinessBankingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(loc);
  const hi = loc === "hi";

  const solutions = [
    {
      id: "current",
      icon: Building,
      title: hi ? "व्यावसायिक चालू खाते" : "Business Current Accounts",
      desc: hi
        ? "व्यापारियों, उद्योगों और सेवा प्रदाताओं के लिए उच्च नकद जमा और भुगतान सीमा वाले खाते।"
        : "Tailored current accounts with higher transaction limits, multi-city cheque clearing, and relationship support.",
    },
    {
      id: "deposits",
      icon: Landmark,
      title: hi ? "व्यावसायिक सावधि जमा" : "Business Deposits",
      desc: hi
        ? "अतिरिक्त व्यावसायिक नकदी को अल्पकालिक एवं दीर्घकालिक सावधि जमा में सुरक्षित निवेश करें।"
        : "Park surplus business liquidity in flexible short-term and corporate fixed deposits.",
    },
    {
      id: "msme",
      icon: Briefcase,
      title: hi ? "MSME वित्तपोषण" : "MSME Financing",
      desc: hi
        ? "कार्यशील पूँजी, कैश क्रेडिट, ओवरड्राफ्ट और मशीनरी खरीद के लिए सुरक्षित ऋण।"
        : "Working capital, cash credit, overdrafts, and machinery term loans for small and medium enterprises.",
    },
    {
      id: "corporate",
      icon: ShieldCheck,
      title: hi ? "कॉर्पोरेट ऋण एवं व्यापार वित्त" : "Corporate Lending & Trade Finance",
      desc: hi
        ? "आपूर्ति श्रृंखला वित्त, बिल डिस्काउंटिंग और सुरक्षित कॉर्पोरेट टर्म लोन।"
        : "Structured term lending, supply-chain support, and trade finance solutions.",
    },
    {
      id: "bg",
      icon: Globe,
      title: hi ? "बैंक गारंटी (Bank Guarantees)" : "Bank Guarantees",
      desc: hi
        ? "सरकारी निविदाओं, अनुबंधों और व्यापारिक प्रतिबद्धताओं के लिए त्वरित बैंक गारंटी।"
        : "Financial and performance bank guarantees for tenders, contracts, and commercial commitments.",
    },
    {
      id: "pos",
      icon: CreditCard,
      title: hi ? "POS एवं डिजिटल भुगतान समाधान" : "POS & Payment Solutions",
      desc: hi
        ? "खुदरा दुकानों और शो-रूम के लिए POS मशीन, UPI QR कोड और त्वरित निपटान।"
        : "Point-of-Sale terminals, dynamic UPI QR codes, and merchant settlement support.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        variant="charcoal"
        eyebrow={hi ? "व्यावसायिक एवं संस्थागत बैंकिंग" : "BUSINESS & INSTITUTIONAL BANKING"}
        title={
          hi
            ? "आपके व्यवसाय को आगे बढ़ाने में आपका साथी।"
            : "Helping businesses move forward."
        }
        description={
          hi
            ? "उत्तर भारत के निर्माताओं, व्यापारियों, कृषि-उद्यमों और संस्थानों के लिए संरचित ऋण, चालू खाते और भुगतान समाधान।"
            : "Structured working capital, current accounts, trade services, and merchant solutions for North India's enterprises."
        }
        primaryCta={{
          label: hi ? "व्यावसायिक पूछताछ करें" : "Submit Business Enquiry",
          href: "#enquiry",
        }}
        secondaryCta={{
          label: hi ? "शाखा से संपर्क करें" : "Locate Business Desk",
          href: "/branches",
        }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FCEDEF] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#DC3741]" />
                </div>
                <h2 className="text-lg font-bold text-[#252525]">{item.title}</h2>
                <p className="text-sm text-[#626060] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* RERA Accounts Highlight */}
        <div
          id="rera"
          className="bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC3741]">
              {hi ? "रियल एस्टेट अनुपालन" : "REAL ESTATE COMPLIANCE"}
            </span>
            <h3 className="text-xl font-bold text-[#252525]">
              {hi ? "RERA-अनुपालित एस्क्रो एवं संग्रहण खाते" : "RERA-Compliant Accounts"}
            </h3>
            <p className="text-sm text-[#626060] leading-relaxed">
              {hi
                ? "रियल एस्टेट डेवलपर्स के लिए नियामक दिशानिर्देशों के अनुरूप समर्पित संग्रहण, RERA (70%) और लेन-देन खाते।"
                : "Dedicated collection, RERA retention (70%), and operational current accounts structured for regulatory compliance."}
            </p>
          </div>
          <a
            href="#enquiry"
            className="shrink-0 px-5 py-3 text-sm font-semibold text-white bg-[#252525] hover:bg-[#DC3741] rounded-md transition-colors text-center"
          >
            {hi ? "विशेषज्ञ से बात करें" : "Request Corporate Callback"}
          </a>
        </div>
      </section>

      {/* Business Enquiry Form */}
      <section id="enquiry" className="bg-white border-t border-[#EAE8E6] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-[#252525]">
              {hi ? "व्यावसायिक बैंकिंग पूछताछ" : "Business Banking Enquiry"}
            </h2>
            <p className="text-sm text-[#626060]">
              {hi
                ? "अपनी व्यावसायिक आवश्यकता साझा करें (प्रदर्शन फॉर्म)।"
                : "Share your enterprise requirements using this interactive demonstration form."}
            </p>
          </div>
          <EnquiryForm
            locale={loc}
            dict={dict.forms}
            defaultTopic={hi ? "व्यावसायिक बैंकिंग एवं MSME" : "Business Banking & MSME"}
          />
        </div>
      </section>
    </div>
  );
}
