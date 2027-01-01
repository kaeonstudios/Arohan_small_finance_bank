import type { Metadata } from "next";
import { HeartPulse, Shield, Car, Plane, Home, Building2 } from "lucide-react";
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
        ? "बीमा सेवाएँ | आरोहण स्मॉल फाइनेंस बैंक"
        : "Insurance Services | Aarohan Small Finance Bank",
    alternates: {
      canonical: `/${loc}/insurance`,
      languages: { en: "/en/insurance", hi: "/hi/insurance" },
    },
  };
}

export default async function InsurancePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const insuranceLines = [
    {
      icon: Shield,
      title: hi ? "जीवन बीमा (Life Insurance)" : "Life Insurance",
      desc: hi
        ? "परिवार की दीर्घकालिक वित्तीय सुरक्षा के लिए टर्म प्रोटेक्शन और बचत योजनाएँ।"
        : "Term protection and family security plans distributed through partner life insurers.",
    },
    {
      icon: HeartPulse,
      title: hi ? "स्वास्थ्य बीमा (Health Insurance)" : "Health Insurance",
      desc: hi
        ? "अस्पताल में भर्ती, गंभीर बीमारी और पारिवारिक चिकित्सा सुरक्षा के लिए कैशलेस कवरेज।"
        : "Individual and family floater medical coverage for hospitalization and critical care.",
    },
    {
      icon: Car,
      title: hi ? "मोटर बीमा (Motor Insurance)" : "Motor Insurance",
      desc: hi
        ? "दोपहिया, निजी कार और वाणिज्यिक वाहनों के लिए व्यापक एवं थर्ड-पार्टी बीमा।"
        : "Comprehensive and third-party coverage for two-wheelers, cars, and commercial vehicles.",
    },
    {
      icon: Plane,
      title: hi ? "यात्रा बीमा (Travel Insurance)" : "Travel Insurance",
      desc: hi
        ? "घरेलू और अंतर्राष्ट्रीय यात्रा के दौरान चिकित्सा और सामान सुरक्षा।"
        : "Domestic and overseas travel coverage for medical emergencies and trip disruptions.",
    },
    {
      icon: Home,
      title: hi ? "गृह बीमा (Home Insurance)" : "Home Insurance",
      desc: hi
        ? "प्राकृतिक आपदाओं, आग और चोरी से आपके घर और घरेलू सामान की सुरक्षा।"
        : "Protect your residential structure and household contents against unforeseen risks.",
    },
    {
      icon: Building2,
      title: hi ? "वाणिज्यिक बीमा (Commercial Insurance)" : "Commercial Insurance",
      desc: hi
        ? "MSMEs, दुकानों, गोदामों और औद्योगिक परिसंपत्तियों के लिए व्यवसाय सुरक्षा।"
        : "Fire, transit, shopkeeper, and asset protection policies for MSMEs and enterprises.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "बीमा समाधान" : "INSURANCE"}
        title={
          hi
            ? "परिवार, स्वास्थ्य और व्यवसाय के लिए समग्र सुरक्षा।"
            : "Protection for your family, health, and enterprise."
        }
        description={
          hi
            ? "पंजीकृत साझेदार बीमा कंपनियों के माध्यम से जीवन, स्वास्थ्य, मोटर, यात्रा, गृह और वाणिज्यिक बीमा।"
            : "Life, health, motor, travel, home, and commercial insurance distributed through registered partner insurers."
        }
        primaryCta={{ label: hi ? "संपर्क करें" : "Request Callback", href: "/contact" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {insuranceLines.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#FCEDEF] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#DC3741]" />
              </div>
              <h2 className="text-lg font-bold text-[#252525]">{item.title}</h2>
              <p className="text-sm text-[#626060] leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
