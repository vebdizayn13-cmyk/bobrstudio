import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PortfolioCatalog } from "@/components/PortfolioCatalog";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getTranslations(locale);
  const title = `${t.nav.portfolio} — ${SITE.name}`;
  const description = t.portfolioPage.subtitle;
  const pageUrl = `${SITE.siteUrl}/${locale}/portfolio`;
  const ogImageUrl = `${SITE.siteUrl}/${locale}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      url: pageUrl,
      title,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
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
