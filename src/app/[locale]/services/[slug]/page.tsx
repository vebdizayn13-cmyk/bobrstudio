import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Send, X } from "lucide-react";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { SERVICE_SEGMENTS, getLocalizedSegment, getSegmentBySlug } from "@/data/segments";
import { CASE_STUDIES } from "@/data/cases";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveSitePreview } from "@/components/LiveSitePreview";
import { ContactFormSection } from "@/components/ContactFormSection";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const seg of SERVICE_SEGMENTS) {
      params.push({ locale, slug: seg.slug });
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
  const seg = getSegmentBySlug(slug);
  if (!seg) return {};

  const data = getLocalizedSegment(seg, locale);
  const title = `${data.shortTitle} — ${SITE.name}`;
  const description = data.subheadline;
  const pageUrl = `${SITE.siteUrl}/${locale}/services/${slug}`;
  const ogImg = `${SITE.siteUrl}/${locale}/opengraph-image`;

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
      images: [{ url: ogImg, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
    },
  };
}

export default async function SegmentLandingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const seg = getSegmentBySlug(slug);
  if (!seg) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);
  const data = getLocalizedSegment(seg, typedLocale);
  const base = `/${typedLocale}`;
  const isUk = typedLocale === "uk";

  const relatedCases = data.relatedCaseSlugs
    .map((s) => CASE_STUDIES.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="case" />

      <main className="flex-1">
        {/* Segment Dark Hero */}
        <section className="bg-[#0F0E0D] pt-14 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <div className="flex flex-wrap items-center gap-3 font-mono-meta text-xs">
              <span className="rounded-full bg-[#F85B38] px-3.5 py-1 font-semibold text-[#0F0E0D]">
                {data.eyebrow}
              </span>
              <span className="text-[#8C857B]">{data.audienceTag}</span>
            </div>

            <h1 className="mt-6 max-w-4xl font-display text-[32px] font-extralight leading-[1.06] tracking-[-0.032em] text-[#F3EFE8] sm:text-5xl lg:text-[58px]">
              {data.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
              {data.subheadline}
            </p>

            {/* Price & Timeline pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3 font-mono-meta text-xs">
              <span className="rounded-full border border-[#F85B38]/60 bg-[#2A140D] px-4 py-2 font-semibold text-[#F3EFE8]">
                {data.priceBadge}
              </span>
              <span className="rounded-full border border-[#3A3632] bg-[#171615] px-4 py-2 text-[#B8B0A5]">
                {data.timelineBadge}
              </span>
              <span className="rounded-full border border-[#3A3632] bg-[#171615] px-4 py-2 text-[#B8B0A5]">
                Next.js &lt; 1s · 50/50
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="btn-accent inline-flex h-[52px] items-center justify-center px-8 text-[15px]"
              >
                {data.ctaLabel}
              </Link>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-6 text-sm"
              >
                <Send className="h-4 w-4 text-[#F85B38]" />
                <span>Telegram</span>
              </a>
              <a
                href={SITE.viberUrl}
                className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-6 text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#F85B38]" />
                <span>Viber</span>
              </a>
            </div>
          </div>
        </section>

        {/* Warm Paper Sheet: Pain vs Solution + Deliverables */}
        <section className="sheet-base sheet-paper z-10 pt-16 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Pain Card */}
              <div className="rounded-[26px] border border-[#D6CFC3] bg-[#FCFBF8] p-7 sm:p-9">
                <div className="font-mono-meta text-xs font-semibold text-[#6A635A] uppercase">
                  {isUk ? "ПРОБЛЕМА" : "THE PROBLEM"}
                </div>
                <h2 className="mt-3 font-display text-2xl font-normal text-[#151311] sm:text-3xl">
                  {data.painTitle}
                </h2>
                <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#57514A]">
                  {data.pains.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#B5321A]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution Card (Dark Contrast) */}
              <div className="rounded-[26px] border border-[#151311] bg-[#151311] p-7 text-[#F3EFE8] sm:p-9">
                <div className="font-mono-meta text-xs font-semibold text-[#F85B38] uppercase">
                  {isUk ? "РІШЕННЯ BOBR STUDIO" : "BOBR STUDIO SOLUTION"}
                </div>
                <h2 className="mt-3 font-display text-2xl font-normal text-[#F3EFE8] sm:text-3xl">
                  {data.solutionTitle}
                </h2>
                <ul className="mt-5 space-y-3.5 text-[15px] leading-snug text-[#F3EFE8]">
                  {data.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F85B38]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4 Deliverables */}
            <div className="mt-16">
              <div className="font-mono-meta text-xs font-semibold tracking-[0.12em] text-[#B5321A] uppercase">
                {isUk ? "ЩО ВХОДИТЬ У РОБОТУ" : "WHAT'S INCLUDED"}
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {data.deliverables.map((d, idx) => (
                  <div
                    key={d.title}
                    className="rounded-[22px] border border-[#D6CFC3] bg-[#FCFBF8] p-6"
                  >
                    <div className="font-mono-meta text-xs font-semibold text-[#B5321A]">
                      0{idx + 1}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-medium text-[#151311]">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57514A]">{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Segments Navigation */}
            <div className="mt-16 border-t border-[#D6CFC3] pt-10">
              <div className="font-mono-meta text-xs text-[#6A635A] uppercase">
                {isUk ? "ІНШІ СЦЕНАРІЇ BOBR STUDIO" : "OTHER SOLUTIONS"}
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SERVICE_SEGMENTS.map((other) => {
                  const otherData = getLocalizedSegment(other, typedLocale);
                  const active = other.slug === seg.slug;
                  return (
                    <Link
                      key={other.slug}
                      href={`${base}/services/${other.slug}`}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                        active
                          ? "bg-[#151311] text-[#F6F3EE]"
                          : "border border-[#857E74] text-[#151311] hover:border-[#151311]"
                      }`}
                    >
                      {otherData.shortTitle} · {otherData.priceBadge}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Dark Sheet: Related Live Cases */}
        {relatedCases.length > 0 && (
          <section className="sheet-base sheet-dark z-20 pt-16 pb-24 sm:pt-20 sm:pb-28">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
              <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#F85B38] uppercase">
                {isUk ? "РЕЛЕВАНТНІ ЖИВІ КЕЙСИ" : "RELEVANT LIVE CASES"}
              </div>
              <h2 className="mt-3 font-display text-3xl font-extralight text-[#F3EFE8] sm:text-4xl">
                {isUk ? "Приклади реалізованих проєктів" : "Examples already live"}
              </h2>

              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {relatedCases.map((item) => {
                  const cData = item.translations[typedLocale];
                  return (
                    <Link
                      key={item.slug}
                      href={`${base}/cases/${item.slug}`}
                      className="group flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#3A3632] bg-[#171615]">
                        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                          <LiveSitePreview url={item.liveUrl} title={cData.shortTitle} />
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <h3 className="font-display text-xl text-[#F3EFE8] group-hover:text-[#F85B38]">
                          {cData.shortTitle}
                        </h3>
                        <span className="text-[#F85B38]">→</span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#B8B0A5]">{cData.flowSummary}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Orange Contact Audit Sheet */}
        <ContactFormSection locale={typedLocale} t={t} />
      </main>

      <Footer locale={typedLocale} t={t} />
    </>
  );
}
