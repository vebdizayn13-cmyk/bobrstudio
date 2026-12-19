import React from "react";
import { notFound } from "next/navigation";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PortfolioCatalog } from "@/components/PortfolioCatalog";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="portfolio" />
      <main className="flex-1">
        <PortfolioCatalog locale={typedLocale} t={t} />
      </main>
      <Footer locale={typedLocale} t={t} />
    </>
  );
}
