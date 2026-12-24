import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink, Send, X } from "lucide-react";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { CASE_STUDIES, getCaseBySlug } from "@/data/cases";
import { getTranslations } from "@/data/translations";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveSitePreview } from "@/components/LiveSitePreview";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const c of CASE_STUDIES) {
      params.push({ locale, slug: c.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const caseStudy = getCaseBySlug(slug);
  if (!caseStudy) return {};

  const data = caseStudy.translations[locale];
  const title = `${data.title} — ${SITE.name}`;
  const description = data.subtitle;
  const pageUrl = `${SITE.siteUrl}/${locale}/cases/${slug}`;
  const ogImageUrl = `${SITE.siteUrl}/${locale}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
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

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const caseStudy = getCaseBySlug(slug);
  if (!caseStudy) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);
  const data = caseStudy.translations[typedLocale];

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="case" />

      <main className="flex-1">
        {/* Dark Case Header + Live Interactive Site Preview */}
        <section className="bg-[#0F0E0D] pt-14 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-2 font-mono-meta text-xs">
              <span className="text-[#F85B38]">{t.casePage.eyebrow}</span>
              <span className="text-[#8C857B]">·</span>
              <span className="text-[#8C857B]">{data.companyCity}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-light leading-[1.06] tracking-[-0.03em] text-[#F3EFE8] sm:text-5xl">
              {data.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base text-[#B8B0A5] sm:text-lg">
              {data.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={caseStudy.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex h-11 items-center gap-2 px-6 text-sm"
              >
                <span>{data.metricBadge}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#3A3632] bg-[#171615] px-3.5 py-1.5 font-mono-meta text-xs text-[#B8B0A5]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live Interactive Preview Frame */}
            <div className="mt-12 overflow-hidden rounded-[22px] border border-[#3A3632] bg-[#171615] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#3A3632] bg-[#171615] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3632]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3632]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3A3632]" />
                </div>
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-meta text-xs text-[#B8B0A5] transition hover:text-[#F85B38]"
                >
                  {caseStudy.liveUrl.replace("https://", "")} ↗
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] text-[#4CC38A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4CC38A]" /> LIVE
                </span>
              </div>
              <div className="aspect-[16/10] w-full">
                <LiveSitePreview
                  url={caseStudy.liveUrl}
                  title={data.shortTitle}
                  interactive
                />
              </div>
            </div>
          </div>
        </section>

        {/* Warm Paper Sheet: Before/After Bullets + Challenge/Solution + Results */}
        <section className="sheet-base sheet-paper pt-16 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[#D6CFC3] bg-[#FCFBF8] p-7">
                <div className="font-mono-meta text-xs font-semibold text-[#6A635A] uppercase">
                  {t.casePage.beforeLabel}
                </div>
                <ul className="mt-4 space-y-3 text-[15px] text-[#57514A]">
                  {data.beforeBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="mt-1 h-4 w-4 shrink-0 text-[#B5321A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#151311] bg-[#151311] p-7 text-[#F3EFE8]">
                <div className="font-mono-meta text-xs font-semibold text-[#F85B38] uppercase">
                  {t.casePage.afterLabel}
                </div>
                <ul className="mt-4 space-y-3 text-[15px] text-[#F3EFE8]">
                  {data.afterBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#F85B38]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[24px] bg-[#ECE8E0] p-7">
                <div className="font-mono-meta text-xs font-semibold text-[#B5321A] uppercase">
                  {t.casePage.taskHeading}
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#151311]">
                  {data.task}
                </p>
              </div>
              <div className="rounded-[24px] bg-[#ECE8E0] p-7">
                <div className="font-mono-meta text-xs font-semibold text-[#B5321A] uppercase">
                  {t.casePage.solutionHeading}
                </div>
                <ul className="mt-3 space-y-2.5 text-[15px] text-[#151311]">
                  {data.solutionBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F85B38]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-14 border-t border-[#D6CFC3] pt-10">
              <div className="font-mono-meta text-xs font-semibold text-[#B5321A] uppercase">
                {t.casePage.resultsTitle}
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {data.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-[20px] border border-[#D6CFC3] bg-[#FCFBF8] p-6"
                  >
                    <div className="font-display text-4xl font-light text-[#151311]">
                      {st.value}
                    </div>
                    <div className="mt-2 font-mono-meta text-xs text-[#57514A]">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Orange CTA Sheet */}
        <section className="sheet-base sheet-orange pt-16 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[1100px] px-4 text-center sm:px-8">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-light leading-[1.08] tracking-[-0.03em] text-[#151311] sm:text-5xl">
              {t.casePage.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#2C1A15]">
              {t.casePage.ctaSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={`/${typedLocale}#contact`}
                className="btn-dark-solid inline-flex h-[52px] items-center px-8 text-sm"
              >
                {t.casePage.discussCta}
              </Link>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ink inline-flex h-[52px] items-center gap-2 px-7 text-sm"
              >
                <Send className="h-4 w-4" />
                <span>Telegram {SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={typedLocale} t={t} />
    </>
  );
}
