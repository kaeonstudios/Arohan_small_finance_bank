import type { Locale } from "@/types/banking";

export const SUPPORTED_LOCALES: Locale[] = ["en", "hi"];
export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "hi";
}

export function getLocalizedHref(href: string, locale: Locale): string {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/en/") || href.startsWith("/hi/") || href === "/en" || href === "/hi") {
    return href.replace(/^\/(en|hi)/, `/${locale}`);
  }
  return `/${locale}${href}`;
}

export function switchLocaleInPath(pathname: string, targetLocale: Locale): string {
  if (!pathname || pathname === "/") return `/${targetLocale}`;
  if (pathname.startsWith("/en") || pathname.startsWith("/hi")) {
    const rest = pathname.replace(/^\/(en|hi)/, "");
    return `/${targetLocale}${rest || ""}`;
  }
  return `/${targetLocale}${pathname}`;
}
