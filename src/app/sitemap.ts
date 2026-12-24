import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { CASE_STUDIES } from "@/data/cases";
import { BLOG_ARTICLES } from "@/data/blog";
import { SERVICE_SEGMENTS } from "@/data/segments";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE.siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  for (const locale of LOCALES) {
    entries.push(
      {
        url: `${SITE.siteUrl}/${locale}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: locale === "uk" ? 1 : 0.9,
      },
      {
        url: `${SITE.siteUrl}/${locale}/portfolio`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      },
      {
        url: `${SITE.siteUrl}/${locale}/blog`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      }
    );

    for (const seg of SERVICE_SEGMENTS) {
      entries.push({
        url: `${SITE.siteUrl}/${locale}/services/${seg.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    for (const c of CASE_STUDIES) {
      entries.push({
        url: `${SITE.siteUrl}/${locale}/cases/${c.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    for (const a of BLOG_ARTICLES) {
      entries.push({
        url: `${SITE.siteUrl}/${locale}/blog/${a.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  return entries;
}
