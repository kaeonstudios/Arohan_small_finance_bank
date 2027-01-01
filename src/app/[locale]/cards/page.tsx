import type { Metadata } from "next";
import { CreditCard, ShieldCheck, Lock, Globe } from "lucide-react";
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
        ? "डेबिट कार्ड सेवाएँ | आरोहण स्मॉल फाइनेंस बैंक"
        : "Debit Cards | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/cards`, languages: { en: "/en/cards", hi: "/hi/cards" } },
  };
}

export default async function CardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const hi = loc === "hi";

  const cards = [
    {
      name: hi ? "RuPay क्लासिक डेबिट कार्ड" : "RuPay Classic Debit Card",
      desc: hi
        ? "दैनिक एटीएम निकासी, POS खरीदारी और सुरक्षित ऑनलाइन भुगतान के लिए।"
        : "Reliable everyday ATM access, retail POS purchases, and domestic e-commerce payments.",
    },
    {
      name: hi ? "RuPay प्लैटिनम डेबिट कार्ड" : "RuPay Platinum Debit Card",
      desc: hi
        ? "उच्च लेन-देन सीमा, कॉन्टैक्टलेस टैप-एंड-पे और चुनिंदा लाउंज व मर्चेंट लाभ।"
        : "Higher daily limits, contactless tap-and-pay convenience, and select RuPay Platinum privileges.",
    },
    {
      name: hi ? "बिज़नेस डेबिट कार्ड" : "Business Debit Card",
      desc: hi
        ? "चालू खाताधारकों और व्यापारियों के लिए समर्पित व्यावसायिक व्यय प्रबंधन।"
        : "Designed for current account holders to manage business purchases and cash access.",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "कार्ड सेवाएँ" : "CARDS"}
        title={
          hi
            ? "हर भुगतान के लिए सुरक्षित और सरल डेबिट कार्ड।"
            : "Debit cards built for everyday convenience and control."
        }
        description={
          hi
            ? "कॉन्टैक्टलेस भुगतान, एटीएम नेटवर्क और तुरंत कार्ड सीमा प्रबंधन के साथ सुरक्षित लेन-देन।"
            : "Shop across India, withdraw cash, and manage transaction limits effortlessly with built-in security."
        }
        secondaryCta={{ label: hi ? "कार्ड सुरक्षा मार्गदर्शिका" : "Card Security Tips", href: "/security" }}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.name} className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4">
            <div className="h-36 rounded-xl bg-gradient-to-br from-[#252525] via-[#3A2226] to-[#701E32] p-5 flex flex-col justify-between text-white">
              <div className="flex justify-between items-center text-[11px] text-[#F8BB86] font-semibold">
                <span>Aarohan Small Finance Bank</span>
                <CreditCard className="w-4 h-4" />
              </div>
              <div className="text-sm font-bold">{c.name}</div>
            </div>
            <p className="text-sm text-[#626060] leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-white border-y border-[#EAE8E6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: hi ? "पिन और OTP गोपनीयता" : "PIN & OTP Privacy",
              desc: hi ? "अपना एटीएम पिन, CVV या OTP कभी किसी के साथ साझा न करें।" : "Never share your ATM PIN, CVV, or OTP with anyone over phone or SMS.",
            },
            {
              icon: Lock,
              title: hi ? "तुरंत कार्ड नियंत्रण" : "Instant Card Controls",
              desc: hi ? "आरोहण मोबाइल ऐप से घरेलू, अंतर्राष्ट्रीय और ई-कॉमर्स सीमा सेट करें।" : "Enable or disable domestic, contactless, and e-commerce channels anytime.",
            },
            {
              icon: Globe,
              title: hi ? "कार्ड खोने पर तुरंत रिपोर्ट" : "Report Lost Card Immediately",
              desc: hi ? "कार्ड गुम होने पर तुरंत 1800-XXX-XXXX (प्लेसहोल्डर) पर सूचित करें।" : "Report lost or stolen cards immediately via our placeholder helpline 1800-XXX-XXXX.",
            },
          ].map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.title} className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-5 space-y-2">
                <Icon className="w-5 h-5 text-[#DC3741]" />
                <h3 className="text-base font-bold text-[#252525]">{tip.title}</h3>
                <p className="text-xs text-[#626060] leading-relaxed">{tip.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "कार्ड सामान्य प्रश्न" : "Card FAQs"}
        </h2>
        <FAQAccordion items={FAQS.slice(2, 5)} locale={loc} />
      </section>
    </div>
  );
}
