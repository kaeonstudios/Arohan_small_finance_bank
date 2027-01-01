"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import type { InsightArticle, Locale } from "@/types/banking";
import { cn } from "@/lib/utils";

interface InsightsClientProps {
  locale: Locale;
  articles: InsightArticle[];
}

export function InsightsClient({ locale, articles }: InsightsClientProps) {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const hi = locale === "hi";

  const categories = [
    { id: "all", label: hi ? "सभी" : "All" },
    { id: "banking", label: hi ? "बैंकिंग" : "Banking" },
    { id: "personal-finance", label: hi ? "व्यक्तिगत वित्त" : "Personal Finance" },
    { id: "financial-literacy", label: hi ? "वित्तीय साक्षरता" : "Financial Literacy" },
    { id: "business-growth", label: hi ? "व्यवसाय विकास" : "Business Growth" },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "all" && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title[locale].toLowerCase().includes(q) ||
        a.excerpt[locale].toLowerCase().includes(q)
      );
    });
  }, [articles, category, query, locale]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={cn(
                "px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer",
                category === c.id
                  ? "bg-[#DC3741] text-white border-[#DC3741]"
                  : "bg-white text-[#626060] border-[#EAE8E6] hover:border-[#252525]"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#626060] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={hi ? "लेख खोजें..." : "Search articles..."}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#EAE8E6] bg-white focus:outline-none focus:border-[#DC3741]"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((article) => (
          <article
            key={article.id}
            id={article.slug}
            className="bg-white rounded-2xl border border-[#EAE8E6] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/9] bg-[#EAE8E6]">
              <Image
                src={article.image}
                alt={article.title[locale]}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 space-y-3 flex-1">
              <div className="flex items-center justify-between text-xs font-semibold text-[#DC3741]">
                <span>{article.categoryLabel[locale]}</span>
                <span className="text-[#626060] font-normal">
                  {article.date[locale]} • {article.readTime[locale]}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#252525] leading-snug">
                {article.title[locale]}
              </h2>
              <p className="text-sm text-[#626060] leading-relaxed">
                {article.excerpt[locale]}
              </p>
              <div className="pt-3 border-t border-[#EAE8E6] space-y-2 text-xs sm:text-sm text-[#252525] leading-relaxed">
                {article.content[locale].map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
