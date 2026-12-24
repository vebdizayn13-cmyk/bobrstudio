import React from "react";
import { Check, X } from "lucide-react";
import { Locale } from "@/lib/i18n";

interface WhyNextjsSectionProps {
  locale: Locale;
}

export function WhyNextjsSection({ locale }: WhyNextjsSectionProps) {
  const isUk = locale === "uk";

  const copy = isUk
    ? {
        eyebrow: "ЧОМУ NEXT.JS, А НЕ WORDPRESS / ELEMENTOR",
        title: "Технологія, яка економить ваш рекламний бюджет",
        lead: "Простими словами для власника бізнесу — без технічного жаргону: чому швидкий сайт приносить більше заявок із тих самих грошей у Google Ads.",
        leftCol: "BOBR STUDIO · NEXT.JS",
        rightCol: "WORDPRESS / ELEMENTOR / КОНСТРУКТОРИ",
        rows: [
          {
            metric: "Швидкість на смартфоні",
            good: "Завантаження < 1 сек — клієнти з реклами не встигають закрити вкладку",
            bad: "3–6 секунд завантаження — до 40% платних кліків ідуть до конкурентів",
          },
          {
            metric: "Google Ads та SEO",
            good: "Чистий код, вищий Quality Score у Google Ads і швидка індексація в пошуку",
            bad: "Важкі скрипти знижують позиції в Google та роблять клік у рекламі дорожчим",
          },
          {
            metric: "Надійність 24/7",
            good: "Не «падає» після оновлень плагінів, захищений від зламів і вірусів",
            bad: "Постійні конфлікти плагінів, зламані форми заявок і витрати на латання",
          },
          {
            metric: "Власність і свобода",
            good: "100% ваш код на GitHub без прив’язки до самописних CMS і щомісячних платформ",
            bad: "Прив’язка до конструктора або підрядника, щомісячні платежі за платформу",
          },
        ],
      }
    : {
        eyebrow: "WHY NEXT.JS INSTEAD OF WORDPRESS / ELEMENTOR",
        title: "Architecture that lowers your ad cost per lead",
        lead: "In plain business terms: why a sub-second Next.js site generates more leads from the exact same Google Ads budget.",
        leftCol: "BOBR STUDIO · NEXT.JS",
        rightCol: "WORDPRESS / ELEMENTOR / BUILDERS",
        rows: [
          {
            metric: "Mobile load speed",
            good: "Loads in < 1 second — paid mobile clicks stay and convert",
            bad: "3–6 seconds load time — up to 40% of ad clicks bounce immediately",
          },
          {
            metric: "Google Ads & SEO",
            good: "Clean markup boosts Google Ads Quality Score and organic rankings",
            bad: "Bloated builder scripts hurt SEO and inflate your cost per click",
          },
          {
            metric: "24/7 reliability",
            good: "Never breaks from plugin updates; secure edge hosting with zero downtime",
            bad: "Fragile plugin conflicts, broken lead forms, and constant security patches",
          },
          {
            metric: "Full ownership",
            good: "100% your clean code on GitHub — zero CMS or subscription lock-in",
            bad: "Locked into monthly builder subscriptions or proprietary agency panels",
          },
        ],
      };

  return (
    <div id="why-nextjs" className="mt-20 border-t border-[#D6CFC3] pt-20 sm:mt-24 sm:pt-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
            {copy.eyebrow}
          </div>
          <h2 className="mt-3 font-display text-3xl font-light leading-[1.05] tracking-[-0.03em] text-[#151311] sm:text-5xl">
            {copy.title}
          </h2>
        </div>
        <p className="text-base leading-relaxed text-[#57514A] lg:col-span-5">
          {copy.lead}
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-[24px] border border-[#D6CFC3] bg-[#FCFBF8]">
        {/* Table Header (desktop) */}
        <div className="hidden grid-cols-12 border-b border-[#D6CFC3] bg-[#ECE8E0] px-6 py-3.5 font-mono-meta text-[11px] font-semibold tracking-[0.08em] uppercase lg:grid">
          <div className="col-span-3 text-[#6A635A]" />
          <div className="col-span-5 text-[#151311]">{copy.leftCol}</div>
          <div className="col-span-4 text-[#6A635A]">{copy.rightCol}</div>
        </div>

        <div className="divide-y divide-[#D6CFC3]">
          {copy.rows.map((row) => (
            <div
              key={row.metric}
              className="grid gap-4 p-6 lg:grid-cols-12 lg:items-center lg:gap-6"
            >
              <div className="font-display text-lg font-medium text-[#151311] lg:col-span-3">
                {row.metric}
              </div>

              <div className="flex items-start gap-3 lg:col-span-5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F85B38] text-[#0F0E0D]">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <p className="text-[15px] leading-snug font-medium text-[#151311]">
                  {row.good}
                </p>
              </div>

              <div className="flex items-start gap-3 lg:col-span-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#ECE8E0] text-[#6A635A]">
                  <X className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-snug text-[#6A635A]">{row.bad}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
