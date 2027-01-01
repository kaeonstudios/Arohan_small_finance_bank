import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Ban,
  Smartphone,
  PhoneCall,
  TrendingDown,
  MailWarning,
  UserX,
  ShieldCheck,
  Sprout,
  Store,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import {
  FARMER_FINANCE_CARDS,
  FRAUD_AWARENESS_CARDS,
  SMALL_BUSINESS_CARDS,
  type FraudCardItem,
} from "@/data/carousels";
import { getLocalizedHref } from "@/lib/localization";
import { HorizontalCardCarousel } from "@/components/carousels/HorizontalCardCarousel";
import { Reveal } from "@/components/motion/MotionPrimitives";

function FraudIcon({ name }: { name: FraudCardItem["iconName"] }) {
  const cls = "w-5 h-5 text-[#DC3741]";
  switch (name) {
    case "ban":
      return <Ban className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "phone-call":
      return <PhoneCall className={cls} />;
    case "trending-down":
      return <TrendingDown className={cls} />;
    case "mail-warning":
      return <MailWarning className={cls} />;
    default:
      return <UserX className={cls} />;
  }
}

export function FraudAwarenessCarousel({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              <ShieldCheck className="w-4 h-4" />
              <span>{hi ? "धोखाधड़ी से बचाव" : "FRAUD AWARENESS"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
              {hi ? "सतर्क रहें। सुरक्षित रहें।" : "Stay Alert. Stay Secure."}
            </h2>
            <p className="text-sm sm:text-base text-[#626060] mt-2">
              {hi
                ? "वित्तीय धोखाधड़ी को पहचानना आपके धन की सुरक्षा की ओर पहला कदम है।"
                : "Recognising financial fraud is the first step towards protecting your money."}
            </p>
          </div>
          <Link
            href={getLocalizedHref("/security", locale)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#252525] hover:bg-[#DC3741] rounded-md transition-colors shrink-0 self-start md:self-auto"
          >
            <span>{hi ? "सुरक्षा केंद्र देखें" : "Visit Security Centre"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <HorizontalCardCarousel ariaLabel={hi ? "धोखाधड़ी जागरूकता" : "Fraud awareness cards"}>
          {FRAUD_AWARENESS_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-6 flex flex-col justify-between h-full hover:border-[#DC3741]/60 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#FCEDEF] flex items-center justify-center">
                    <FraudIcon name={card.iconName} />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A92032] bg-[#FCEDEF] px-2.5 py-1 rounded-full">
                    {hi ? card.category_label_hi : card.category_label_en}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#252525]">
                    {hi ? card.title_hi : card.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#626060] mt-1.5 leading-relaxed">
                    {hi ? card.description_hi : card.description_en}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#EAE8E6] text-xs">
                  <div>
                    <span className="font-bold text-[#252525]">
                      {hi ? "क्या ध्यान दें: " : "Watch out for: "}
                    </span>
                    <span className="text-[#626060]">
                      {hi ? card.watch_out_hi : card.watch_out_en}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#DC3741]">
                      {hi ? "सुरक्षित रहें: " : "How to stay safe: "}
                    </span>
                    <span className="text-[#252525]">
                      {hi ? card.stay_safe_hi : card.stay_safe_en}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#EAE8E6]">
                <Link
                  href={getLocalizedHref(card.destination, locale)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC3741] hover:text-[#A92032]"
                >
                  <span>{hi ? card.cta_label_hi : card.cta_label_en}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </HorizontalCardCarousel>
      </div>
    </section>
  );
}

export function FarmersSupportCarousel({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="bg-[#FAF8F5] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              <Sprout className="w-4 h-4" />
              <span>{hi ? "कृषि एवं ग्रामीण वित्त" : "FARMERS & RURAL FINANCE"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
              {hi
                ? "हर फसल के साथ, विकास की नई उम्मीद।"
                : "Supporting Every Season of Growth."}
            </h2>
            <p className="text-sm sm:text-base text-[#626060] mt-2">
              {hi
                ? "पंजाब और हरियाणा के किसानों, कृषि श्रमिकों और ग्रामीण उद्यमों के लिए वित्तीय समाधान।"
                : "Financial solutions for farmers, agricultural workers and rural enterprises."}
            </p>
          </div>
          <Link
            href={getLocalizedHref("/loans/agriculture-loans", locale)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] shrink-0"
          >
            <span>{hi ? "सभी कृषि उत्पाद देखें" : "Explore Agriculture Finance"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <HorizontalCardCarousel ariaLabel={hi ? "किसान वित्तीय सहायता" : "Farmers financial support"}>
          {FARMER_FINANCE_CARDS.map((card) => (
            <article
              key={card.id}
              className="group bg-white rounded-2xl border border-[#EAE8E6] overflow-hidden flex flex-col justify-between h-full hover:border-[#DC3741]/60 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EAE8E6] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={hi ? card.alt_hi : card.alt_en}
                    fill
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-[#252525]">
                    {hi ? card.title_hi : card.title_en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#626060] leading-relaxed">
                    {hi ? card.description_hi : card.description_en}
                  </p>

                  <ul className="space-y-1 text-xs text-[#252525] pt-1">
                    {(hi ? card.benefits_hi : card.benefits_en).map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-[#EAE8E6] space-y-1 text-[11px] text-[#626060]">
                    <div>
                      <strong className="text-[#252525]">
                        {hi ? "पात्रता: " : "Eligibility: "}
                      </strong>
                      {hi ? card.eligibility_hi : card.eligibility_en}
                    </div>
                    <div>
                      <strong className="text-[#252525]">
                        {hi ? "दस्तावेज़: " : "Documents: "}
                      </strong>
                      {hi ? card.documents_hi : card.documents_en}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <Link
                  href={getLocalizedHref(card.destination, locale)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC3741] hover:text-[#A92032]"
                >
                  <span>{hi ? card.cta_label_hi : card.cta_label_en}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </HorizontalCardCarousel>
      </div>
    </section>
  );
}

export function SmallBusinessCarousel({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              <Store className="w-4 h-4" />
              <span>{hi ? "लघु व्यवसाय एवं उद्यमी" : "LOCAL SMALL BUSINESSES"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
              {hi
                ? "छोटे व्यवसायों के बड़े सपने।"
                : "Big Dreams Start with Small Businesses."}
            </h2>
            <p className="text-sm sm:text-base text-[#626060] mt-2">
              {hi
                ? "स्थानीय दुकानदारों, व्यापारियों और लघु उद्यमों के लिए वित्तीय सहयोग।"
                : "Financial support for the people building local businesses."}
            </p>
          </div>
          <Link
            href={getLocalizedHref("/loans/business-loans", locale)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] shrink-0"
          >
            <span>{hi ? "व्यावसायिक ऋण देखें" : "Explore Business Loans"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <HorizontalCardCarousel ariaLabel={hi ? "लघु व्यवसाय ऋण" : "Small business loan cards"}>
          {SMALL_BUSINESS_CARDS.map((card) => (
            <article
              key={card.id}
              className="group bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] overflow-hidden flex flex-col justify-between h-full hover:border-[#DC3741]/60 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#EAE8E6] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={hi ? card.alt_hi : card.alt_en}
                    fill
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC3741]">
                    {hi ? card.category_label_hi : card.category_label_en}
                  </span>
                  <h3 className="text-lg font-bold text-[#252525]">
                    {hi ? card.title_hi : card.title_en}
                  </h3>
                  <p className="text-xs text-[#626060] leading-relaxed">
                    {hi ? card.description_hi : card.description_en}
                  </p>

                  <div className="pt-2 border-t border-[#EAE8E6] space-y-1.5 text-[11px]">
                    <div>
                      <strong className="text-[#252525]">
                        {hi ? "सामान्य आवश्यकता: " : "Common Need: "}
                      </strong>
                      <span className="text-[#626060]">
                        {hi ? card.requirement_hi : card.requirement_en}
                      </span>
                    </div>
                    <div>
                      <strong className="text-[#252525]">
                        {hi ? "सुझाया गया उत्पाद: " : "Suggested Product: "}
                      </strong>
                      <span className="text-[#DC3741] font-semibold">
                        {hi ? card.suggested_product_hi : card.suggested_product_en}
                      </span>
                    </div>
                    <div>
                      <strong className="text-[#252525]">
                        {hi ? "उपयोग: " : "Potential Use: "}
                      </strong>
                      <span className="text-[#626060]">
                        {hi ? card.use_of_funds_hi : card.use_of_funds_en}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <Link
                  href={getLocalizedHref(card.destination, locale)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC3741] hover:text-[#A92032]"
                >
                  <span>{hi ? card.cta_label_hi : card.cta_label_en}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </HorizontalCardCarousel>

        <p className="text-[11px] text-[#626060]">
          {hi
            ? "टिप्पणी: ये केवल उदाहरणात्मक ग्राहक यात्राएँ हैं, ऋण स्वीकृति का आश्वासन नहीं। सभी ऋण पात्रता और बैंक मूल्यांकन के अधीन हैं।"
            : "Note: These are illustrative customer journeys, not promises of automatic qualification or loan approval."}
        </p>
      </div>
    </section>
  );
}
