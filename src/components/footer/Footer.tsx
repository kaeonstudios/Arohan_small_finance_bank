import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import { getLocalizedHref } from "@/lib/localization";
import { AarohanLogo } from "@/components/brand/AarohanLogo";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const hi = locale === "hi";

  const col2 = {
    title: hi ? "व्यक्तिगत बैंकिंग" : "Personal Banking",
    links: [
      { label: hi ? "व्यक्तिगत बैंकिंग" : "Personal Banking", href: "/personal-banking" },
      { label: hi ? "बचत खाते" : "Savings Accounts", href: "/savings-accounts" },
      { label: hi ? "सावधि जमा" : "Fixed Deposits", href: "/deposits" },
      { label: hi ? "ऋण सेवाएँ" : "Loans", href: "/loans" },
      { label: hi ? "डेबिट कार्ड" : "Cards", href: "/cards" },
    ],
  };

  const col3 = {
    title: hi ? "व्यवसाय एवं धन प्रबंधन" : "Business & Wealth",
    links: [
      { label: hi ? "व्यावसायिक बैंकिंग" : "Business Banking", href: "/business-banking" },
      { label: hi ? "NRI बैंकिंग" : "NRI Banking", href: "/nri-banking" },
      { label: hi ? "निवेश सेवाएँ" : "Investment Services", href: "/investments" },
      { label: hi ? "बीमा सेवाएँ" : "Insurance", href: "/insurance" },
      { label: hi ? "व्यापार वित्त" : "Trade Finance", href: "/business-banking#corporate" },
    ],
  };

  const col4 = {
    title: hi ? "ग्राहक सहायता" : "Customer Support",
    links: [
      { label: hi ? "संपर्क करें" : "Contact", href: "/contact" },
      { label: hi ? "शाखा खोजें" : "Branch Locator", href: "/branches" },
      { label: hi ? "ब्याज दरें" : "Interest Rates", href: "/interest-rates" },
      { label: hi ? "सुरक्षा केंद्र" : "Security Centre", href: "/security" },
      { label: hi ? "घोषणाएँ" : "Announcements", href: "/announcements" },
      { label: hi ? "धोखाधड़ी की रिपोर्ट" : "Report Fraud", href: "/security#report" },
    ],
  };

  const bottomLinks = [
    { label: hi ? "गोपनीयता नीति" : "Privacy Policy", href: "/security" },
    { label: hi ? "नियम एवं शर्तें" : "Terms and Conditions", href: "/about" },
    { label: hi ? "अस्वीकरण" : "Disclaimer", href: "/investments" },
    { label: hi ? "सुगम्यता" : "Accessibility", href: "/contact" },
    { label: hi ? "साइटमैप" : "Sitemap", href: "/sitemap.xml", raw: true },
  ];

  return (
    <footer className="bg-[#252525] text-white border-t border-[#3A3A3A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-16">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Aarohan Brand + Contact Placeholders */}
          <div className="lg:col-span-5 space-y-4">
            <AarohanLogo locale={locale} variant="light" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {dict.brand.tagline}
            </p>
            <div className="space-y-2 text-xs text-white/75 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8BB86] shrink-0 mt-0.5" />
                <span>{dict.brand.hq}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F8BB86] shrink-0" />
                <span>
                  {dict.brand.tollFree} | {dict.brand.altPhone}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F8BB86] shrink-0" />
                <div className="flex flex-wrap gap-x-2">
                  <a href={`mailto:${dict.brand.email}`} className="hover:text-white underline-offset-2 hover:underline">
                    {dict.brand.email}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${dict.brand.supportEmail}`} className="hover:text-white underline-offset-2 hover:underline">
                    {dict.brand.supportEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F8BB86] shrink-0" />
                <span>{dict.brand.hours}</span>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8BB86] mb-4">
              {col2.title}
            </h3>
            <ul className="space-y-2.5">
              {col2.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLocalizedHref(link.href, locale)}
                    className="text-xs text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8BB86] mb-4">
              {col3.title}
            </h3>
            <ul className="space-y-2.5">
              {col3.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLocalizedHref(link.href, locale)}
                    className="text-xs text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F8BB86] mb-4">
              {col4.title}
            </h3>
            <ul className="space-y-2.5">
              {col4.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={getLocalizedHref(link.href, locale)}
                    className="text-xs text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Links, Social Placeholders & Exclusive Fictional Demo Disclosure */}
        <div className="pt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/70">
            <div className="flex flex-wrap items-center gap-4">
              {bottomLinks.map((b) =>
                b.raw ? (
                  <a key={b.label} href={b.href} className="hover:text-white transition-colors">
                    {b.label}
                  </a>
                ) : (
                  <Link
                    key={b.label}
                    href={getLocalizedHref(b.href, locale)}
                    className="hover:text-white transition-colors"
                  >
                    {b.label}
                  </Link>
                )
              )}
            </div>
            <div className="flex items-center gap-4 text-white/60">
              <span>LinkedIn</span>
              <span>X</span>
              <span>YouTube</span>
            </div>
          </div>

          <p className="text-xs text-white/60 pt-2 border-t border-white/10">
            {dict.footer.demoCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
