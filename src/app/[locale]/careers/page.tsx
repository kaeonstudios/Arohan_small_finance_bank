import type { Metadata } from "next";
import Link from "next/link";
import { Users, Briefcase, MapPin } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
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
        ? "करियर | आरोहण स्मॉल फाइनेंस बैंक"
        : "Careers | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/careers`, languages: { en: "/en/careers", hi: "/hi/careers" } },
  };
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const tracks = [
    {
      icon: Users,
      title: hi ? "शाखा बैंकिंग एवं ग्राहक संबंध" : "Branch Banking & Relationship Management",
      desc: hi
        ? "शाखा प्रबंधक, रिलेशनशिप ऑफिसर और ग्राहक सेवा विशेषज्ञ।"
        : "Branch Managers, Relationship Officers, and Customer Service Executives across North India.",
    },
    {
      icon: Briefcase,
      title: hi ? "MSME, कृषि एवं खुदरा ऋण" : "MSME, Agri & Retail Credit",
      desc: hi
        ? "क्रेडिट अंडरराइटिंग, कृषि वित्त और व्यावसायिक विकास भूमिकाएँ।"
        : "Credit Analysts, Agri-Finance Officers, and MSME Business Development Managers.",
    },
    {
      icon: MapPin,
      title: hi ? "डिजिटल बैंकिंग, आईटी एवं संचालन" : "Digital Banking, IT & Operations",
      desc: hi
        ? "कोर बैंकिंग, डिजिटल चैनल, जोखिम प्रबंधन और अनुपालन।"
        : "Core banking technology, digital channels, risk management, and compliance teams.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "करियर" : "CAREERS"}
        title={
          hi
            ? "रिलेशनशिप बैंकिंग में एक सार्थक करियर बनाएँ।"
            : "Build a purposeful career in relationship banking."
        }
        description={
          hi
            ? "चंडीगढ़, पंजाब, हरियाणा, दिल्ली और राजस्थान में हमारे शाखा नेटवर्क और कॉर्पोरेट टीम के अवसर देखें।"
            : "Explore conceptual career tracks across our Chandigarh headquarters and regional branches."
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-6">
        {tracks.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.title} className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3">
              <Icon className="w-5 h-5 text-[#DC3741]" />
              <h2 className="text-lg font-bold text-[#252525]">{t.title}</h2>
              <p className="text-sm text-[#626060] leading-relaxed">{t.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="bg-white border-t border-[#EAE8E6] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-[#252525]">
              {hi ? "भर्ती पूछताछ (डेमो)" : "Recruitment Enquiry (Demo)"}
            </h3>
            <p className="text-sm text-[#626060]">
              {hi
                ? "यह एक काल्पनिक अवधारणा पृष्ठ है। पूछताछ के लिए संपर्क पृष्ठ का उपयोग करें।"
                : "Use our interactive enquiry form to test the recruitment contact workflow."}
            </p>
          </div>
          <Link
            href={getLocalizedHref("/contact", loc)}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors shrink-0"
          >
            {hi ? "संपर्क करें" : "Contact HR Desk"}
          </Link>
        </div>
      </section>
    </div>
  );
}
