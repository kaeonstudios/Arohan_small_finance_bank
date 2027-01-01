import type { Metadata } from "next";
import { Landmark, Users, HeartHandshake, Leaf } from "lucide-react";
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
        ? "आरोहण के बारे में | आरोहण स्मॉल फाइनेंस बैंक"
        : "About Us | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/about`, languages: { en: "/en/about", hi: "/hi/about" } },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const leadership = [
    { name: hi ? "अरविंद मेहता" : "Arvind Mehta", role: hi ? "अध्यक्ष (कांसेप्ट)" : "Chairperson (Concept)" },
    { name: hi ? "सुनीता गिल" : "Sunita Gill", role: hi ? "प्रबंध निदेशक एवं सीईओ" : "Managing Director & CEO" },
    { name: hi ? "राजीव कपूर" : "Rajiv Kapoor", role: hi ? "कार्यकारी निदेशक" : "Executive Director" },
    { name: hi ? "नेहा शर्मा" : "Neha Sharma", role: hi ? "मुख्य वित्तीय अधिकारी" : "Chief Financial Officer" },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "संस्थान परिचय" : "ABOUT AAROHAN"}
        title={
          hi
            ? "बेहतर कल के लिए बैंकिंग।"
            : "Banking for a Better Tomorrow."
        }
        description={
          hi
            ? "आरोहण टावर्स, सेक्टर 17, चंडीगढ़ में मुख्यालय वाली एक काल्पनिक उत्तर भारतीय स्मॉल फाइनेंस बैंक अवधारणा, जो परिवारों, किसानों और MSMEs के लिए आधुनिक डिजिटल बैंकिंग प्रदर्शित करती है।"
            : "Headquartered at Aarohan Towers, Sector 17, Chandigarh, this fictional Small Finance Bank concept demonstrates relationship-led banking for North Indian households and enterprises."
        }
        primaryCta={{ label: hi ? "शाखा नेटवर्क" : "Branch Network", href: "/branches" }}
        secondaryCta={{ label: hi ? "करियर" : "Careers", href: "/careers" }}
      />

      <section className="bg-white border-b border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-[#DC3741]" />
            <h2 className="text-2xl font-bold text-[#252525]">
              {hi ? "नेतृत्व (काल्पनिक अवधारणा)" : "Leadership (Concept Profile)"}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadership.map((leader) => (
              <div
                key={leader.name}
                className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-5 space-y-1.5"
              >
                <div className="text-base font-bold text-[#252525]">{leader.name}</div>
                <div className="text-xs font-medium text-[#DC3741]">{leader.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-[#EAE8E6] p-6 space-y-2">
          <Landmark className="w-5 h-5 text-[#DC3741]" />
          <h3 className="text-lg font-bold text-[#252525]">
            {hi ? "दृष्टि एवं मिशन" : "Vision & Mission"}
          </h3>
          <p className="text-sm text-[#626060] leading-relaxed">
            {hi
              ? "मध्यम-आय परिवारों, किसानों और MSMEs को सहज, पारदर्शी और स्थानीय रूप से सुलभ बैंकिंग सेवाएँ प्रदान करना।"
              : "To deliver clear, accessible, relationship-first banking for families, farmers, and MSMEs across North India."}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#EAE8E6] p-6 space-y-2">
          <HeartHandshake className="w-5 h-5 text-[#DC3741]" />
          <h3 className="text-lg font-bold text-[#252525]">
            {hi ? "सामुदायिक पहल" : "Community Initiatives"}
          </h3>
          <p className="text-sm text-[#626060] leading-relaxed">
            {hi
              ? "अर्ध-शहरी और ग्रामीण समुदायों में वित्तीय साक्षरता और डिजिटल सुरक्षा जागरूकता को बढ़ावा।"
              : "Promoting financial literacy, digital safety awareness, and inclusive branch access in semi-urban communities."}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#EAE8E6] p-6 space-y-2">
          <Leaf className="w-5 h-5 text-[#DC3741]" />
          <h3 className="text-lg font-bold text-[#252525]">
            {hi ? "जिम्मेदार बैंकिंग" : "Responsible Banking"}
          </h3>
          <p className="text-sm text-[#626060] leading-relaxed">
            {hi
              ? "कागज़-रहित डिजिटल ऑनबोर्डिंग, पारदर्शी दरें और नैतिक ऋण मूल्यांकन।"
              : "Paperless digital workflows, transparent sample rate schedules, and disciplined underwriting."}
          </p>
        </div>
      </section>
    </div>
  );
}
