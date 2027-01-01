import type { Metadata } from "next";
import { FileText, BarChart3, PieChart, Shield, Mail } from "lucide-react";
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
        ? "निवेशक संबंध | आरोहण स्मॉल फाइनेंस बैंक"
        : "Investor Relations | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/investors`, languages: { en: "/en/investors", hi: "/hi/investors" } },
  };
}

export default async function InvestorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const sections = [
    {
      id: "reports",
      icon: FileText,
      title: hi ? "वार्षिक रिपोर्ट (अवधारणा)" : "Annual Reports (Concept)",
      desc: hi
        ? "इस काल्पनिक बैंकिंग वेबसाइट अवधारणा में वार्षिक रिपोर्ट और प्रशासनिक प्रकटीकरण का नमूना प्रारूप।"
        : "Conceptual layout for audited financial statements, board reports, and annual disclosures.",
    },
    {
      id: "results",
      icon: BarChart3,
      title: hi ? "वित्तीय परिणाम (अवधारणा)" : "Financial Results (Concept)",
      desc: hi
        ? "तिमाही और वार्षिक वित्तीय परिणाम तथा निवेशक प्रस्तुतियाँ।"
        : "Structured hub for quarterly and annual financial results and investor presentations.",
    },
    {
      id: "shareholding",
      icon: PieChart,
      title: hi ? "शेयरधारिता विवरण" : "Shareholding Information",
      desc: hi
        ? "शेयरधारिता पैटर्न और रजिस्ट्रार संपर्क विवरण (केवल काल्पनिक डेमो)।"
        : "Shareholding pattern and registrar contact placeholders for this fictional concept.",
    },
    {
      id: "governance",
      icon: Shield,
      title: hi ? "कॉर्पोरेट प्रशासन" : "Corporate Governance",
      desc: hi
        ? "बोर्ड समितियाँ, आचार संहिता, सतर्कता तंत्र और प्रशासनिक नीतियाँ।"
        : "Board committees, code of conduct, vigil mechanism, and governance policies.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        variant="charcoal"
        eyebrow={hi ? "निवेशक संबंध" : "INVESTOR RELATIONS"}
        title={
          hi
            ? "पारदर्शी कॉर्पोरेट प्रशासन और प्रकटीकरण।"
            : "Transparent governance and stakeholder disclosures."
        }
        description={
          hi
            ? "आरोहण स्मॉल फाइनेंस बैंक अवधारणा के लिए निवेशक संबंध और प्रशासनिक संरचना।"
            : "Conceptual investor relations and corporate governance structure for Aarohan Small Finance Bank."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 gap-6">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div key={sec.id} id={sec.id} className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3">
              <Icon className="w-5 h-5 text-[#DC3741]" />
              <h2 className="text-lg font-bold text-[#252525]">{sec.title}</h2>
              <p className="text-sm text-[#626060] leading-relaxed">{sec.desc}</p>
            </div>
          );
        })}
      </section>

      <section id="disclosures" className="bg-white border-t border-[#EAE8E6] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-[#DC3741]">
            <Mail className="w-5 h-5" />
            <h3 className="text-lg font-bold text-[#252525]">
              {hi ? "निवेशक संपर्क (प्लेसहोल्डर)" : "Investor Contacts (Placeholder)"}
            </h3>
          </div>
          <p className="text-sm text-[#626060]">
            {hi
              ? "आरोहण टावर्स, सेक्टर 17, चंडीगढ़ – 160017 | दूरभाष: +91 172 XXX XXXX | ईमेल: care@aarohanbank.example"
              : "Aarohan Towers, Sector 17, Chandigarh – 160017 | Tel: +91 172 XXX XXXX | Email: care@aarohanbank.example"}
          </p>
        </div>
      </section>
    </div>
  );
}
