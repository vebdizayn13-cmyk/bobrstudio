"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BobrLogo } from "@/components/BobrLogo";
import { LOCALES, LOCALE_META, Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";
import { SERVICE_SEGMENTS, getLocalizedSegment } from "@/data/segments";

interface NavbarProps {
  locale: Locale;
  t: TranslationDict;
  mode?: "home" | "portfolio" | "case";
}

export function Navbar({ locale, t, mode = "home" }: NavbarProps) {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchLocaleHref = (target: Locale) => {
    if (!pathname) return `/${target}`;
    const segments = pathname.split("/");
    if (segments.length > 1 && LOCALES.includes(segments[1] as Locale)) {
      segments[1] = target;
      return segments.join("/") || `/${target}`;
    }
    return `/${target}`;
  };

  const base = `/${locale}`;

  return (
    <header className="sticky top-0 z-40 h-[76px] border-b border-[#3A3632]/70 bg-[#0F0E0D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-6">
          <Link href={base} className="focus:outline-none">
            <BobrLogo tone="dark" subtitle={t.hero.eyebrow} />
          </Link>
          {mode !== "home" && (
            <Link
              href={mode === "case" ? `${base}/portfolio` : base}
              className="hidden items-center gap-1.5 font-mono-meta text-xs text-[#B8B0A5] transition hover:text-[#F3EFE8] sm:inline-flex"
            >
              ← {mode === "case" ? t.nav.backToCases : t.nav.backHome}
            </Link>
          )}
        </div>

        {/* Right cluster matching Delkind header */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-7 text-[15px] text-[#B8B0A5]">
            <div className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((o) => !o)}
                className="inline-flex items-center gap-1 transition hover:text-[#F3EFE8]"
              >
                <span>{t.nav.services}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setServicesOpen(false)}
                  />
                  <div className="absolute left-0 z-20 mt-3 w-80 overflow-hidden rounded-2xl border border-[#3A3632] bg-[#171615] p-2 shadow-2xl">
                    {SERVICE_SEGMENTS.map((seg) => {
                      const sData = getLocalizedSegment(seg, locale);
                      return (
                        <Link
                          key={seg.slug}
                          href={`${base}/services/${seg.slug}`}
                          onClick={() => setServicesOpen(false)}
                          className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition hover:bg-[#201E1C]"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-[#F3EFE8]">
                              {sData.shortTitle}
                            </div>
                            <div className="truncate font-mono-meta text-[10px] text-[#8C857B]">
                              {sData.audienceTag}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono-meta text-[11px] font-semibold text-[#F85B38]">
                            {sData.priceBadge}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
            <Link
              href={`${base}/portfolio`}
              className={`transition hover:text-[#F3EFE8] ${
                mode === "portfolio" ? "text-[#F85B38]" : ""
              }`}
            >
              {t.nav.portfolio}
            </Link>
            <Link href={`${base}#pricing`} className="transition hover:text-[#F3EFE8]">
              {t.nav.pricing}
            </Link>
            <Link href={`${base}/blog`} className="transition hover:text-[#F3EFE8]">
              {t.nav.blog}
            </Link>
          </nav>

          {/* 7-language switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="inline-flex items-center gap-1 font-mono-meta text-xs font-medium text-[#F3EFE8] transition hover:text-[#F85B38]"
              aria-label="Select language"
            >
              <span>{LOCALE_META[locale].code}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition ${langOpen ? "rotate-180" : ""}`} />
            </button>

            {langOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                <div className="absolute right-0 z-20 mt-3 w-40 overflow-hidden rounded-2xl border border-[#3A3632] bg-[#171615] p-1.5 shadow-2xl">
                  {LOCALES.map((loc) => (
                    <Link
                      key={loc}
                      href={switchLocaleHref(loc)}
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                        loc === locale
                          ? "bg-[#F85B38] font-semibold text-[#0F0E0D]"
                          : "text-[#B8B0A5] hover:bg-[#201E1C] hover:text-[#F3EFE8]"
                      }`}
                    >
                      <span>{LOCALE_META[loc].nativeName}</span>
                      <span className="font-mono-meta text-[10px]">
                        {LOCALE_META[loc].code}
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          <Link
            href={`${base}#contact`}
            className="btn-accent inline-flex h-[38px] items-center px-5 text-sm"
          >
            {t.nav.cta}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setLangOpen((o) => !o)}
            className="rounded-full border border-[#3A3632] bg-[#171615] px-3 py-1.5 font-mono-meta text-xs text-[#F3EFE8]"
          >
            {LOCALE_META[locale].code}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-full border border-[#3A3632] bg-[#171615] p-2 text-[#F3EFE8]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile language bar */}
      {langOpen && (
        <div className="border-b border-[#3A3632] bg-[#171615] px-4 py-3 lg:hidden">
          <div className="flex flex-wrap gap-2">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={switchLocaleHref(loc)}
                onClick={() => setLangOpen(false)}
                className={`rounded-full px-3 py-1.5 font-mono-meta text-xs ${
                  loc === locale
                    ? "bg-[#F85B38] font-semibold text-[#0F0E0D]"
                    : "border border-[#3A3632] bg-[#201E1C] text-[#B8B0A5]"
                }`}
              >
                {LOCALE_META[loc].code} · {LOCALE_META[loc].nativeName}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-[#3A3632] bg-[#171615] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-2">
            <div className="px-3 pt-1 font-mono-meta text-[10px] text-[#8C857B] uppercase">
              {t.nav.services}
            </div>
            {SERVICE_SEGMENTS.map((seg) => {
              const sData = getLocalizedSegment(seg, locale);
              return (
                <Link
                  key={seg.slug}
                  href={`${base}/services/${seg.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#F3EFE8] hover:bg-[#201E1C]"
                >
                  <span>{sData.shortTitle}</span>
                  <span className="font-mono-meta text-xs text-[#F85B38]">
                    {sData.priceBadge}
                  </span>
                </Link>
              );
            })}
            <div className="my-1 border-t border-[#3A3632]" />
            <Link
              href={`${base}/portfolio`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-base text-[#F3EFE8]"
            >
              {t.nav.portfolio}
            </Link>
            <Link
              href={`${base}#pricing`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-base text-[#F3EFE8]"
            >
              {t.nav.pricing}
            </Link>
            <Link
              href={`${base}/blog`}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-base text-[#F3EFE8]"
            >
              {t.nav.blog}
            </Link>
            <Link
              href={`${base}#contact`}
              onClick={() => setMobileOpen(false)}
              className="btn-accent mt-2 inline-flex h-12 items-center justify-center text-sm"
            >
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
