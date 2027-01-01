import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/types/banking";
import { getLocalizedHref } from "@/lib/localization";

interface PageBannerProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: "ivory" | "charcoal";
}

export function PageBanner({
  locale,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  variant = "ivory",
}: PageBannerProps) {
  const isDark = variant === "charcoal";

  return (
    <section
      className={
        isDark
          ? "bg-[#252525] text-white border-b border-[#3A3A3A]"
          : "bg-[#FAF8F5] text-[#252525] border-b border-[#EAE8E6]"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2">
            <span
              className={`h-0.5 w-6 ${
                isDark ? "bg-[#F8BB86]" : "bg-[#DC3741]"
              }`}
              aria-hidden="true"
            />
            <span
              className={`text-xs font-bold uppercase tracking-[0.15em] ${
                isDark ? "text-[#F8BB86]" : "text-[#DC3741]"
              }`}
            >
              {eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight">
            {title}
          </h1>

          <p
            className={`text-base sm:text-lg leading-relaxed ${
              isDark ? "text-white/80" : "text-[#626060]"
            }`}
          >
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {primaryCta && (
                <Link
                  href={getLocalizedHref(primaryCta.href, locale)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#DC3741] hover:bg-[#A92032] rounded-md transition-colors"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={getLocalizedHref(secondaryCta.href, locale)}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md border transition-colors ${
                    isDark
                      ? "border-white/25 text-white hover:bg-white/10"
                      : "border-[#EAE8E6] bg-white text-[#252525] hover:border-[#252525]"
                  }`}
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
