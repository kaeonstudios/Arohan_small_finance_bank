import { notFound } from "next/navigation";
import { isValidLocale, SUPPORTED_LOCALES } from "@/lib/localization";
import { getDictionary } from "@/lib/localization/dictionary";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { LocaleSync } from "@/components/localization/LocaleSync";
import type { Locale } from "@/types/banking";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <>
      <LocaleSync locale={typedLocale} />
      <Header locale={typedLocale} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={typedLocale} dict={dict} />
    </>
  );
}
