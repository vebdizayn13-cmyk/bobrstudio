"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CASE_STUDIES, CaseCategory } from "@/data/cases";
import { Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";
import { LiveSitePreview } from "@/components/LiveSitePreview";

interface PortfolioCatalogProps {
  locale: Locale;
  t: TranslationDict;
}

export function PortfolioCatalog({ locale, t }: PortfolioCatalogProps) {
  const [filter, setFilter] = useState<"all" | CaseCategory>("all");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "sajty" || hash === "landing") setFilter("landing");
    else if (hash === "ecommerce" || hash === "magazyny") setFilter("ecommerce");
    else if (hash === "ai") setFilter("ai");
    else if (hash === "crm") setFilter("crm");
  }, []);

  const counts = {
    all: CASE_STUDIES.length,
    landing: CASE_STUDIES.filter((c) => c.category === "landing").length,
    ecommerce: CASE_STUDIES.filter((c) => c.category === "ecommerce").length,
    ai: CASE_STUDIES.filter((c) => c.category === "ai").length,
    crm: CASE_STUDIES.filter((c) => c.category === "crm").length,
  };

  const filters: { key: "all" | CaseCategory; label: string; count: number }[] = [
    { key: "all", label: t.portfolioPage.filters.all, count: counts.all },
    { key: "landing", label: t.portfolioPage.filters.landing, count: counts.landing },
    { key: "ecommerce", label: t.portfolioPage.filters.ecommerce, count: counts.ecommerce },
    { key: "ai", label: t.portfolioPage.filters.ai, count: counts.ai },
    { key: "crm", label: t.portfolioPage.filters.crm, count: counts.crm },
  ];

  const visible =
    filter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  const activeFilterObj = filters.find((f) => f.key === filter) || filters[0];

  return (
    <div className="bg-[#0F0E0D] text-[#F3EFE8]">
      {/* Delkind Portfolio Hero */}
      <section className="mx-auto max-w-[1440px] px-4 pt-14 pb-10 sm:px-8 sm:pt-20">
        <div className="font-mono-meta text-xs tracking-[0.12em] uppercase">
          <span className="text-[#F85B38]">{t.portfolioPage.eyebrowCount}</span>{" "}
          <span className="text-[#8C857B]">{t.portfolioPage.eyebrowRest}</span>
        </div>

        <h1 className="mt-5 max-w-4xl font-display text-[34px] font-light leading-[1.04] tracking-[-0.03em] text-[#F3EFE8] sm:text-5xl lg:text-[64px]">
          {t.portfolioPage.title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
          {t.portfolioPage.subtitle}
        </p>

        {/* Honest AI Badge Row */}
        <div className="mt-7 flex items-center gap-3 font-mono-meta text-xs text-[#8C857B]">
          <span>{t.portfolioPage.aiLabel}</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F85B38]/55 bg-[#2A140D] px-3 py-1 font-semibold text-[#F3EFE8]">
            <span className="h-2 w-2 rounded-full bg-[#F85B38] shadow-[0_0_8px_#F85B38]" />
            AI
          </span>
        </div>
      </section>

      {/* Sticky Frosted Filter Bar */}
      <div className="sticky top-[76px] z-30 border-y border-[#3A3632]/70 bg-[#0F0E0D]/92 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-2.5 overflow-x-auto px-4 py-3.5 sm:px-8">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-medium transition ${
                  active
                    ? "bg-[#F85B38] text-[#0F0E0D]"
                    : "border border-[#3A3632] bg-[#171615] text-[#B8B0A5] hover:border-[#6B655D] hover:text-[#F3EFE8]"
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`font-mono-meta text-xs ${
                    active ? "text-[#0F0E0D]/75" : "text-[#8C857B]"
                  }`}
                >
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Intro + 3-Column Real Live Projects Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#F3EFE8] sm:text-4xl">
              {activeFilterObj.label}
            </h2>
            <p className="mt-2 font-mono-meta text-xs text-[#8C857B] uppercase">
              {visible.length} {t.nav.portfolio}
            </p>
          </div>
          <Link
            href={`/${locale}#services`}
            className="font-mono-meta text-xs text-[#B8B0A5] underline underline-offset-4 transition hover:text-[#F85B38]"
          >
            {t.nav.services.toUpperCase()} →
          </Link>
        </div>

        <div className="grid gap-9 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => {
            const data = item.translations[locale];
            return (
              <div key={item.slug} className="group flex flex-col">
                {/* 3:2 Live Vercel Preview Frame */}
                <Link
                  href={`/${locale}/cases/${item.slug}`}
                  className="relative block aspect-[3/2] w-full overflow-hidden rounded-[16px] border border-[#2B2825] bg-[#201E1C]"
                >
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                    <LiveSitePreview url={item.liveUrl} title={data.shortTitle} />
                  </div>
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F0E0D]/85 px-2.5 py-0.5 font-mono-meta text-[10px] text-[#F3EFE8] backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4CC38A]" /> LIVE
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#0F0E0D]/85 px-2.5 py-0.5 font-mono-meta text-[10px] text-[#B8B0A5] backdrop-blur">
                    {data.categoryLabel}
                  </span>
                </Link>

                {/* Meta line with bordered market badge + live domain */}
                <div className="mt-4 flex items-center justify-between gap-2 font-mono-meta text-[11px] text-[#8C857B]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-[18px] shrink-0 items-center rounded-[5px] border border-[#57514A] px-1.5 text-[10px] text-[#F3EFE8]">
                      {item.marketCode}
                    </span>
                    <span className="truncate">{data.companyCity}</span>
                  </div>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[#F85B38] transition hover:underline"
                  >
                    <span>Vercel</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {/* Title + 44px Circular Arrow Button (opens live Vercel site directly) */}
                <div className="mt-2 flex items-center justify-between gap-4">
                  <Link
                    href={`/${locale}/cases/${item.slug}`}
                    className="font-display text-2xl font-normal text-[#F3EFE8] transition group-hover:text-[#F85B38] sm:text-[26px]"
                  >
                    {data.shortTitle}
                  </Link>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${data.shortTitle} live site`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#3A3632] text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-[#B8B0A5]">
                  {data.flowSummary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Vibrant Orange CTA Banner */}
        <div className="mt-20 rounded-[24px] bg-[#F85B38] p-8 text-[#151311] sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="max-w-2xl font-display text-2xl font-light leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              {t.portfolioPage.ctaTitle}
            </h2>
            <Link
              href={`/${locale}#contact`}
              className="btn-dark-solid inline-flex h-[52px] shrink-0 items-center px-7 text-sm"
            >
              {t.portfolioPage.ctaButton}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-[#151311]/20 pt-6">
            {t.services.rows.map((row) => (
              <Link
                key={row.code}
                href={`/${locale}#services`}
                className="rounded-full border border-[#151311]/30 px-4 py-1.5 text-xs font-medium text-[#151311] transition hover:bg-[#151311]/10"
              >
                {row.title} · {row.price}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
