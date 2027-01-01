import type { Metadata } from "next";
import Link from "next/link";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  HelpCircle,
  ArrowRight,
  Building2,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { FAQS } from "@/data/faqs";
import { PageBanner } from "@/components/banking/PageBanner";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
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
        ? "संपर्क करें एवं ग्राहक सहायता | आरोहण स्मॉल फाइनेंस बैंक"
        : "Contact Us & Customer Support | Aarohan Small Finance Bank",
    alternates: { canonical: `/${loc}/contact`, languages: { en: "/en/contact", hi: "/hi/contact" } },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(loc);
  const hi = loc === "hi";

  const quickAccess = [
    {
      icon: PhoneCall,
      title: hi ? "ग्राहक सेवा (Customer Care)" : "Customer Care",
      value: dict.brand.tollFree,
      desc: hi ? "सोमवार–शनिवार, सुबह 9:30–शाम 5:30" : "Monday–Saturday, 9:30 AM–5:30 PM",
      href: null,
    },
    {
      icon: PhoneCall,
      title: hi ? "टोल-फ्री बैंकिंग सहायता" : "Toll-Free Banking Support",
      value: dict.brand.tollFree,
      desc: hi ? "सामान्य खाता और सेवा पूछताछ" : "General account and service enquiries",
      href: null,
    },
    {
      icon: Building2,
      title: hi ? "व्यावसायिक बैंकिंग" : "Business Banking",
      value: dict.brand.altPhone,
      desc: hi ? "MSME और चालू खाता सहायता" : "MSME and current account assistance",
      href: null,
    },
    {
      icon: Mail,
      title: hi ? "ईमेल सहायता" : "Email Support",
      value: dict.brand.supportEmail,
      desc: hi ? "लिखित पूछताछ और दस्तावेज़ मार्गदर्शन" : "Written enquiries and documentation guidance",
      href: `mailto:${dict.brand.supportEmail}`,
    },
    {
      icon: ShieldAlert,
      title: hi ? "धोखाधड़ी की रिपोर्ट करें" : "Report Fraud",
      value: hi ? "सुरक्षा केंद्र" : "Security Centre",
      desc: hi ? "संदिग्ध गतिविधि और फ़िशिंग मार्गदर्शन" : "Fraud prevention and reporting guidelines",
      href: getLocalizedHref("/security", loc),
    },
    {
      icon: MapPin,
      title: hi ? "शाखा खोजें" : "Branch Locator",
      value: hi ? "सभी शाखाएँ" : "Find a Branch",
      desc: hi ? "निकटतम आरोहण शाखा का पता लगाएँ" : "Locate your nearest Aarohan branch",
      href: getLocalizedHref("/branches", loc),
    },
    {
      icon: HelpCircle,
      title: hi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions",
      value: hi ? "सामान्य प्रश्न" : "View FAQs",
      desc: hi ? "खातों, जमा और ऋण से जुड़े उत्तर" : "Answers on accounts, deposits and loans",
      href: "#faqs",
    },
  ];

  return (
    <div>
      <PageBanner
        locale={loc}
        eyebrow={hi ? "ग्राहक सहायता" : "CUSTOMER SUPPORT"}
        title={hi ? "हम आपकी सहायता के लिए उपलब्ध हैं।" : "We're here to help you."}
        description={
          hi
            ? "ग्राहक सेवा संपर्क, त्वरित सहायता लिंक, शाखा मार्गदर्शन और शिकायत निवारण विवरण।"
            : "Reach our customer care desk, quick support channels, regional branches, or grievance escalation information."
        }
      />

      {/* Customer Support Quick Access */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "त्वरित ग्राहक सहायता" : "Customer Support Quick Access"}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickAccess.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="bg-white rounded-xl border border-[#EAE8E6] p-5 space-y-2 h-full hover:border-[#DC3741] transition-colors">
                <Icon className="w-5 h-5 text-[#DC3741]" />
                <div className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
                  {item.title}
                </div>
                <div className="text-sm font-bold text-[#252525] flex items-center gap-1">
                  <span>{item.value}</span>
                  {item.href && <ArrowRight className="w-3.5 h-3.5 text-[#DC3741]" />}
                </div>
                <p className="text-xs text-[#626060]">{item.desc}</p>
              </div>
            );

            if (!item.href) return <div key={item.title}>{inner}</div>;
            if (item.href.startsWith("mailto:") || item.href.startsWith("#")) {
              return (
                <a key={item.title} href={item.href}>
                  {inner}
                </a>
              );
            }
            return (
              <Link key={item.title} href={item.href}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#252525]">
              {hi ? "पंजीकृत कार्यालय एवं संपर्क" : "Registered Office & Support"}
            </h2>
            <div className="space-y-3 text-sm text-[#626060]">
              <div className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-[#DC3741] shrink-0" />
                <div>
                  <span className="font-semibold text-[#252525]">{dict.brand.tollFree}</span>
                  <span className="mx-2">•</span>
                  <span className="font-semibold text-[#252525]">{dict.brand.altPhone}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#DC3741] shrink-0" />
                <div className="flex flex-wrap gap-x-2">
                  <a href={`mailto:${dict.brand.email}`} className="hover:text-[#DC3741] underline-offset-2 hover:underline">
                    {dict.brand.email}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${dict.brand.supportEmail}`} className="hover:text-[#DC3741] underline-offset-2 hover:underline">
                    {dict.brand.supportEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#DC3741] shrink-0" />
                <span>{dict.brand.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#DC3741] shrink-0 mt-1" />
                <span>{dict.brand.hq}</span>
              </div>
            </div>
          </div>

          <div id="grievance" className="bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#DC3741]">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="text-lg font-bold text-[#252525]">
                {hi ? "शिकायत निवारण" : "Grievance Information"}
              </h2>
            </div>
            <p className="text-xs text-[#626060] leading-relaxed">
              {hi
                ? "यदि आपकी पूछताछ का समाधान मानक सहायता के माध्यम से नहीं होता है, तो आप लिख सकते हैं: care@aarohanbank.example।"
                : "If your query is not resolved through standard support, you may write to our grievance desk at care@aarohanbank.example."}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm locale={loc} dict={dict.forms} />
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="max-w-4xl mx-auto px-4 sm:px-6 pb-14 space-y-6">
        <h2 className="text-2xl font-bold text-[#252525]">
          {hi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
        </h2>
        <FAQAccordion items={FAQS} locale={loc} />
      </section>
    </div>
  );
}
