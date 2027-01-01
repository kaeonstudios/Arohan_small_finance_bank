"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, MapPin, FileText, Landmark } from "lucide-react";
import type { Locale } from "@/types/banking";
import { PRODUCTS } from "@/data/products";
import { BRANCHES } from "@/data/branches";
import { INSIGHTS } from "@/data/insights";
import { getLocalizedHref } from "@/lib/localization";

interface SearchOverlayProps {
  locale: Locale;
  isOpen: boolean;
  onClose: () => void;
  placeholder: string;
}

export function SearchOverlay({
  locale,
  isOpen,
  onClose,
  placeholder,
}: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.slice(0, 4),
        branches: BRANCHES.slice(0, 2),
        insights: INSIGHTS.slice(0, 2),
      };
    }

    return {
      products: PRODUCTS.filter(
        (p) =>
          p.title[locale].toLowerCase().includes(q) ||
          p.description[locale].toLowerCase().includes(q) ||
          p.title.en.toLowerCase().includes(q)
      ),
      branches: BRANCHES.filter(
        (b) =>
          b.name[locale].toLowerCase().includes(q) ||
          b.city[locale].toLowerCase().includes(q) ||
          b.state[locale].toLowerCase().includes(q) ||
          b.pincode.includes(q)
      ),
      insights: INSIGHTS.filter(
        (i) =>
          i.title[locale].toLowerCase().includes(q) ||
          i.excerpt[locale].toLowerCase().includes(q)
      ),
    };
  }, [query, locale]);

  if (!isOpen) return null;

  const hasResults =
    results.products.length > 0 ||
    results.branches.length > 0 ||
    results.insights.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#252525]/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={locale === "hi" ? "खोज" : "Search"}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-xl shadow-2xl border border-[#EAE8E6] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EAE8E6]">
          <Search className="w-5 h-5 text-[#DC3741] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full text-base text-[#252525] placeholder:text-[#626060] focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#626060] hover:text-[#252525] hover:bg-[#FAF8F5] cursor-pointer"
            aria-label={locale === "hi" ? "बंद करें" : "Close search"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {!hasResults ? (
            <p className="text-sm text-[#626060] text-center py-8">
              {locale === "hi"
                ? "कोई परिणाम नहीं मिला। कृपया अन्य शब्द आज़माएँ।"
                : "No matching results found. Try searching for Savings, Housing Loan, Jalandhar, or Re-KYC."}
            </p>
          ) : (
            <>
              {results.products.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#626060] mb-2.5">
                    {locale === "hi" ? "बैंकिंग उत्पाद" : "Banking Products"}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {results.products.map((item) => (
                      <Link
                        key={item.id}
                        href={getLocalizedHref(item.href, locale)}
                        onClick={onClose}
                        className="flex items-start justify-between gap-3 p-3 rounded-lg border border-[#EAE8E6] hover:border-[#DC3741] hover:bg-[#FAF8F5] transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <Landmark className="w-4 h-4 text-[#DC3741] mt-0.5 shrink-0" />
                          <div>
                            <div className="text-sm font-semibold text-[#252525]">
                              {item.title[locale]}
                            </div>
                            <div className="text-xs text-[#626060] line-clamp-1">
                              {item.subtitle[locale]}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#626060] shrink-0 mt-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.branches.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#626060] mb-2.5">
                    {locale === "hi" ? "शाखाएँ" : "Branches"}
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {results.branches.map((branch) => (
                      <Link
                        key={branch.id}
                        href={getLocalizedHref("/branches", locale)}
                        onClick={onClose}
                        className="flex items-start gap-2.5 p-3 rounded-lg border border-[#EAE8E6] hover:border-[#DC3741] hover:bg-[#FAF8F5] transition-colors"
                      >
                        <MapPin className="w-4 h-4 text-[#DC3741] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-[#252525]">
                            {branch.name[locale]}
                          </div>
                          <div className="text-xs text-[#626060]">
                            {branch.city[locale]}, {branch.state[locale]} • {branch.pincode}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.insights.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#626060] mb-2.5">
                    {locale === "hi" ? "समाचार एवं लेख" : "News & Insights"}
                  </h3>
                  <div className="space-y-2">
                    {results.insights.map((article) => (
                      <Link
                        key={article.id}
                        href={getLocalizedHref(`/insights#${article.slug}`, locale)}
                        onClick={onClose}
                        className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#EAE8E6] hover:border-[#DC3741] hover:bg-[#FAF8F5] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-[#DC3741] shrink-0" />
                          <span className="text-sm font-medium text-[#252525]">
                            {article.title[locale]}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#626060] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
