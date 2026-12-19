import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { CASE_STUDIES } from "@/data/cases";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LiveSitePreview } from "@/components/LiveSitePreview";
import { FaqSection } from "@/components/FaqSection";
import { ContactFormSection } from "@/components/ContactFormSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);
  const base = `/${typedLocale}`;

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="home" />

      <main className="flex-1">
        {/* ============================================================
            LAYER 0: DARK HERO (#0F0E0D)
            ============================================================ */}
        <section id="top" className="bg-[#0F0E0D] pt-14 pb-24 sm:pt-20 sm:pb-32">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="grid items-end gap-12 lg:grid-cols-12">
              {/* Left Ultra-Thin Editorial Headline */}
              <div className="lg:col-span-7">
                <div className="font-mono-meta text-xs font-medium tracking-[0.14em] text-[#F85B38] uppercase">
                  {t.hero.eyebrow}
                </div>
                <h1 className="mt-4 font-display text-[32px] font-extralight leading-[1.06] tracking-[-0.032em] sm:text-[48px] lg:text-[56px]">
                  <span className="block text-[#B8B0A5]">{t.hero.lineMuted}</span>
                  <span className="mt-2 block text-[#F3EFE8]">
                    {t.hero.lineBrightBefore}
                    <span className="font-normal text-[#F85B38]">{t.hero.lineAccent}</span>
                    {t.hero.lineBrightAfter}
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
                  {t.hero.subtitle}
                </p>

                {/* Stacked / Responsive Pill CTAs */}
                <div className="mt-9 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
                  <Link
                    href={`${base}#contact`}
                    className="btn-accent inline-flex h-[52px] items-center justify-center px-8 text-[15px]"
                  >
                    {t.hero.primaryCta}
                  </Link>
                  <Link
                    href={`${base}/portfolio`}
                    className="btn-ghost-dark inline-flex h-[52px] items-center justify-center px-7 text-[15px]"
                  >
                    {t.hero.secondaryCta}
                  </Link>
                </div>

                {/* Micro Trust Line */}
                <p className="mt-7 font-mono-meta text-xs leading-relaxed text-[#8C857B]">
                  {t.hero.trustLine}
                </p>
              </div>

              {/* Right Live Interactive Showcase Card */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[22px] border border-[#3A3632] bg-[#171615] p-3 shadow-2xl">
                  <div className="aspect-[4/3] overflow-hidden rounded-[14px] border border-[#2B2825]">
                    <LiveSitePreview
                      url={CASE_STUDIES[0].liveUrl}
                      title={CASE_STUDIES[0].translations[typedLocale].shortTitle}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-2 pb-1">
                    <div>
                      <div className="font-mono-meta text-[10px] text-[#F85B38]">
                        01 / {CASE_STUDIES.length} · LIVE ON VERCEL
                      </div>
                      <div className="text-sm font-medium text-[#F3EFE8]">
                        {CASE_STUDIES[0].translations[typedLocale].shortTitle} · {t.services.rows[0].price}
                      </div>
                    </div>
                    <Link
                      href={`${base}/portfolio`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
                      aria-label="Open portfolio"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Hero Progress Rail + Scroll Hint */}
            <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#3A3632]/70 pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-meta text-[11px] text-[#8C857B]">
                {t.services.rows.map((r, idx) => (
                  <Link
                    key={r.code}
                    href={`${base}#services`}
                    className={`transition hover:text-[#F3EFE8] ${
                      idx === 0 ? "text-[#F85B38]" : ""
                    }`}
                  >
                    {r.code} {r.title}
                  </Link>
                ))}
              </div>
              <div className="hidden items-center gap-3 font-mono-meta text-[11px] tracking-[0.14em] text-[#8C857B] sm:flex">
                <span className="h-px w-8 bg-[#6B655D]" />
                <span>{t.hero.scrollHint}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            LAYER 1: WARM PAPER SHEET (#F6F3EE) — FACTS + SERVICES
            ============================================================ */}
        <section className="sheet-base sheet-paper pt-16 pb-24 sm:pt-20 sm:pb-32">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            {/* 01 Facts Hairline Grid (5 columns, 1px hairline via gap-px) */}
            <div className="overflow-hidden rounded-[22px] border border-[#D6CFC3] bg-[#D6CFC3]">
              <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-5">
                {t.facts.items.map((fact) => (
                  <div key={fact.num} className="bg-[#FCFBF8] p-6">
                    <div className="font-mono-meta text-xs font-medium text-[#B5321A]">
                      {fact.num}
                    </div>
                    <p className="mt-3 text-[15px] leading-snug text-[#151311]">
                      {fact.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 02 Services Rows (S01–S06 with left vertical coral line) */}
            <div id="services" className="mt-20 sm:mt-28">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
                    {t.services.eyebrow}
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-light leading-[1.04] tracking-[-0.032em] text-[#151311] sm:text-5xl lg:text-[62px]">
                    {t.services.title}
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-[#57514A] lg:col-span-5 lg:text-lg">
                  {t.services.lead}
                </p>
              </div>

              <div className="relative mt-12 border-t border-[#D6CFC3] pl-0 sm:pl-8">
                {/* Signature Delkind left vertical progress track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-0 hidden w-px bg-[#D6CFC3] sm:block"
                >
                  <div className="h-1/3 w-full bg-[#F85B38]" />
                </div>

                <div className="divide-y divide-[#D6CFC3]">
                  {t.services.rows.map((row) => (
                    <Link
                      key={row.code}
                      href={`${base}/portfolio#${row.categoryHash}`}
                      className="group relative grid items-center gap-4 py-7 transition sm:grid-cols-12 sm:gap-6"
                    >
                      {/* Square node marker on vertical track */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[35px] hidden h-2 w-2 bg-[#D6CFC3] transition group-hover:bg-[#F85B38] sm:block"
                      />

                      <div className="font-mono-meta text-xs text-[#6A635A] sm:col-span-1">
                        {row.code}
                      </div>

                      <div className="sm:col-span-4">
                        <h3 className="font-display text-[26px] font-light leading-tight tracking-[-0.02em] text-[#151311] transition group-hover:text-[#B5321A] sm:text-[32px]">
                          {row.title}
                        </h3>
                      </div>

                      <p className="text-[15px] leading-snug text-[#57514A] sm:col-span-4">
                        {row.desc}
                      </p>

                      <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                        <div className="text-left sm:text-right">
                          <div className="font-mono-meta text-sm font-semibold text-[#151311]">
                            {row.price}
                          </div>
                          <div className="font-mono-meta text-[11px] text-[#6A635A]">
                            {row.timeline}
                          </div>
                        </div>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#857E74] text-[#151311] transition group-hover:border-[#F85B38] group-hover:bg-[#F85B38] group-hover:text-[#0F0E0D]">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            LAYER 2: DARK SHEET (#0F0E0D) — PORTFOLIO PREVIEW + REVIEWS
            ============================================================ */}
        <section id="examples" className="sheet-base sheet-dark pt-20 pb-28 sm:pt-24 sm:pb-32">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            {/* 03 Portfolio Preview */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#F85B38] uppercase">
                  {t.portfolioPreview.eyebrow}
                </div>
                <h2 className="mt-3 font-display text-3xl font-extralight leading-[1.04] tracking-[-0.032em] text-[#F3EFE8] sm:text-5xl lg:text-[62px]">
                  {t.portfolioPreview.title}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-[#B8B0A5] lg:col-span-5">
                {t.portfolioPreview.lead}
              </p>
            </div>

            {/* 3-Column Live Featured Projects Grid (6 of 11 real sites) */}
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {CASE_STUDIES.filter((c) => c.featuredOnHome)
                .slice(0, 6)
                .map((item) => {
                  const data = item.translations[typedLocale];
                  return (
                    <div key={item.slug} className="group flex flex-col">
                      <Link
                        href={`${base}/cases/${item.slug}`}
                        className="relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#3A3632] bg-[#171615]"
                      >
                        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                          <LiveSitePreview url={item.liveUrl} title={data.shortTitle} />
                        </div>
                      </Link>

                      <div className="mt-4 flex items-center justify-between gap-2 font-mono-meta text-[11px] text-[#8C857B]">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-[18px] items-center rounded-[5px] border border-[#57514A] px-1.5 text-[10px] text-[#F3EFE8]">
                            {item.marketCode}
                          </span>
                          <span>{data.categoryLabel}</span>
                        </div>
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F85B38] hover:underline"
                        >
                          {data.metricBadge}
                        </a>
                      </div>

                      <Link
                        href={`${base}/cases/${item.slug}`}
                        className="mt-2 flex items-center justify-between gap-3"
                      >
                        <h3 className="font-display text-2xl font-normal text-[#F3EFE8] transition group-hover:text-[#F85B38]">
                          {data.shortTitle}
                        </h3>
                        <span className="text-xl text-[#F85B38] transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>

                      <p className="mt-2 text-[15px] leading-relaxed text-[#B8B0A5]">
                        {data.flowSummary}
                      </p>
                    </div>
                  );
                })}
            </div>

            <div className="mt-12">
              <Link
                href={`${base}/portfolio`}
                className="btn-ghost-dark inline-flex h-[52px] items-center px-8 text-[15px]"
              >
                {t.portfolioPreview.allWorksCta} ({CASE_STUDIES.length})
              </Link>
            </div>

            {/* 04 Reviews Strip */}
            <div id="reviews" className="mt-24 border-t border-[#3A3632] pt-20">
              <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#F85B38] uppercase">
                {t.reviews.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-extralight leading-[1.04] tracking-[-0.032em] text-[#F3EFE8] sm:text-5xl">
                {t.reviews.title}
              </h2>

              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {t.reviews.items.map((rev) => (
                  <div
                    key={rev.name}
                    className="flex flex-col justify-between rounded-[28px] border border-[#3A3632] bg-[#171615] p-7"
                  >
                    <p className="text-[15px] leading-relaxed text-[#F3EFE8]">
                      “{rev.text}”
                    </p>
                    <div className="mt-7 flex items-center gap-4 border-t border-[#3A3632]/70 pt-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#F85B38] bg-[#201E1C] font-display text-sm font-medium text-[#F3EFE8]">
                        {rev.initials}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#F3EFE8]">{rev.name}</div>
                        <div className="font-mono-meta text-xs text-[#8C857B]">{rev.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            LAYER 3: VIBRANT ORANGE SHEET (#F85B38) — PROCESS + MARQUEE
            ============================================================ */}
        <section id="steps" className="sheet-base sheet-orange pt-20 pb-20 sm:pt-24 sm:pb-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#391F17] uppercase">
              {t.process.eyebrow}
            </div>
            <h2 className="mt-3 max-w-4xl font-display text-3xl font-light leading-[1.04] tracking-[-0.032em] text-[#151311] sm:text-5xl lg:text-[62px]">
              {t.process.title}
            </h2>

            {/* 4-Column Timeline with Signature "ВІД ВАС" lighter-orange sub-cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {t.process.steps.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col justify-between border-t border-[#151311]/25 pt-6"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono-meta text-xs font-semibold text-[#151311]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#151311]" />
                      <span>{step.num}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-normal text-[#151311]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#2C1A15]">
                      {step.desc}
                    </p>
                  </div>

                  {/* Signature Delkind #F97558 "ВІД ВАС" card */}
                  <div className="mt-6 rounded-2xl bg-[#F97558] p-4">
                    <div className="font-mono-meta text-[10px] font-semibold tracking-widest text-[#391F17] uppercase">
                      {t.process.fromYouLabel}
                    </div>
                    <p className="mt-1.5 text-sm leading-snug text-[#151311]">
                      {step.fromYou}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Continuous Service Marquee */}
          <div className="mt-16 overflow-hidden border-y border-[#151311]/20 py-5">
            <div className="animate-marquee items-center gap-8">
              {[...t.services.rows, ...t.services.rows].map((row, i) => (
                <span
                  key={`${row.code}-${i}`}
                  className="inline-flex items-center gap-8 font-display text-xl font-light text-[#151311] sm:text-2xl"
                >
                  <span>{row.title}</span>
                  <span className="h-2 w-2 bg-[#151311]" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            LAYER 4: WARM PAPER SHEET (#F6F3EE) — PRICING + GUARANTEES + FAQ
            ============================================================ */}
        <section id="pricing" className="sheet-base sheet-paper pt-20 pb-8 sm:pt-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            {/* 06 Pricing Header */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
                  {t.pricing.eyebrow}
                </div>
                <h2 className="mt-3 font-display text-3xl font-light leading-[1.04] tracking-[-0.032em] text-[#151311] sm:text-5xl lg:text-[60px]">
                  {t.pricing.title}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-[#57514A] lg:col-span-5">
                {t.pricing.lead}
              </p>
            </div>

            {/* Signature Delkind #ECE8E0 32px-Rounded Pricing Box */}
            <div className="mt-12 rounded-[24px] bg-[#ECE8E0] p-6 sm:rounded-[32px] sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-light text-[#151311] sm:text-3xl">
                    {t.pricing.boxTitle}
                  </h3>
                  <p className="mt-4 font-mono-meta text-xs leading-relaxed text-[#6A635A]">
                    {t.pricing.footnote}
                  </p>
                </div>

                <div className="divide-y divide-[#D6CFC3] lg:col-span-8">
                  {t.services.rows.map((row) => (
                    <div
                      key={row.code}
                      className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div>
                        <div className="text-base font-medium text-[#151311]">{row.title}</div>
                        <div className="font-mono-meta text-xs text-[#6A635A]">
                          {row.timeline}
                        </div>
                      </div>
                      <div className="font-mono-meta text-base font-semibold text-[#151311]">
                        {row.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 07 Guarantees (5 Circular Orange Checkmarks) */}
            <div id="guarantees" className="mt-20 pb-20 sm:mt-24 sm:pb-24">
              <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
                {t.guarantees.eyebrow}
              </div>
              <h2 className="mt-3 font-display text-3xl font-light leading-[1.06] tracking-[-0.03em] text-[#151311] sm:text-5xl">
                {t.guarantees.title}
              </h2>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {t.guarantees.items.map((item) => (
                  <div key={item} className="space-y-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F85B38] text-[#0F0E0D]">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <p className="text-[15px] leading-snug text-[#151311]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 08 Sticky FAQ inside Warm Paper Sheet */}
          <FaqSection t={t} />
        </section>

        {/* ============================================================
            LAYER 5: VIBRANT ORANGE CONTACT SHEET (#F85B38)
            ============================================================ */}
        <ContactFormSection locale={typedLocale} t={t} />
      </main>

      <Footer locale={typedLocale} t={t} />
    </>
  );
}
