"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem, Locale } from "@/types/banking";
import { cn } from "@/lib/utils";

interface FAQAccordionProps {
  items: FAQItem[];
  locale: Locale;
}

export function FAQAccordion({ items, locale }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#EAE8E6] border border-[#EAE8E6] rounded-xl bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer hover:bg-[#FAF8F5] transition-colors"
            >
              <span className="text-sm sm:text-base font-semibold text-[#252525]">
                {item.question[locale]}
              </span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-[#DC3741] shrink-0 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 text-sm text-[#626060] leading-relaxed">
                {item.answer[locale]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
