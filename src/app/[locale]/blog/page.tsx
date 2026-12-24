import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";
import { BLOG_ARTICLES, getLocalizedArticle } from "@/data/blog";
import { SITE } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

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
  const isUk = locale === "uk";
  const title = isUk
    ? `Блог про сайти, Google Ads та SEO — ${SITE.name}`
    : `Blog on Next.js Websites, Google Ads & SEO — ${SITE.name}`;
  const description = isUk
    ? "Практичні статті для власників бізнесу: скільки коштує сайт, чому реклама не дає заявок, Next.js чи WordPress."
    : "Practical guides for business owners: website pricing, Google Ads conversion, Next.js vs WordPress, AI & CRM.";
  const url = `${SITE.siteUrl}/${locale}/blog`;
  const ogImg = `${SITE.siteUrl}/${locale}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      url,
      title,
      description,
      images: [{ url: ogImg, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImg] },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const t = getTranslations(typedLocale);
  const isUk = typedLocale === "uk";
  const base = `/${typedLocale}`;

  return (
    <>
      <Navbar locale={typedLocale} t={t} mode="portfolio" />
      <main className="flex-1 bg-[#0F0E0D] text-[#F3EFE8]">
        <section className="mx-auto max-w-[1440px] px-4 pt-14 pb-20 sm:px-8 sm:pt-20">
          <div className="font-mono-meta text-xs tracking-[0.12em] uppercase">
            <span className="text-[#F85B38]">
              {BLOG_ARTICLES.length} {isUk ? "СТАТЕЙ" : "ARTICLES"}
            </span>{" "}
            <span className="text-[#8C857B]">· SEO · GOOGLE ADS · NEXT.JS</span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-[34px] font-light leading-[1.05] tracking-[-0.03em] text-[#F3EFE8] sm:text-5xl lg:text-[62px]">
            {isUk
              ? "Блог для власників бізнесу про сайти й заявки з Google"
              : "Practical guides on websites, SEO & Google Ads"}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
            {isUk
              ? "Чесні розбори цін, швидкості Next.js, конверсії лендінгів та AI-автоматизацій — без зайвого жаргону."
              : "Honest breakdowns of website pricing, Next.js speed, landing conversion, and AI automation."}
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_ARTICLES.map((article) => {
              const item = getLocalizedArticle(article, typedLocale);
              return (
                <Link
                  key={item.slug}
                  href={`${base}/blog/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#3A3632] bg-[#171615] p-7 transition hover:border-[#F85B38]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-meta text-[11px] text-[#8C857B]">
                      <span className="rounded-full border border-[#3A3632] bg-[#201E1C] px-3 py-1 text-[#F85B38]">
                        {item.category}
                      </span>
                      <span>{item.readTime}</span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-normal leading-snug text-[#F3EFE8] transition group-hover:text-[#F85B38]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#B8B0A5]">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#3A3632]/70 pt-4 font-mono-meta text-xs text-[#8C857B]">
                    <span>{item.date}</span>
                    <span className="inline-flex items-center gap-1 text-[#F3EFE8] transition group-hover:text-[#F85B38]">
                      {isUk ? "Читати" : "Read"} <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Free Audit CTA */}
          <div className="mt-16 rounded-[24px] bg-[#F85B38] p-8 text-[#151311] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <h2 className="max-w-2xl font-display text-2xl font-light leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                {isUk
                  ? "Хочете дізнатися, скільки клієнтів шукають вашу послугу в Google?"
                  : "Want to see how many clients search for your service on Google?"}
              </h2>
              <Link
                href={`${base}#contact`}
                className="btn-dark-solid inline-flex h-[52px] shrink-0 items-center px-7 text-sm"
              >
                {t.hero.primaryCta}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={typedLocale} t={t} />
    </>
  );
}
