import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { PageBanner } from "@/components/banking/PageBanner";
import { DigitalBankingMockup } from "@/components/banking/DigitalBankingMockup";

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
        ? "डिजिटल बैंकिंग | आरोहण स्मॉल फाइनेंस बैंक"
        : "Digital Banking | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/digital-banking`, languages: { en: "/en/digital-banking", hi: "/hi/digital-banking" } },
  };
}

export default async function DigitalBankingPage({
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
        eyebrow={dict.digitalSection.eyebrow}
        title={dict.digitalSection.title}
        description={dict.digitalSection.description}
        secondaryCta={{ label: hi ? "सुरक्षा केंद्र देखें" : "Visit Security Centre", href: "/security" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {dict.digitalSection.features.map((feat, i) => (
              <div
                key={feat.title}
                id={i === 0 ? "mobile" : i === 3 ? "rekyc" : undefined}
                className="bg-white rounded-xl border border-[#EAE8E6] p-5 space-y-2"
              >
                <h2 className="text-base font-bold text-[#252525]">{feat.title}</h2>
                <p className="text-xs text-[#626060] leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#FCEDEF] border border-[#DC3741]/20 rounded-xl p-5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#DC3741] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-[#701E32]">
            <p className="font-semibold">
              {hi
                ? "सुरक्षित डिजिटल बैंकिंग मार्गदर्शन"
                : "Safe Digital Banking Guidance"}
            </p>
            <p>
              {hi
                ? "यह इंटरफ़ेस केवल जानकारी के उद्देश्य से है। कृपया कभी भी पासवर्ड, OTP या कार्ड विवरण साझा न करें।"
                : "This overview is for informational purposes. Never share your banking passwords, OTPs, or card numbers."}
            </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <DigitalBankingMockup locale={loc} notice={dict.digitalSection.mockupNotice} />
        </div>
      </section>

      <section className="bg-white border-t border-[#EAE8E6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#626060]">
            {hi
              ? "ऑनलाइन सुरक्षा और फ़िशिंग से बचाव के बारे में अधिक जानें।"
              : "Learn how to keep your mobile and internet banking credentials safe."}
          </p>
          <Link
            href={getLocalizedHref("/security", loc)}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-[#252525] hover:bg-[#DC3741] rounded-md transition-colors"
          >
            {hi ? "सुरक्षा मार्गदर्शन पढ़ें" : "Read Security Guidelines"}
          </Link>
        </div>
      </section>
    </div>
  );
}
