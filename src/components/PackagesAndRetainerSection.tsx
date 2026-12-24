import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Locale } from "@/lib/i18n";

interface PackagesAndRetainerSectionProps {
  locale: Locale;
  basePath: string;
}

export function PackagesAndRetainerSection({
  locale,
  basePath,
}: PackagesAndRetainerSectionProps) {
  const isUk = locale === "uk";

  const packages = isUk
    ? [
        {
          tag: "ПАКЕТ 01",
          name: "Старт / Лендінг",
          price: "від $600",
          timeline: "5–7 днів",
          featured: false,
          desc: "Ідеально для швидкого запуску послуги та перших заявок із Google / Meta Ads.",
          features: [
            "Надшвидкий лендінг на Next.js (< 1 сек)",
            "Прототип і конверсійні тексти під вашу нішу",
            "Заявки миттєво в Telegram, Viber та Email",
            "Налаштування Google Analytics 4, Meta Pixel, базове SEO",
          ],
          cta: "Обрати пакет Старт",
        },
        {
          tag: "НАЙПОПУЛЯРНІШИЙ",
          name: "Бізнес-сайт / Магазин",
          price: "від $1 200",
          timeline: "10–14 днів",
          featured: true,
          desc: "Повноцінний багатосторінковий сайт або інтернет-магазин із SEO-структурою та CRM.",
          features: [
            "Багатосторінковий сайт або каталог із фільтрами й кошиком",
            "Технічне SEO (sitemap, OpenGraph, мікророзмітка, блог)",
            "Мультимовність для України та ринків ЄС",
            "Інтеграція з CRM, AI-асистентом або онлайн-оплатою",
          ],
          cta: "Замовити Бізнес-сайт",
        },
        {
          tag: "ПАКЕТ 03 · ПІД КЛЮЧ",
          name: "Сайт + запуск реклами",
          price: "від $2 000",
          timeline: "14 днів",
          featured: false,
          desc: "Готова система лідогенерації: швидкий сайт + професійна реклама в Google Ads під ключ.",
          features: [
            "Усе з пакету «Бізнес-сайт» або 2 посадкові під різні напрямки",
            "Збір семантики й запуск рекламних кампаній у Google Ads",
            "Наскрізне відстеження конверсій і UTM-міток у CRM",
            "Перший місяць оптимізації ставок і зниження ціни ліда",
          ],
          cta: "Запустити під ключ",
        },
      ]
    : [
        {
          tag: "PACKAGE 01",
          name: "Start / Landing Page",
          price: "from $600",
          timeline: "5–7 days",
          featured: false,
          desc: "Built for fast service launch and immediate leads from Google & Meta Ads.",
          features: [
            "Sub-second Next.js landing page (< 1s load)",
            "Conversion copy & structure tailored to your niche",
            "Instant lead alerts to Telegram, Viber & Email",
            "GA4, Meta Pixel, conversion events & core SEO",
          ],
          cta: "Choose Start",
        },
        {
          tag: "MOST POPULAR",
          name: "Business Site / Store",
          price: "from $1,200",
          timeline: "10–14 days",
          featured: true,
          desc: "Full multi-page website or e-commerce store engineered for SEO and CRM automation.",
          features: [
            "Multi-page site or filterable e-commerce catalog",
            "Full technical SEO (sitemap, OpenGraph, blog)",
            "Multilingual setup for local & EU markets",
            "CRM, AI assistant, or online payment integration",
          ],
          cta: "Order Business Site",
        },
        {
          tag: "PACKAGE 03 · TURNKEY",
          name: "Site + Turnkey Ads Launch",
          price: "from $2,000",
          timeline: "14 days",
          featured: false,
          desc: "Complete lead-generation system: fast website + Google Ads campaigns ready to scale.",
          features: [
            "Everything in Business Site or 2 ad-targeted landing pages",
            "Keyword research & Google Ads campaign setup",
            "End-to-end UTM & conversion tracking into CRM",
            "First month of bid optimization to lower CPL",
          ],
          cta: "Launch Turnkey",
        },
      ];

  const retainer = isUk
    ? {
        eyebrow: "ЩОМІСЯЧНИЙ СУПРОВІД · RETAINER",
        title: "Щомісячне ведення: Google Ads + SEO + підтримка",
        price: "від $250 / міс",
        desc: "Не залишаємо вас сам-на-сам після запуску. Ведемо рекламу, знижуємо ціну ліда, додаємо нові сторінки/статті під SEO та підтримуємо сайт 24/7.",
        items: [
          "Щотижнева оптимізація Google Ads та контроль CPL",
          "Розвиток SEO-блогу та індексації в Google Search Console",
          "Швидкі правки на сайті, нові акції та A/B тести оферів",
          "Прозорий звіт раз на місяць у цифрах (кліки, заявки, ціна ліда)",
        ],
        cta: "Підключити супровід",
      }
    : {
        eyebrow: "MONTHLY RETAINER",
        title: "Monthly Growth: Google Ads + SEO + Support",
        price: "from $250 / mo",
        desc: "Continuous lead growth after launch: we manage Google Ads, lower cost per lead, publish SEO articles, and keep your site evolving.",
        items: [
          "Weekly Google Ads optimization & CPL control",
          "SEO blog growth & Google Search Console monitoring",
          "Fast site updates, seasonal offers & A/B testing",
          "Clear monthly report in numbers (clicks, leads, CPL)",
        ],
        cta: "Discuss Retainer",
      };

  return (
    <div className="mt-12 space-y-8">
      {/* 3 Clear Packages */}
      <div className="grid gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-8 ${
              pkg.featured
                ? "border border-[#151311] bg-[#151311] text-[#F3EFE8] shadow-2xl"
                : "border border-[#D6CFC3] bg-[#FCFBF8] text-[#151311]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-meta text-[11px] font-semibold tracking-[0.1em] uppercase ${
                    pkg.featured ? "text-[#F85B38]" : "text-[#B5321A]"
                  }`}
                >
                  {pkg.tag}
                </span>
                <span
                  className={`font-mono-meta text-xs ${
                    pkg.featured ? "text-[#8C857B]" : "text-[#6A635A]"
                  }`}
                >
                  {pkg.timeline}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-normal sm:text-[28px]">
                {pkg.name}
              </h3>

              <div className="mt-3 font-mono-meta text-3xl font-semibold tracking-tight sm:text-4xl">
                <span className={pkg.featured ? "text-[#F85B38]" : "text-[#151311]"}>
                  {pkg.price}
                </span>
              </div>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  pkg.featured ? "text-[#B8B0A5]" : "text-[#57514A]"
                }`}
              >
                {pkg.desc}
              </p>

              <ul
                className={`mt-6 space-y-3 border-t pt-6 text-[14.5px] leading-snug ${
                  pkg.featured
                    ? "border-[#3A3632] text-[#F3EFE8]"
                    : "border-[#D6CFC3] text-[#151311]"
                }`}
              >
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        pkg.featured ? "text-[#F85B38]" : "text-[#B5321A]"
                      }`}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`${basePath}#contact`}
              className={`mt-8 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${
                pkg.featured ? "btn-accent" : "btn-dark-solid"
              }`}
            >
              <span>{pkg.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      {/* Separate Retainer Upsell Card */}
      <div className="rounded-[28px] border border-[#D6CFC3] bg-[#ECE8E0] p-7 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono-meta text-xs font-semibold tracking-[0.1em] text-[#B5321A] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{retainer.eyebrow}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-light leading-tight text-[#151311] sm:text-3xl">
              {retainer.title}
            </h3>
            <div className="mt-3 font-mono-meta text-2xl font-semibold text-[#151311]">
              {retainer.price}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#57514A]">
              {retainer.desc}
            </p>
          </div>

          <div className="lg:col-span-5">
            <ul className="space-y-3 text-[15px] text-[#151311]">
              {retainer.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F85B38] text-[#0F0E0D]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 lg:text-right">
            <Link
              href={`${basePath}#contact`}
              className="btn-dark-solid inline-flex h-12 items-center justify-center px-6 text-sm whitespace-nowrap"
            >
              {retainer.cta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
