import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  UserPlus,
  Landmark,
  PiggyBank,
  Calculator,
  Laptop,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Building2,
  Sprout,
  Users,
  Briefcase,
  Smartphone,
  Check,
  TrendingUp,
  Lock,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import { isValidLocale, getLocalizedHref } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { LOAN_DETAILS } from "@/data/loans";
import { FEATURED_FD_SUMMARY } from "@/data/rates";
import { INSIGHTS } from "@/data/insights";
import { BilingualHero } from "@/components/hero/BilingualHero";
import { DigitalBankingMockup } from "@/components/banking/DigitalBankingMockup";
import {
  FraudAwarenessCarousel,
  FarmersSupportCarousel,
  SmallBusinessCarousel,
} from "@/components/carousels/HomepageCarousels";
import { DepositCalculator } from "@/components/calculators/DepositCalculator";
import { EMICalculator } from "@/components/calculators/EMICalculator";
import { BranchLocatorClient } from "@/components/branches/BranchLocatorClient";
import { LatestUpdatesSection } from "@/components/announcements/LatestUpdatesSection";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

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
        ? "आरोहण स्मॉल फाइनेंस बैंक | बेहतर कल के लिए बैंकिंग"
        : "Aarohan Small Finance Bank | Banking for a Better Tomorrow",
    description:
      loc === "hi"
        ? "बचत खाते, सावधि जमा, गृह ऋण, स्वर्ण ऋण, MSME, निवेश और डिजिटल बैंकिंग सेवाएँ — आरोहण स्मॉल फाइनेंस बैंक अवधारणा।"
        : "Savings accounts, fixed deposits, home loans, gold loans, MSME finance, investments, and digital banking.",
    alternates: {
      canonical: `/${loc}`,
      languages: { en: "/en", hi: "/hi" },
    },
  };
}

function QuickActionIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-[#DC3741]";
  switch (name) {
    case "user-plus":
      return <UserPlus className={cls} />;
    case "landmark":
      return <Landmark className={cls} />;
    case "piggy-bank":
      return <PiggyBank className={cls} />;
    case "calculator":
      return <Calculator className={cls} />;
    case "laptop":
      return <Laptop className={cls} />;
    default:
      return <MapPin className={cls} />;
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(loc);
  const hi = loc === "hi";

  return (
    <div className="flex flex-col">
      {/* HERO — Full-Bleed 5-Slide Cinematic Carousel */}
      <BilingualHero locale={loc} />

      {/* SECTION 01 — QUICK BANKING */}
      <section className="bg-white border-b border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {dict.quickActions.items.map((item) => (
              <StaggerItem key={item.label}>
                <Link
                  href={getLocalizedHref(item.href, loc)}
                  className="group flex flex-col items-center text-center p-4 rounded-xl border border-[#EAE8E6] bg-[#FAF8F5]/60 hover:bg-white hover:border-[#DC3741] hover:-translate-y-0.5 transition-all h-full"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FCEDEF] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <QuickActionIcon name={item.icon} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                    {item.label}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* EXPLORE BANKING — Personal, Business, NRI */}
      <section className="bg-[#FAF8F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              {dict.exploreBanking.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
              {dict.exploreBanking.title}
            </h2>
          </Reveal>

          <StaggerGrid className="grid lg:grid-cols-3 gap-6">
            {dict.exploreBanking.cards.map((card) => (
              <StaggerItem key={card.tag}>
                <Link
                  href={getLocalizedHref(card.href, loc)}
                  className="group bg-white rounded-2xl border border-[#EAE8E6] overflow-hidden flex flex-col justify-between h-full hover:border-[#DC3741]/70 hover:-translate-y-0.5 transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE8E6]">
                      <Image
                        src={card.image}
                        alt={card.tag}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC3741]">
                        {card.tag}
                      </span>
                      <h3 className="text-xl font-bold text-[#252525] mt-2 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#626060] mt-2.5 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2 flex items-center gap-1.5 text-sm font-semibold text-[#DC3741]">
                    <span>{card.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SMALL BUSINESS LOAN CAROUSEL */}
      <SmallBusinessCarousel locale={loc} />

      {/* FARMERS' FINANCIAL SUPPORT CAROUSEL */}
      <FarmersSupportCarousel locale={loc} />

      {/* FRAUD AWARENESS CAROUSEL */}
      <FraudAwarenessCarousel locale={loc} />

      {/* SECTION 02 — LOAN PROMOTIONS (8 Categories + Banner) */}
      <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.productsSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {dict.productsSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#626060] mt-2">
                {dict.productsSection.subtitle}
              </p>
            </div>
            <Link
              href={getLocalizedHref("/loans", loc)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] shrink-0"
            >
              <span>{dict.productsSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LOAN_DETAILS.map((loan) => (
              <StaggerItem key={loan.slug}>
                <Link
                  href={getLocalizedHref(`/loans/${loan.slug}`, loc)}
                  className="group bg-[#FAF8F5] rounded-2xl border border-[#EAE8E6] p-5 flex flex-col justify-between h-full hover:bg-white hover:border-[#DC3741] hover:-translate-y-0.5 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-[#DC3741] uppercase tracking-wider">
                        {loan.eyebrow[loc]}
                      </span>
                      <span className="text-[#626060]">{loan.maxTenureLabel[loc]}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                      {loan.title[loc]}
                    </h3>
                    <p className="text-xs text-[#626060] leading-relaxed">
                      {loan.shortDesc[loc]}
                    </p>
                    <div className="text-xs font-semibold text-[#252525] pt-1">
                      {hi ? "संकेतक दर:" : "Indicative Rate:"}{" "}
                      <span className="text-[#DC3741]">{loan.indicativeRate}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EAE8E6] flex items-center justify-between text-xs font-semibold text-[#DC3741]">
                    <span>{dict.productsSection.exploreCta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Promotional Banner */}
          <Reveal>
            <div className="rounded-2xl bg-[#252525] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#F8BB86]">
                  {hi ? "आरोहण ऋण समाधान" : "AAROHAN LENDING"}
                </span>
                <h3 className="text-2xl font-bold">{dict.productsSection.promoTitle}</h3>
              </div>
              <Link
                href={getLocalizedHref("/loans", loc)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors shrink-0"
              >
                <span>{dict.productsSection.promoCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <EMICalculator locale={loc} dict={dict.calculators} />
        </div>
      </section>

      {/* SECTION 03 — DEPOSIT & SAVINGS PROMOTIONS */}
      <section className="bg-[#FAF8F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <Reveal className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.depositsSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525]">
                {dict.depositsSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#626060] max-w-2xl">
                {dict.depositsSection.description}
              </p>
            </div>

            {/* Featured FD Promotional Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#EAE8E6] p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#DC3741]">
                  {hi ? "विशेष सावधि जमा" : "Featured Fixed Deposit"}
                </span>
                <Link
                  href={getLocalizedHref("/interest-rates", loc)}
                  className="text-xs font-semibold text-[#252525] underline"
                >
                  {hi ? "सभी दरें" : "All Rates"}
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="text-xs text-[#626060]">
                    {hi ? "नियमित ब्याज दर" : "Regular Rate"}
                  </div>
                  <div className="text-2xl font-bold text-[#252525]">
                    {FEATURED_FD_SUMMARY.regularRate}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#626060]">
                    {hi ? "वरिष्ठ नागरिक दर" : "Senior Citizen"}
                  </div>
                  <div className="text-2xl font-bold text-[#DC3741]">
                    {FEATURED_FD_SUMMARY.seniorRate}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-[#626060] pt-3 border-t border-[#EAE8E6]">
                <span>
                  {hi ? "अवधि:" : "Tenure:"} {FEATURED_FD_SUMMARY.tenure[loc]}
                </span>
                <span>
                  {hi ? "न्यूनतम:" : "Min:"} {FEATURED_FD_SUMMARY.minDeposit}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dict.depositsSection.schemes.map((scheme) => (
              <div
                key={scheme.title}
                className="rounded-xl border border-[#EAE8E6] bg-white p-5"
              >
                <div className="w-8 h-8 rounded-full bg-[#FCEDEF] flex items-center justify-center mb-3">
                  <Check className="w-4 h-4 text-[#DC3741]" />
                </div>
                <h3 className="text-base font-bold text-[#252525]">{scheme.title}</h3>
                <p className="text-xs text-[#626060] mt-1.5 leading-relaxed">{scheme.desc}</p>
              </div>
            ))}
          </div>

          <DepositCalculator locale={loc} dict={dict.calculators} />
        </div>
      </section>

      {/* SECTION 04 — INVESTMENT SERVICES */}
      <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {hi ? "निवेश एवं सेवानिवृत्ति" : "INVESTMENT SERVICES"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {hi ? "सजग वित्तीय भविष्य का निर्माण करें।" : "Build a more informed financial future."}
              </h2>
            </div>
            <Link
              href={getLocalizedHref("/investments", loc)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032]"
            >
              <span>{hi ? "निवेश सेवाएँ देखें" : "Explore Investments"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: hi ? "3-इन-1 डीमैट एवं ट्रेडिंग" : "3-in-1 Demat & Trading",
                desc: hi
                  ? "साझेदार ब्रोकिंग प्लेटफ़ॉर्म के साथ बैंक खाता एकीकरण।"
                  : "Integrated bank, Demat & partner broking access.",
              },
              {
                title: hi ? "ASBA द्वारा IPO आवेदन" : "IPO Applications via ASBA",
                desc: hi
                  ? "धन को खाते में ब्लॉक रखकर सहज IPO आवेदन।"
                  : "Apply to public issues while funds earn savings interest.",
              },
              {
                title: hi ? "अटल पेंशन योजना (APY)" : "Atal Pension Yojana",
                desc: hi
                  ? "संगठित सेवानिवृत्ति आय के लिए सरकारी पेंशन योजना।"
                  : "Structured government pension scheme for retirement.",
              },
              {
                title: hi ? "साझेदार इक्विटी एवं योजना" : "Partner Equity & Retirement",
                desc: hi
                  ? "तीसरे पक्ष के साझेदारों के माध्यम से निवेश विकल्प।"
                  : "Market-linked investments distributed via registered partners.",
              },
            ].map((inv) => (
              <div
                key={inv.title}
                className="rounded-xl border border-[#EAE8E6] bg-[#FAF8F5] p-5 space-y-2"
              >
                <TrendingUp className="w-5 h-5 text-[#DC3741]" />
                <h3 className="text-base font-bold text-[#252525]">{inv.title}</h3>
                <p className="text-xs text-[#626060] leading-relaxed">{inv.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-[#626060] bg-[#FAF8F5] border border-[#EAE8E6] rounded-lg px-4 py-3">
            {hi
              ? "जोखिम प्रकटीकरण: प्रतिभूति बाजार निवेश बाजार जोखिमों के अधीन हैं। बैंक तृतीय-पक्ष निवेश उत्पादों पर प्रतिफल की गारंटी नहीं देता।"
              : "Risk Disclosure: Securities market investments are subject to market risks. Third-party investment products are distributed via registered partners with no guaranteed returns."}
          </p>
        </div>
      </section>

      {/* SECTION 05 — BUSINESS BANKING */}
      <section className="bg-[#FAF8F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#EAE8E6] bg-white">
              <Image
                src="/images/hero-business.jpg"
                alt={hi ? "उत्तर भारतीय लघु उद्यमी" : "Indian business owner in workshop"}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
              {hi ? "व्यावसायिक बैंकिंग" : "BUSINESS BANKING"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252525]">
              {hi
                ? "भारत को आगे बढ़ाने वाले व्यवसायों के लिए वित्तीय सहयोग।"
                : "Financial support for businesses that move India forward."}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-semibold text-[#252525]">
              {[
                hi ? "चालू खाते" : "Current Accounts",
                hi ? "MSME ऋण" : "MSME Loans",
                hi ? "कार्यशील पूँजी" : "Working Capital",
                hi ? "व्यावसायिक सावधि जमा" : "Business Term Deposits",
                hi ? "कॉर्पोरेट ऋण" : "Corporate Lending",
                hi ? "बैंक गारंटी" : "Bank Guarantees",
                hi ? "व्यापार वित्त" : "Trade Finance",
                hi ? "प्रेषण सेवाएँ" : "Remittance Services",
                hi ? "POS एवं पेमेंट गेटवे" : "POS & Payment Gateway",
              ].map((b) => (
                <div
                  key={b}
                  className="bg-white border border-[#EAE8E6] rounded-lg px-3 py-2.5 flex items-center gap-2"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#DC3741] shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <Link
              href={getLocalizedHref("/business-banking", loc)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#252525] hover:bg-[#DC3741] rounded-md transition-colors"
            >
              <span>{hi ? "व्यावसायिक सेवाएँ देखें" : "Explore Business Banking"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 06 — DIGITAL BANKING */}
      <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.digitalSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {dict.digitalSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#626060] mt-3 leading-relaxed max-w-2xl">
                {dict.digitalSection.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {dict.digitalSection.features.map((feat) => (
                <div
                  key={feat.title}
                  className="bg-[#FAF8F5] rounded-xl border border-[#EAE8E6] p-4"
                >
                  <h3 className="text-sm font-bold text-[#252525]">{feat.title}</h3>
                  <p className="text-xs text-[#626060] mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>

            <Link
              href={getLocalizedHref("/digital-banking", loc)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
            >
              <span>{dict.digitalSection.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <DigitalBankingMockup locale={loc} notice={dict.digitalSection.mockupNotice} />
          </div>
        </div>
      </section>

      {/* SECTION 07 — SECURITY & FRAUD AWARENESS */}
      <section className="bg-[#252525] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#F8BB86] text-xs font-bold uppercase tracking-[0.15em]">
              <Lock className="w-4 h-4" />
              <span>{hi ? "सुरक्षा एवं धोखाधड़ी जागरूकता" : "SECURITY & FRAUD AWARENESS"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              {hi
                ? "आपका धन सुविधा से बढ़कर है। यह पूर्ण सुरक्षा का हकदार है।"
                : "Your money deserves more than convenience. It deserves protection."}
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              {hi
                ? "बैंक कर्मचारी कभी भी OTP, एटीएम पिन, UPI पिन, CVV या इंटरनेट बैंकिंग पासवर्ड नहीं माँगते। सुरक्षित डिजिटल भुगतान और संदिग्ध गतिविधि की रिपोर्टिंग के बारे में जानें।"
                : "A bank employee will never ask for your OTP, ATM PIN, UPI PIN, CVV, or Internet Banking password. Learn how to spot phishing, fake loan offers, and investment scams."}
            </p>
            <Link
              href={getLocalizedHref("/security", loc)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#252525] bg-[#F8BB86] hover:bg-white rounded-md transition-colors mt-2"
            >
              <span>{hi ? "सुरक्षा केंद्र देखें" : "Explore Security Centre"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-3.5 text-xs">
            {[
              hi ? "ऑनलाइन बैंकिंग सुरक्षा" : "Online Banking Safety",
              hi ? "फ़िशिंग एवं नकली ईमेल" : "Phishing & Fake Emails",
              hi ? "नकली ऋण प्रस्ताव चेतावनी" : "Fake Loan Offer Awareness",
              hi ? "निवेश घोटालों से बचाव" : "Investment Scam Awareness",
              hi ? "OTP एवं UPI धोखाधड़ी" : "OTP & UPI Fraud Prevention",
              hi ? "अनधिकृत लेन-देन रिपोर्टिंग" : "Unauthorised Transaction Reporting",
            ].map((topic) => (
              <div
                key={topic}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 flex items-center gap-2.5"
              >
                <ShieldCheck className="w-4 h-4 text-[#F8BB86] shrink-0" />
                <span className="font-medium">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY AAROHAN & FINANCIAL IMPACT */}
      <section className="bg-[#FAF8F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#EAE8E6] bg-white">
              <Image
                src="/images/impact-agri.jpg"
                alt={hi ? "पंजाब के खेत में किसान" : "North Indian farmer in Punjab wheat fields"}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.impactSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {dict.impactSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#626060] mt-2 leading-relaxed">
                {dict.impactSection.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {dict.impactSection.areas.map((area, i) => {
                const icons = [Sprout, Briefcase, Building2, Users, Smartphone, Landmark];
                const Icon = icons[i % icons.length];
                return (
                  <div
                    key={area.title}
                    className="bg-white rounded-xl border border-[#EAE8E6] p-4 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FCEDEF] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[#DC3741]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#252525]">{area.title}</h3>
                      <p className="text-xs text-[#626060] mt-1 leading-relaxed">{area.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BRANCH LOCATOR */}
      <section className="bg-white py-16 lg:py-20 border-y border-[#EAE8E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.branchSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {dict.branchSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#626060] mt-2">
                {dict.branchSection.description}
              </p>
            </div>
            <Link
              href={getLocalizedHref("/branches", loc)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] shrink-0"
            >
              <span>{dict.branchSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <BranchLocatorClient locale={loc} dict={dict.branchSection} limit={3} />
        </div>
      </section>

      {/* NEWS & INSIGHTS */}
      <section className="bg-[#FAF8F5] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#DC3741]">
                {dict.insightsSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252525] mt-2">
                {dict.insightsSection.title}
              </h2>
            </div>
            <Link
              href={getLocalizedHref("/insights", loc)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032]"
            >
              <span>{dict.insightsSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSIGHTS.map((article) => (
              <Link
                key={article.id}
                href={getLocalizedHref(`/insights#${article.slug}`, loc)}
                className="group bg-white rounded-xl border border-[#EAE8E6] overflow-hidden flex flex-col justify-between hover:border-[#DC3741] transition-colors"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#EAE8E6]">
                    <Image
                      src={article.image}
                      alt={article.title[loc]}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#DC3741] mb-2">
                      <span>{article.categoryLabel[loc]}</span>
                      <span className="text-[#626060] font-normal">{article.readTime[loc]}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#252525] group-hover:text-[#DC3741] transition-colors leading-snug">
                      {article.title[loc]}
                    </h3>
                    <p className="text-xs text-[#626060] mt-2 line-clamp-3 leading-relaxed">
                      {article.excerpt[loc]}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#DC3741]">
                  <span>{dict.insightsSection.readMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST UPDATES */}
      <LatestUpdatesSection locale={loc} />

      {/* FINAL CTA */}
      <section className="bg-white py-16 border-t border-[#EAE8E6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="w-12 h-1 bg-[#DC3741] mx-auto rounded-full" />
          <h2 className="text-2xl sm:text-4xl font-bold text-[#252525]">
            {dict.finalCta.title}
          </h2>
          <p className="text-sm sm:text-base text-[#626060] max-w-2xl mx-auto">
            {dict.finalCta.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href={getLocalizedHref("/personal-banking", loc)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
            >
              <Building2 className="w-4 h-4" />
              <span>{dict.finalCta.primary}</span>
            </Link>
            <Link
              href={getLocalizedHref("/contact", loc)}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#252525] bg-[#FAF8F5] border border-[#EAE8E6] hover:border-[#252525] rounded-md transition-colors"
            >
              <span>{dict.finalCta.secondary}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
