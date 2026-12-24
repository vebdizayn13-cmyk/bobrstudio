# Project History — BOBR STUDIO

## 2026-12-25 — Polished Segment Hero Typography, Eyebrows & 60fps 3D Animations
- Replaced heavy orange eyebrow pills on `/[locale]/services/[slug]` with crisp editorial mono eyebrows (`01 · ДЛЯ ЛОКАЛЬНОГО БІЗНЕСУ`).
- Tightened all 4 segment H1 headlines into clean 2-tone display typography matching the main page (muted lead line + bright second line with `#F85B38` accent).
- Added dedicated 60fps floating + pointer-parallax 3D tactile blocks visual (`SegmentHeroVisual.tsx`) and sticky curtain scroll (`HeroScrollWrapper`) to all 4 segment landing pages.

## 2026-12-25 — Refined Segment Navigation, Services Dropdown & Unified Portfolio Link
- Removed split per-segment case grids on `/[locale]/services/[slug]` pages and replaced them with a unified CTA linking to the full filterable `/[locale]/portfolio`.
- Upgraded scenario navigation to a sleek 4-card top switcher bar on every `/services/*` page plus an interactive **"Послуги ▾"** dropdown menu in `Navbar.tsx` (desktop & mobile) so visitors always know where they are and can jump to any scenario in 1 click.

## 2026-12-25 — 4 Dedicated Google Ads / SEO Segment Landing Pages & Scenario Switcher
- Added 4 targeted landing pages (`/[locale]/services/[slug]` + short `/services/[slug]` redirects for Google Ads) with tailored offers, pain/solution cards, deliverables, relevant live cases, and individual OpenGraph metadata:
  - `/uk/services/business` — Сайт для локального бізнесу (Instagram → Google за 14 днів)
  - `/uk/services/redesign` — Редизайн старого сайту (переїзд з WordPress/Tilda на Next.js зі збереженням SEO + аудит втрат)
  - `/uk/services/landing` — Швидкий лендінг на старті (упаковка за 7–10 днів від $600)
  - `/uk/services/ecommerce` — Інтернет-магазин під ключ ($1 500–$2 500 під SEO та Google Shopping)
- Added **"З чим ви прийшли сьогодні?" (`SituationSwitcherSection.tsx`)** 4-card scenario navigator on the Homepage.
- Added all 4 segment landing pages across all 7 languages to `src/app/sitemap.ts`.

## 2026-12-25 — Strategic Conversion Upgrade (Hero Offer, 3 Packages + Retainer, Next.js vs WordPress, SEO Blog & Sitemap)
- **Hero & Lead Magnet CTA:** Updated main offer to *"Надшвидкі сайти на Next.js · Google Ads і SEO за 14 днів — від $600."* with lead-magnet CTA (*"Отримати безкоштовний експрес-аудит ніші"*) + direct Telegram / Viber pills.
- **Transparent 3-Tier Pricing + Retainer (`PackagesAndRetainerSection.tsx`):** Added 3 clear USD packages (*Старт / Лендінг від $600*, *Бізнес-сайт / Магазин від $1 200*, *Сайт + запуск реклами від $2 000*) plus a dedicated monthly Retainer block (*Щомісячне ведення: Google Ads + SEO + підтримка — від $250/міс*).
- **Next.js vs WordPress / Elementor (`WhyNextjsSection.tsx`):** Added jargon-free business comparison table highlighting `< 1s` speed, Google Ads Quality Score, reliability, and 100% ownership.
- **Business-Metric Case Cards:** Added compact 3-metric strips directly on homepage featured case cards.
- **SEO Blog & Technical SEO:** Launched `/[locale]/blog` and `/[locale]/blog/[slug]` with 5 high-intent Ukrainian/English articles, added Blog links to Navbar & Footer, and generated `src/app/sitemap.ts` (`/sitemap.xml`) and `src/app/robots.ts` (`/robots.txt`) for Google Search Console.

## 2026-12-24 — OpenGraph & Social Preview Cards
- Added dynamic `1200×630` branded OpenGraph preview cards (`src/app/opengraph-image.tsx` and localized `src/app/[locale]/opengraph-image.tsx` for all 7 languages) and fixed spacing around the `70%` coral highlight in Satori flex layout.
- Added full `openGraph` (`og:title`, `og:description`, `og:image`, `og:url`, `og:site_name`, `og:locale`) and `twitter` (`summary_large_image`) metadata across root layout, localized homepages, `/[locale]/portfolio`, and all `/[locale]/cases/[slug]` pages.
- Updated `SITE.siteUrl` to `https://bobrstudio.vercel.app` so Telegram, Viber, LinkedIn, and Facebook scrapers resolve preview images reliably.

## 2026-12-24 — Added FavoritBud 3-Style E-Commerce Cases to Bobr Studio Portfolio
- Added 3 new `ecommerce` portfolio cases to `src/data/cases.ts` (cases `12`, `13`, `14`) with full Ukrainian & English case study copy and live interactive previews:
  - `favoritbud-industrial` (`v6.html` — Portwal Editorial) — **featured on the Bobr Studio home page** (`featuredOnHome: true`).
  - `favoritbud-navy` (`v5.html` — Deep Navy Corporate).
  - `favoritbud-sunlit` (`v4.html` — Sunlit Modern Light UI).
