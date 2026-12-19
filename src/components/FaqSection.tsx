"use client";

import React, { useState } from "react";
import { MessageCircle, Plus, Send, X } from "lucide-react";
import { SITE } from "@/data/site";
import { TranslationDict } from "@/data/translations";

interface FaqSectionProps {
  t: TranslationDict;
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="faq" className="border-t border-[#D6CFC3] pt-20 pb-24 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Column (Delkind 1fr : 1.6fr layout) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#B5321A] uppercase">
              {t.faq.eyebrow}
            </div>
            <h2 className="mt-4 font-display text-3xl font-light leading-[1.06] tracking-[-0.03em] text-[#151311] sm:text-5xl">
              {t.faq.title}
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#57514A]">
              {t.faq.lead}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ink inline-flex h-12 items-center gap-2 px-6 text-sm"
              >
                <Send className="h-4 w-4" />
                <span>Telegram</span>
              </a>
              <a
                href={SITE.viberUrl}
                className="btn-outline-ink inline-flex h-12 items-center gap-2 px-6 text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Viber</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Accordion Column */}
        <div className="divide-y divide-[#D6CFC3] border-y border-[#D6CFC3] lg:col-span-7">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-normal leading-snug text-[#151311] sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                      isOpen
                        ? "border-[#151311] bg-[#151311] text-[#F6F3EE]"
                        : "border-[#857E74] text-[#151311] hover:border-[#151311]"
                    }`}
                  >
                    {isOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-4 pr-10 text-[15px] leading-relaxed text-[#57514A]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
