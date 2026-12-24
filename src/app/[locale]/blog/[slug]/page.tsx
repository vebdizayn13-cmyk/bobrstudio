import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Send } from "lucide-react";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { BLOG_ARTICLES, getBlogBySlug, getLocalizedArticle } from "@/data/blog";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const a of BLOG_ARTICLES) {
      params.push({ locale, slug: a.slug });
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
  const article = getBlogBySlug(slug);
  if (!article) return {};

  const item = getLocalizedArticle(article, locale);
  const title = `${item.title} — ${SITE.name}`;
  const url = `${SITE.siteUrl}/${locale}/blog/${slug}`;
  const ogImg = `${SITE.siteUrl}/${locale}/opengraph-image`;

  return {
    title,
    description: item.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      url,
      title,
      description: item.excerpt,
      images: [{ url: ogImg, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: item.excerpt, images: [ogImg] },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);
  const item = getLocalizedArticle(article, typedLocale);
  const isUk = typedLocale === "uk";
  const base = `/${typedLocale}`;

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="case" />
      <main className="flex-1">
        {/* Dark Article Header */}
        <section className="bg-[#0F0E0D] pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-[860px] px-4 sm:px-8">
            <Link
              href={`${base}/blog`}
              className="font-mono-meta text-xs text-[#8C857B] transition hover:text-[#F85B38]"
            >
              ← {isUk ? "Усі статті блогу" : "All blog articles"}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono-meta text-xs">
              <span className="rounded-full bg-[#F85B38] px-3 py-1 font-semibold text-[#0F0E0D]">
                {item.category}
              </span>
              <span className="text-[#8C857B]">{item.readTime}</span>
              <span className="text-[#8C857B]">· {item.date}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-light leading-[1.08] tracking-[-0.03em] text-[#F3EFE8] sm:text-5xl">
              {item.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-[#B8B0A5]">
              {item.excerpt}
            </p>
          </div>
        </section>

        {/* Warm Paper Article Body */}
        <article className="sheet-base sheet-paper pt-16 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[860px] space-y-10 px-4 sm:px-8">
            {item.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-normal leading-snug text-[#151311] sm:text-3xl">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#57514A] sm:text-[17px]">
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-[20px] bg-[#ECE8E0] p-6 text-[15px] text-[#151311]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F85B38]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* Orange Audit CTA */}
        <section className="sheet-base sheet-orange pt-16 pb-24 sm:pt-20 sm:pb-28">
          <div className="mx-auto max-w-[860px] px-4 text-center sm:px-8">
            <h2 className="font-display text-3xl font-light leading-[1.08] tracking-[-0.03em] text-[#151311] sm:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base text-[#2C1A15]">{t.contact.bullets}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`${base}#contact`}
                className="btn-dark-solid inline-flex h-[52px] items-center px-8 text-sm"
              >
                {t.hero.primaryCta}
              </Link>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ink inline-flex h-[52px] items-center gap-2 px-7 text-sm"
              >
                <Send className="h-4 w-4" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={typedLocale} t={t} />
    </>
  );
}