- Verified clean Next.js production build (`118/118` static pages generated, zero TypeScript/ESLint errors).
- Fixed `src/components/LiveSitePreview.tsx` so portfolio and home-page live site previews automatically mount via `IntersectionObserver` instead of staying stuck on the dark placeholder.
- Deployed to Vercel production: https://bobrstudio.vercel.app

## 2026-12-23 — High-Ticket Sales System, Cold-Calling CRM Prototype & FavoritBud 6-Style E-Commerce Showcase
- **Sales Playbook & Cold-Calling System:**
  - Created `client-sales-playbook.md` and printable 3-page A4 `client-sales-playbook.pdf` covering 3 high-ticket B2B niches (building materials, custom manufacturing, energy/engineering), Ukrainian Google Maps/Search queries, cold-call scripts, messenger follow-ups, and 3-tier pricing packages ($950 / $1500 / $2400 + $120–$150/mo retainer).
  - Built standalone interactive `cold-calling-crm.html` prototype tailored to the 3 niches, 27 Ukrainian target cities + international markets (`UA/PL/EU/US`), separate links & multi-phone/messenger columns, CSV import/export, and built-in slide-out scripts & packages drawer.
- **ТОВ ВКП «ФАВОРИТБУД» Interactive E-Commerce Demos (`public/demo/favoritbud/`):**
  - Built 6 complete, responsive interactive store concepts (catalog with category filters & live cart drawer, Profnastil/Sandwich-Panel calculator with automatic −7%/−12% wholesale discounts, turnkey services, and Bento realized projects gallery):
    - `index.html` — V1 Light European Minimalism
    - `v2.html` — V2 Dark Graphite & Orange Industrial (Apex Ridge)
    - `v3.html` — V3 Crisp White & Crimson Corporate (Lafarge)
    - `v4.html` — V4 Sunlit Airy Light Premium with live looping video hero, frosted glass product cards, phone header & terracotta FavoritBud roof logo
    - `v5.html` — V5 Deep Navy Architectural (SkyStructure) with live looping video hero, 3 frosted glass price cards, light refined calculator, phone header & sky-blue FavoritBud roof logo
    - `v6.html` — V6 Portwal Industrial Editorial (warm concrete + carbon + `#F2561B`, live video hero, marquee ticker, hairline spec tables, riveted dark Spec Plate calculator & giant footer watermark)
  - Cleaned footer columns and sharpened footer brand copy on `v4.html`, `v5.html`, and `v6.html`.
  - Live Demo URLs (Vercel):
    - V5 (Recommended for FavoritBud): https://bobrstudio.vercel.app/demo/favoritbud/v5.html
    - V4 (Light Sunny): https://bobrstudio.vercel.app/demo/favoritbud/v4.html
    - V6 (Portwal Editorial): https://bobrstudio.vercel.app/demo/favoritbud/v6.html

## 2026-12-22 — Project History Rule & Documentation
- Added `PROJECT_HISTORY.md` to track all releases, design iterations, and deployments before every push.

## 2026-12-19 — Initial Build, Delkind Redesign, Portfolio & Vercel Launch
- **Scaffolded Next.js 15 + TypeScript + Tailwind CSS v4** application with 7 European languages (`uk`, `en`, `de`, `pl`, `es`, `fr`, `it`) and `hreflang` SEO metadata.
- **Redesigned in Delkind Studio visual system:**
  - 3 alternating overlapping rounded sheets (`#0F0E0D` dark, `#F6F3EE` warm paper, `#F85B38` coral-orange), `Montserrat` light display headings, `Onest` body text, and `JetBrains Mono` indices/prices.
  - Enlarged `BOBR STUDIO` beaver-at-laptop vector logo with `"Розробка сайтів для бізнесу"` subtitle in navbar.
  - Synchronized 60fps 3D tactile morphing blocks animation (sinusoidal float + pointer parallax + raised UI skeletons + cursor glide) paired with the `01 / 06` animated progress slider under the Hero CTA.
  - Sticky curtain parallax scroll transition between the Hero and the Warm Paper Facts sheet.
- **Added 11 real Vercel client projects** to `src/data/cases.ts` with niche-based titles, live scaled previews (`LiveSitePreview`), dedicated `/[locale]/portfolio` catalog with category chips, and individual `/[locale]/cases/[slug]` pages.
- **Built conversion backend & AI assistant:**
  - `/api/lead` (ready for Telegram Bot + Resend Email to `vebdizayn13@gmail.com`).
  - `/api/chat` + Delkind-style opened AI Assistant widget (`400×600px` with inline option chips and built-in lead form).
- **Published:**
  - GitHub: https://github.com/vebdizayn13-cmyk/bobrstudio
  - Production (Vercel): https://bobrstudio.vercel.app
