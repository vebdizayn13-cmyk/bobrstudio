import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Locale } from "@/lib/i18n";
import { SERVICE_SEGMENTS, getLocalizedSegment } from "@/data/segments";

interface SituationSwitcherSectionProps {
  locale: Locale;
  basePath: string;
}

export function SituationSwitcherSection({
  locale,
  basePath,
}: SituationSwitcherSectionProps) {
  const isUk = locale === "uk";

  return (
    <div id="situations" className="mt-16 sm:mt-20">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
            {isUk ? "ОБЕРІТЬ ВАШУ СИТУАЦІЮ" : "CHOOSE YOUR SITUATION"}
          </div>
          <h2 className="mt-3 font-display text-3xl font-light leading-[1.06] tracking-[-0.03em] text-[#151311] sm:text-5xl">
            {isUk ? "З чим ви прийшли сьогодні?" : "What brings you here today?"}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57514A] sm:text-base">
          {isUk
            ? "Оберіть сценарій, який найточніше описує ваш бізнес — перейдете на сторінку з рішенням, кейсами й точним планом."
            : "Pick the scenario that matches your business to see a tailored plan, pricing, and live examples."}
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_SEGMENTS.map((seg) => {
          const data = getLocalizedSegment(seg, locale);
          return (
            <Link
              key={seg.slug}
              href={`${basePath}/services/${seg.slug}`}
              className="group flex flex-col justify-between rounded-[24px] border border-[#D6CFC3] bg-[#FCFBF8] p-6 transition hover:-translate-y-0.5 hover:border-[#151311] hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-xs font-semibold text-[#B5321A]">
                    {seg.number}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6CFC3] text-[#151311] transition group-hover:border-[#F85B38] group-hover:bg-[#F85B38] group-hover:text-[#0F0E0D]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-medium leading-snug text-[#151311] transition group-hover:text-[#B5321A]">
                  {data.shortTitle}
                </h3>

                <p className="mt-2 font-mono-meta text-[11px] leading-relaxed text-[#6A635A]">
                  {data.audienceTag}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#D6CFC3] pt-4 font-mono-meta text-xs">
                <span className="font-semibold text-[#151311]">{data.priceBadge}</span>
                <span className="text-[#6A635A]">{data.timelineBadge}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
