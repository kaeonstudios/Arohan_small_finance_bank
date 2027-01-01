import type { MetadataRoute } from "next";
import { LOAN_DETAILS } from "@/data/loans";
import { getPublishedAnnouncements } from "@/data/announcements";

const ROUTES = [
  "",
  "/personal-banking",
  "/business-banking",
  "/nri-banking",
  "/savings-accounts",
  "/deposits",
  "/loans",
  ...LOAN_DETAILS.map((l) => `/loans/${l.slug}`),
  "/announcements",
  ...getPublishedAnnouncements().map((a) => `/announcements/${a.slug}`),
  "/investments",
  "/insurance",
  "/interest-rates",
  "/digital-banking",
  "/cards",
  "/about",
  "/investors",
  "/branches",
  "/contact",
  "/careers",
  "/insights",
  "/security",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aarohan-concept.kaeon.design";
  const locales = ["en", "hi"];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of ROUTES) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}
