# Project History — BOBR STUDIO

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
