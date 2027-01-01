import type { Metadata } from "next";
import Image from "next/image";
import { Globe, Send, Landmark, Home } from "lucide-react";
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
        ? "NRI बैंकिंग | आरोहण स्मॉल फाइनेंस बैंक"
        : "NRI Banking | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/nri-banking`, languages: { en: "/en/nri-banking", hi: "/hi/nri-banking" } },
  };
}

export default async function NRIBankingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const nriProducts = [
    {
      icon: Landmark,
      title: hi ? "NRE बचत एवं चालू खाते" : "NRE Savings & Current Accounts",
      desc: hi
        ? "विदेशी आय को भारतीय रुपये में रखने के लिए पूर्णतः प्रत्यावर्तनीय (repatriable) खाते।"
        : "Fully repatriable Indian Rupee accounts for parking overseas earnings with seamless digital access.",
    },
    {
      icon: Globe,
      title: hi ? "NRO बचत एवं चालू खाते" : "NRO Savings & Current Accounts",
      desc: hi
        ? "भारत में अर्जित आय (किराया, लाभांश, पेंशन) के प्रबंधन के लिए उपयुक्त खाते।"
        : "Manage income earned in India such as rent, dividends, or family support smoothly.",
    },
    {
      icon: Landmark,
      title: hi ? "NRE एवं NRO सावधि जमा" : "NRE & NRO Fixed Deposits",
      desc: hi
        ? "लचीली अवधि और स्थिर प्रतिफल के साथ सुरक्षित भारतीय जमा विकल्प।"
        : "Secure term deposits in INR with flexible tenures and nomination support.",
    },
    {
      icon: Send,
      title: hi ? "प्रेषण (Remittance) सेवाएँ" : "Remittance Services",
      desc: hi
        ? "SWIFT और अधिकृत चैनलों के माध्यम से भारत में परिवार को सुरक्षित धन प्रेषण।"
        : "Reliable inward remittance channels to send funds to your family in India.",
    },
    {
      icon: Home,
      title: hi ? "NRI गृह एवं संपत्ति ऋण" : "NRI Loans",
      desc: hi
        ? "भारत में घर खरीदने या निर्माण के लिए पारदर्शी NRI गृह ऋण सहायता।"
        : "Housing and property-backed financing for Non-Resident Indians investing back home.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "अनिवासी भारतीय (NRI) सेवाएँ" : "NRI BANKING"}
        title={
          hi
            ? "भारत से आपके वित्तीय संबंधों को बनाए रखें।"
            : "Your financial connection to India."
        }
        description={
          hi
            ? "विदेश में रहते हुए भी पंजाब और भारत में अपने परिवार, संपत्ति और निवेश से जुड़े रहें।"
            : "Stay closely connected to your family, property, and investments in India with dedicated NRE, NRO, and remittance services."
        }
        primaryCta={{ label: hi ? "संपर्क करें" : "Connect with NRI Desk", href: "/contact" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#EAE8E6]">
            <Image
              src="/images/nri-banking.jpg"
              alt={hi ? "विदेश से परिवार के साथ वीडियो कॉल पर भारतीय पेशेवर" : "Indian-origin professional on a video call with parents"}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {nriProducts.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-[#EAE8E6] p-5 space-y-2"
              >
                <Icon className="w-5 h-5 text-[#DC3741]" />
                <h2 className="text-base font-bold text-[#252525]">{item.title}</h2>
                <p className="text-xs text-[#626060] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "NRI बैंकिंग सामान्य प्रश्न" : "NRI Banking FAQs"}
        </h2>
        <FAQAccordion items={FAQS.slice(0, 3)} locale={loc} />
      </section>
    </div>
  );
}
