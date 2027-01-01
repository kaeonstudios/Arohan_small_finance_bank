import en from "@/messages/en.json";
import hi from "@/messages/hi.json";
import type { Locale } from "@/types/banking";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  hi,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
