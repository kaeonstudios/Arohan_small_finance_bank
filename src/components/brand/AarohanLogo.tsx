import Link from "next/link";
import type { Locale } from "@/types/banking";

interface AarohanLogoProps {
  locale: Locale;
  variant?: "dark" | "light";
}

export function AarohanLogo({ locale, variant = "dark" }: AarohanLogoProps) {
  const isLight = variant === "light";
  return (
    <Link
      href={`/${locale}`}
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC3741] rounded-sm"
      aria-label={
        locale === "hi"
          ? "आरोहण स्मॉल फाइनेंस बैंक होम"
          : "Aarohan Small Finance Bank Home"
      }
    >
      {/* Institutional Emblem — Ascending Steps / Aarohan Mark */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="6"
          fill={isLight ? "#FFFFFF" : "#DC3741"}
        />
        <path
          d="M10 25L18 10L26 25H22.2L18 16.6L13.8 25H10Z"
          fill={isLight ? "#DC3741" : "#FFFFFF"}
        />
        <rect
          x="14.5"
          y="21"
          width="7"
          height="2.4"
          rx="1.2"
          fill={isLight ? "#A92032" : "#F8BB86"}
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-[1.15rem] font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#252525]"
          }`}
        >
          {locale === "hi" ? "आरोहण" : "Aarohan"}
        </span>
        <span
          className={`text-[0.62rem] font-semibold uppercase tracking-[0.14em] mt-0.5 ${
            isLight ? "text-[#F8BB86]" : "text-[#DC3741]"
          }`}
        >
          {locale === "hi" ? "स्मॉल फाइनेंस बैंक" : "Small Finance Bank"}
        </span>
      </div>
    </Link>
  );
}
