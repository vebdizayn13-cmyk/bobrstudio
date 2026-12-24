import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, Send } from "lucide-react";
import { BobrLogo } from "@/components/BobrLogo";
import { SITE } from "@/data/site";
import { LOCALES, LOCALE_META, Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";

interface FooterProps {
  locale: Locale;
  t: TranslationDict;
}

export function Footer({ locale, t }: FooterProps) {
  const base = `/${locale}`;

  return (
    <footer className="sheet-base sheet-dark border-t border-[#3A3632]/50 pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Brand + Social Circles */}
          <div className="space-y-5 lg:col-span-5">
            <Link href={base}>
              <BobrLogo tone="dark" size="lg" />
            </Link>
            <p className="max-w-sm text-base leading-relaxed text-[#B8B0A5]">
              {t.footer.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] bg-[#171615] text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                href={SITE.viberUrl}
                aria-label="Viber"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] bg-[#171615] text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] bg-[#171615] text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] bg-[#171615] font-mono-meta text-xs text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
              >
                IG
              </a>
              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3632] bg-[#171615] font-mono-meta text-xs text-[#F3EFE8] transition hover:border-[#F85B38] hover:bg-[#F85B38] hover:text-[#0F0E0D]"
              >
                IN
              </a>
            </div>
            <p className="font-mono-meta text-xs text-[#8C857B]">{t.footer.location}</p>
          </div>

          {/* Right 3 Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="font-mono-meta text-xs uppercase tracking-widest text-[#8C857B]">
                {t.footer.colServices}
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B8B0A5]">
                {t.services.rows.slice(0, 5).map((row) => (
                  <li key={row.code}>
                    <Link
                      href={`${base}/portfolio#${row.categoryHash}`}
                      className="transition hover:text-[#F3EFE8]"
                    >
                      {row.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono-meta text-xs uppercase tracking-widest text-[#8C857B]">
                {t.footer.colStudio}
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B8B0A5]">
                <li>
                  <Link href={`${base}/portfolio`} className="transition hover:text-[#F3EFE8]">
                    {t.nav.portfolio}
                  </Link>
                </li>
                <li>
                  <Link href={`${base}#pricing`} className="transition hover:text-[#F3EFE8]">
                    {t.nav.pricing}
                  </Link>
                </li>
                <li>
                  <Link href={`${base}/blog`} className="transition hover:text-[#F3EFE8]">
                    {t.nav.blog}
                  </Link>
                </li>
                <li>
                  <Link href={`${base}#steps`} className="transition hover:text-[#F3EFE8]">
                    {t.process.eyebrow.replace(/^\d+\s*/, "")}
                  </Link>
                </li>
                <li>
                  <Link href={`${base}#faq`} className="transition hover:text-[#F3EFE8]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-meta text-xs uppercase tracking-widest text-[#8C857B]">
                {t.footer.colContacts}
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#B8B0A5]">
                <li>
                  <a
                    href={`tel:${SITE.phoneRaw}`}
                    className="inline-flex items-center gap-2 transition hover:text-[#F3EFE8]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F85B38]" />
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#F85B38]"
                  >
                    Telegram · {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={SITE.viberUrl} className="transition hover:text-[#F85B38]">
                    Viber · {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="transition hover:text-[#F3EFE8]"
                  >
                    {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Delkind-style Full-Width Wordmark */}
        <div
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden border-t border-[#3A3632]/60 pt-8 text-center font-display text-[13vw] font-extralight leading-[0.88] tracking-[-0.04em] text-[#201E1C] sm:text-[11vw]"
        >
          BOBR STUDIO
        </div>

        {/* Bottom bar with inline language switcher */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#3A3632]/50 pt-6 text-xs text-[#8C857B] sm:flex-row">
          <p>
            © {SITE.year} {SITE.name}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-3 font-mono-meta">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}`}
                className={`transition ${
                  loc === locale ? "text-[#F85B38] font-semibold" : "hover:text-[#F3EFE8]"
                }`}
              >
                {LOCALE_META[loc].code}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
