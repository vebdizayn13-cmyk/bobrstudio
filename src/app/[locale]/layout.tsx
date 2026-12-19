import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, LOCALE_META, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { SITE } from "@/data/site";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";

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

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].hrefLang] = `https://${SITE.domain}/${loc}`;
  }

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `https://${SITE.domain}/${locale}`,
      languages,
    },
  };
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
  const t = getTranslations(locale as Locale);

  return (
    <div className="min-h-screen flex flex-col bg-[#0F0E0D] text-[#F3EFE8]">
      {children}
      <AiAssistantWidget locale={locale as Locale} t={t} />
    </div>
  );
}
