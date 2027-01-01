"use client";

import { usePathname, useRouter } from "next/navigation";
import { switchLocaleInPath } from "@/lib/localization";
import type { Locale } from "@/types/banking";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  locale: Locale;
  compact?: boolean;
}

export function LanguageToggle({ locale, compact = false }: LanguageToggleProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (target: Locale) => {
    if (target === locale) return;
    try {
      localStorage.setItem("csfb-locale", target);
      document.cookie = `csfb-locale=${target}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage errors in restricted environments
    }
    const nextPath = switchLocaleInPath(pathname || `/${locale}`, target);
    router.push(nextPath);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded border border-[#EAE8E6] bg-white p-0.5",
        compact ? "text-xs" : "text-[11px]"
      )}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => handleSwitch("en")}
        className={cn(
          "px-2 py-1 font-semibold rounded-[3px] transition-colors cursor-pointer",
          locale === "en"
            ? "bg-[#DC3741] text-white"
            : "text-[#626060] hover:text-[#252525]"
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSwitch("hi")}
        className={cn(
          "px-2 py-1 font-semibold rounded-[3px] transition-colors cursor-pointer",
          locale === "hi"
            ? "bg-[#DC3741] text-white"
            : "text-[#626060] hover:text-[#252525]"
        )}
        aria-pressed={locale === "hi"}
      >
        हिन्दी
      </button>
    </div>
  );
}
