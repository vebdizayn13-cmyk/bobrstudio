import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Send, X } from "lucide-react";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { SERVICE_SEGMENTS, getLocalizedSegment, getSegmentBySlug } from "@/data/segments";
import { CASE_STUDIES } from "@/data/cases";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroScrollWrapper } from "@/components/HeroScrollWrapper";
import { SegmentHeroVisual } from "@/components/SegmentHeroVisual";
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

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="case" />

      <main className="flex-1">
        {/* Segment Dark Hero with Sticky Curtain Scroll + 60fps 3D Animation */}
        <HeroScrollWrapper>
          <section className="bg-[#0F0E0D] pt-10 pb-20 sm:pt-12 sm:pb-24">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
              {/* Top Tactile 4-Scenario Switcher Bar */}
              <div className="mb-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICE_SEGMENTS.map((other) => {
                  const otherData = getLocalizedSegment(other, typedLocale);
                  const active = other.slug === seg.slug;
                  return (
                    <Link
                      key={other.slug}
                      href={`${base}/services/${other.slug}`}
                      className={`group flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3.5 transition ${
                        active
                          ? "border-[#F85B38] bg-[#201E1C] text-[#F3EFE8] shadow-[0_8px_24px_rgba(248,91,56,0.16)]"
                          : "border-[#3A3632] bg-[#171615] text-[#B8B0A5] hover:border-[#6B655D] hover:bg-[#201E1C] hover:text-[#F3EFE8]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono-meta text-[10px] uppercase">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              active ? "bg-[#F85B38]" : "bg-[#6B655D]"
                            }`}
                          />
                          <span className={active ? "text-[#F85B38]" : "text-[#8C857B]"}>
                            {otherData.priceBadge}
                          </span>
                        </div>
                        <div className="mt-1 truncate text-sm font-medium">
                          {otherData.shortTitle}
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition ${
                          active
                            ? "text-[#F85B38]"
                            : "text-[#6B655D] group-hover:text-[#F3EFE8]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* 2-Column Hero: Crisp Editorial Typography (Left) + 60fps 3D Animation (Right) */}
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-6">
                  {/* Subtle Delkind-style Editorial Eyebrow (no loud orange box) */}
                  <div className="flex flex-wrap items-center gap-2 font-mono-meta text-xs tracking-[0.12em] uppercase">
                    <span className="font-semibold text-[#F85B38]">
                      {seg.number} · {data.eyebrow}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono-meta text-xs text-[#8C857B]">
                    {data.audienceTag}
                  </p>

                  {/* Crisp 2-Tone Display H1 matching main page */}
                  <h1 className="mt-5 font-display text-[32px] font-extralight leading-[1.06] tracking-[-0.032em] sm:text-[46px] lg:text-[54px]">
                    <span className="block text-[#B8B0A5]">{data.headlineMuted}</span>
                    <span className="mt-2 block text-[#F3EFE8]">
                      {data.headlineBright}
                      <span className="font-normal text-[#F85B38]">{data.headlineAccent}</span>
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
                    {data.subheadline}
                  </p>

                  {/* CTAs */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href="#contact"
                      className="btn-accent inline-flex h-[52px] items-center justify-center px-7 text-[15px]"
                    >
                      {data.ctaLabel}
                    </Link>
                    <a
                      href={SITE.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-5 text-sm"
                    >
                      <Send className="h-4 w-4 text-[#F85B38]" />
                      <span>Telegram</span>
                    </a>
                    <a
                      href={SITE.viberUrl}
                      className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-5 text-sm"
                    >
                      <MessageCircle className="h-4 w-4 text-[#F85B38]" />
                      <span>Viber</span>
                    </a>
                  </div>

                  {/* Clean Mono Trust Line */}
                  <p className="mt-6 font-mono-meta text-xs text-[#8C857B]">
                    {data.priceBadge} · {data.timelineBadge} · Next.js &lt; 1s · 50/50
                  </p>
                </div>

                {/* Right 60fps 3D Floating Animation */}
                <div className="lg:col-span-6">
                  <SegmentHeroVisual slug={seg.slug} />
                </div>
              </div>
            </div>
          </section>
        </HeroScrollWrapper>

        {/* Warm Paper Sheet: Pain vs Solution + Deliverables + Unified Portfolio CTA */}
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

            {/* Unified Portfolio CTA Card (all projects together with category filter) */}
            <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[26px] border border-[#151311] bg-[#151311] p-7 text-[#F3EFE8] sm:flex-row sm:items-center sm:p-9">
              <div>
                <div className="font-mono-meta text-xs font-semibold tracking-[0.12em] text-[#F85B38] uppercase">
                  {isUk
                    ? `ПОРТФОЛІО · ${CASE_STUDIES.length} РЕАЛЬНИХ ПРОЄКТІВ`
                    : `PORTFOLIO · ${CASE_STUDIES.length} LIVE PROJECTS`}
                </div>
                <h3 className="mt-2 font-display text-2xl font-light text-[#F3EFE8] sm:text-3xl">
                  {isUk
                    ? "Подивіться всі живі сайти у єдиному портфоліо з фільтром"
                    : "Explore all live websites in our filterable portfolio"}
                </h3>
              </div>
              <Link
                href={`${base}/portfolio`}
                className="btn-accent inline-flex h-[52px] shrink-0 items-center gap-2 px-7 text-sm"
              >
                <span>{isUk ? "Відкрити портфоліо" : "Open portfolio"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Orange Contact Audit Sheet */}
        <ContactFormSection locale={typedLocale} t={t} />
      </main>

      <Footer locale={typedLocale} t={t} />
    </>
  );
}
