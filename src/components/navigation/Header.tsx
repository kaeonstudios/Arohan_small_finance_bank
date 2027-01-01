"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import type { Locale } from "@/types/banking";
import type { Dictionary } from "@/lib/localization/dictionary";
import { MAIN_NAV_CATEGORIES, UTILITY_LINKS } from "@/data/navigation";
import { getLocalizedHref } from "@/lib/localization";
import { AarohanLogo } from "@/components/brand/AarohanLogo";
import { LanguageToggle } from "@/components/localization/LanguageToggle";
import { SearchOverlay } from "@/components/navigation/SearchOverlay";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActivePath = (href: string) => {
    const target = getLocalizedHref(href, locale);
    return pathname === target || pathname?.startsWith(`${target}/`);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#EAE8E6] transition-colors"
        onMouseLeave={() => setActiveMenu(null)}
      >
        {/* Level 1: Utility Navigation */}
        <div className="bg-[#FAF8F5] border-b border-[#EAE8E6] hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-xs">
            <nav
              className="flex items-center gap-6"
              aria-label={locale === "hi" ? "बैंकिंग वर्ग" : "Banking segments"}
            >
              {UTILITY_LINKS.segments.map((seg) => (
                <Link
                  key={seg.href}
                  href={getLocalizedHref(seg.href, locale)}
                  className={cn(
                    "font-medium transition-colors py-1 border-b-2",
                    isActivePath(seg.href)
                      ? "text-[#DC3741] border-[#DC3741]"
                      : "text-[#626060] border-transparent hover:text-[#252525]"
                  )}
                >
                  {seg.label[locale]}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-1.5 text-[#626060]">
                <PhoneCall className="w-3.5 h-3.5 text-[#DC3741]" />
                <span>{dict.brand.tollFree}</span>
              </div>
              <span className="h-3.5 w-px bg-[#EAE8E6]" aria-hidden="true" />
              {UTILITY_LINKS.support.map((item) => (
                <Link
                  key={item.href}
                  href={getLocalizedHref(item.href, locale)}
                  className={cn(
                    "font-medium transition-colors",
                    isActivePath(item.href)
                      ? "text-[#DC3741]"
                      : "text-[#626060] hover:text-[#252525]"
                  )}
                >
                  {item.label[locale]}
                </Link>
              ))}
              <span className="h-3.5 w-px bg-[#EAE8E6]" aria-hidden="true" />
              <LanguageToggle locale={locale} />
            </div>
          </div>
        </div>

        {/* Level 2: Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-18 flex items-center justify-between gap-4">
          <AarohanLogo locale={locale} />

          {/* Desktop Mega Menu Triggers */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label={locale === "hi" ? "मुख्य नेविगेशन" : "Main navigation"}
          >
            {MAIN_NAV_CATEGORIES.map((cat) => {
              const isOpen = activeMenu === cat.id;
              const active = isActivePath(cat.href);
              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveMenu(cat.id)}
                  className="relative"
                >
                  <Link
                    href={getLocalizedHref(cat.href, locale)}
                    onFocus={() => setActiveMenu(cat.id)}
                    className={cn(
                      "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      active || isOpen
                        ? "text-[#DC3741] bg-[#FCEDEF]/60"
                        : "text-[#252525] hover:text-[#DC3741]"
                    )}
                  >
                    <span>{cat.label[locale]}</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-150",
                        isOpen && "rotate-180"
                      )}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-md text-[#626060] hover:text-[#252525] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
              aria-label={dict.nav.searchLabel}
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href={getLocalizedHref("/digital-banking", locale)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#252525] border border-[#EAE8E6] rounded-md hover:border-[#252525] transition-colors"
            >
              <span>{dict.nav.netBanking}</span>
            </Link>

            <Link
              href={getLocalizedHref("/contact", locale)}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors shadow-xs"
            >
              {dict.nav.applyNow}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-md text-[#252525] hover:bg-[#FAF8F5] cursor-pointer"
              aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        {activeMenu && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-[#EAE8E6] shadow-xl">
            {MAIN_NAV_CATEGORIES.filter((c) => c.id === activeMenu).map((cat) => (
              <div
                key={cat.id}
                className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-12 gap-8"
              >
                <div className="col-span-4 bg-[#FAF8F5] rounded-xl p-6 border border-[#EAE8E6] flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DC3741]">
                      {cat.label[locale]}
                    </span>
                    <h3 className="text-lg font-bold text-[#252525] mt-2">
                      {cat.featuredTitle[locale]}
                    </h3>
                    <p className="text-sm text-[#626060] mt-2 leading-relaxed">
                      {cat.featuredDescription[locale]}
                    </p>
                  </div>
                  <Link
                    href={getLocalizedHref(cat.featuredHref, locale)}
                    onClick={() => setActiveMenu(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC3741] hover:text-[#A92032] mt-5"
                  >
                    <span>{locale === "hi" ? "विस्तार से देखें" : "Explore Section"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="col-span-8 grid grid-cols-2 gap-8 py-2">
                  {cat.columns.map((col, idx) => (
                    <div key={idx}>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#626060] mb-4">
                        {col.heading[locale]}
                      </h4>
                      <ul className="space-y-3">
                        {col.items.map((item) => (
                          <li key={item.href + item.title.en}>
                            <Link
                              href={getLocalizedHref(item.href, locale)}
                              onClick={() => setActiveMenu(null)}
                              className="group block p-2.5 -mx-2.5 rounded-lg hover:bg-[#FAF8F5] transition-colors"
                            >
                              <div className="text-sm font-semibold text-[#252525] group-hover:text-[#DC3741] transition-colors">
                                {item.title[locale]}
                              </div>
                              <div className="text-xs text-[#626060] mt-0.5">
                                {item.description[locale]}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-50 overflow-y-auto border-t border-[#EAE8E6]">
            <div className="p-5 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#EAE8E6]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#626060]">
                  {dict.nav.languageLabel}
                </span>
                <LanguageToggle locale={locale} compact />
              </div>

              <div className="flex flex-wrap gap-2">
                {UTILITY_LINKS.segments.map((seg) => (
                  <Link
                    key={seg.href}
                    href={getLocalizedHref(seg.href, locale)}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-[#FAF8F5] border border-[#EAE8E6] text-[#252525]"
                  >
                    {seg.label[locale]}
                  </Link>
                ))}
              </div>

              <div className="divide-y divide-[#EAE8E6]">
                {MAIN_NAV_CATEGORIES.map((cat) => {
                  const expanded = mobileExpanded === cat.id;
                  return (
                    <div key={cat.id} className="py-3">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : cat.id)}
                        className="w-full flex items-center justify-between py-1 text-left font-semibold text-[#252525] cursor-pointer"
                      >
                        <span>{cat.label[locale]}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-[#626060] transition-transform",
                            expanded && "rotate-180"
                          )}
                        />
                      </button>
                      {expanded && (
                        <div className="mt-2 pl-3 space-y-2">
                          {cat.columns.flatMap((col) =>
                            col.items.map((item) => (
                              <Link
                                key={item.href + item.title.en}
                                href={getLocalizedHref(item.href, locale)}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1.5 text-sm text-[#626060] hover:text-[#DC3741]"
                              >
                                {item.title[locale]}
                              </Link>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center">
                  {UTILITY_LINKS.support.map((item) => (
                    <Link
                      key={item.href}
                      href={getLocalizedHref(item.href, locale)}
                      onClick={() => setMobileOpen(false)}
                      className="py-2 px-2 text-xs font-medium rounded-md bg-[#FAF8F5] text-[#252525]"
                    >
                      {item.label[locale]}
                    </Link>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link
                    href={getLocalizedHref("/digital-banking", locale)}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center py-2.5 text-sm font-semibold border border-[#EAE8E6] rounded-md text-[#252525]"
                  >
                    {dict.nav.netBanking}
                  </Link>
                  <Link
                    href={getLocalizedHref("/contact", locale)}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center py-2.5 text-sm font-semibold bg-[#DC3741] text-white rounded-md"
                  >
                    {dict.nav.applyNow}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay
        locale={locale}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        placeholder={dict.nav.searchPlaceholder}
      />
    </>
  );
}
