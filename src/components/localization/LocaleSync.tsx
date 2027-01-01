"use client";

import { useEffect } from "react";
import type { Locale } from "@/types/banking";

export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem("csfb-locale", locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale]);

  return null;
}
