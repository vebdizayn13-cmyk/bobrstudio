"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { TranslationDict } from "@/data/translations";

interface HeroInteractiveSectionProps {
  t: TranslationDict;
  basePath: string;
}

const SLIDE_DURATION_MS = 4500;

interface BlockState {
  left: string;
  top: string;
  w: string;
  h: string;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale?: number;
  opacity?: number;
}

interface SculpturePreset {
  plate: BlockState;
  white1: BlockState;
  white2: BlockState;
  white3: BlockState;
  white4: BlockState;
  coral: BlockState;
}

// 6 distinct 3D tactile block sculptures that morph smoothly with each service slide
const SCULPTURES: SculpturePreset[] = [
  // 01: Сайти та лендинги — modular hero cards + floating CTA coral slab
  {
    plate: { left: "63%", top: "10%", w: "32%", h: "48%", rotX: 16, rotY: -12, rotZ: 1 },
    white1: { left: "5%", top: "13%", w: "28%", h: "27%", rotX: 18, rotY: 10, rotZ: -1 },
    white2: { left: "35%", top: "15%", w: "27%", h: "28%", rotX: 16, rotY: 4, rotZ: 2 },
    white3: { left: "65%", top: "18%", w: "27%", h: "28%", rotX: 16, rotY: -10, rotZ: 1 },
    white4: { left: "37%", top: "49%", w: "28%", h: "29%", rotX: 20, rotY: 0, rotZ: 0 },
    coral: { left: "18%", top: "34%", w: "14%", h: "16%", rotX: 22, rotY: 8, rotZ: -2 },
  },
  // 02: Інтернет-магазини — 2x2 product grid + floating coral 1-click checkout block
  {
    plate: { left: "16%", top: "10%", w: "68%", h: "74%", rotX: 14, rotY: -6, rotZ: 0 },
    white1: { left: "20%", top: "15%", w: "28%", h: "28%", rotX: 16, rotY: -4, rotZ: 0 },
    white2: { left: "52%", top: "15%", w: "28%", h: "28%", rotX: 16, rotY: -8, rotZ: 0 },
    white3: { left: "20%", top: "48%", w: "28%", h: "28%", rotX: 16, rotY: -4, rotZ: 0 },
    white4: { left: "52%", top: "48%", w: "28%", h: "28%", rotX: 16, rotY: -8, rotZ: 0 },
    coral: { left: "69%", top: "64%", w: "19%", h: "17%", rotX: 20, rotY: -12, rotZ: 3 },
  },
  // 03: AI-асистенти — 3D conversational dialog stack + glowing coral AI bubble
  {
    plate: { left: "22%", top: "8%", w: "56%", h: "80%", rotX: 12, rotY: -10, rotZ: -1 },
    white1: { left: "12%", top: "16%", w: "44%", h: "18%", rotX: 15, rotY: 6, rotZ: -1 },
    coral: { left: "42%", top: "38%", w: "46%", h: "20%", rotX: 16, rotY: -10, rotZ: 1 },
    white2: { left: "16%", top: "62%", w: "42%", h: "17%", rotX: 16, rotY: 5, rotZ: -1 },
    white3: { left: "66%", top: "16%", w: "18%", h: "16%", rotX: 18, rotY: -12, rotZ: 4 },
    white4: { left: "62%", top: "63%", w: "22%", h: "15%", rotX: 18, rotY: -8, rotZ: -2 },
  },
  // 04: CRM з AI — 3-column Kanban pipeline + active coral deal card
  {
    plate: { left: "6%", top: "12%", w: "88%", h: "72%", rotX: 15, rotY: -8, rotZ: 0 },
    white1: { left: "10%", top: "18%", w: "23%", h: "42%", rotX: 16, rotY: -4, rotZ: 0 },
    white2: { left: "38%", top: "18%", w: "23%", h: "26%", rotX: 16, rotY: -6, rotZ: 0 },
    coral: { left: "38%", top: "50%", w: "23%", h: "24%", rotX: 18, rotY: -6, rotZ: 1 },
    white3: { left: "66%", top: "18%", w: "24%", h: "30%", rotX: 16, rotY: -10, rotZ: 0 },
    white4: { left: "66%", top: "53%", w: "24%", h: "21%", rotX: 16, rotY: -10, rotZ: 0 },
  },
  // 05: Автоматизації на сайті — hub & branches (input -> coral core -> outputs)
  {
    plate: { left: "31%", top: "24%", w: "38%", h: "48%", rotX: 18, rotY: 0, rotZ: 0 },
    white1: { left: "5%", top: "36%", w: "24%", h: "24%", rotX: 18, rotY: 12, rotZ: -2 },
    coral: { left: "37%", top: "33%", w: "26%", h: "30%", rotX: 20, rotY: 0, rotZ: 0 },
    white2: { left: "71%", top: "14%", w: "23%", h: "22%", rotX: 16, rotY: -12, rotZ: 2 },
    white3: { left: "71%", top: "40%", w: "23%", h: "22%", rotX: 18, rotY: -12, rotZ: 0 },
    white4: { left: "71%", top: "66%", w: "23%", h: "20%", rotX: 20, rotY: -12, rotZ: -2 },
  },
  // 06: Дашборди та аналітика — ascending 3D KPI columns + coral growth peak
  {
    plate: { left: "10%", top: "14%", w: "80%", h: "70%", rotX: 14, rotY: -10, rotZ: 0 },
    white1: { left: "15%", top: "54%", w: "14%", h: "24%", rotX: 16, rotY: -4, rotZ: 0 },
    white2: { left: "32%", top: "42%", w: "14%", h: "36%", rotX: 16, rotY: -6, rotZ: 0 },
    white3: { left: "49%", top: "30%", w: "14%", h: "48%", rotX: 16, rotY: -8, rotZ: 0 },
    coral: { left: "66%", top: "18%", w: "18%", h: "60%", rotX: 16, rotY: -10, rotZ: 0 },
    white4: { left: "15%", top: "20%", w: "28%", h: "16%", rotX: 16, rotY: -4, rotZ: 0 },
  },
];

function blockStyle(b: BlockState): React.CSSProperties {
  return {
    left: b.left,
    top: b.top,
    width: b.w,
    height: b.h,
    transform: `perspective(900px) rotateX(${b.rotX}deg) rotateY(${b.rotY}deg) rotateZ(${b.rotZ}deg) scale(${b.scale ?? 1})`,
    opacity: b.opacity ?? 1,
    transition:
      "left 780ms cubic-bezier(0.22, 1, 0.36, 1), top 780ms cubic-bezier(0.22, 1, 0.36, 1), width 780ms cubic-bezier(0.22, 1, 0.36, 1), height 780ms cubic-bezier(0.22, 1, 0.36, 1), transform 780ms cubic-bezier(0.22, 1, 0.36, 1)",
  };
}

export function HeroInteractiveSection({
  t,
  basePath,
}: HeroInteractiveSectionProps) {
  const rows = t.services.rows;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || rows.length <= 1) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % rows.length);
    }, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, paused, rows.length]);

  const current = rows[activeIndex] ?? rows[0];
  const sculpture = SCULPTURES[activeIndex % SCULPTURES.length];
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <section
      id="top"
      className="bg-[#0F0E0D] pt-12 pb-24 sm:pt-16 sm:pb-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Ultra-Thin Editorial Headline */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[32px] font-extralight leading-[1.06] tracking-[-0.032em] sm:text-[48px] lg:text-[56px]">
              <span className="block text-[#B8B0A5]">{t.hero.lineMuted}</span>
              <span className="mt-2 block text-[#F3EFE8]">
                {t.hero.lineBrightBefore}
                <span className="font-normal text-[#F85B38]">{t.hero.lineAccent}</span>
                {t.hero.lineBrightAfter}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Stacked / Responsive Pill CTAs */}
            <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
              <Link
                href={`${basePath}#contact`}
                className="btn-accent inline-flex h-[52px] items-center justify-center px-8 text-[15px]"
              >
                {t.hero.primaryCta}
              </Link>
              <Link
                href={`${basePath}/portfolio`}
                className="btn-ghost-dark inline-flex h-[52px] items-center justify-center px-7 text-[15px]"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>

            {/* Micro Trust Line */}
            <p className="mt-7 font-mono-meta text-xs leading-relaxed text-[#8C857B]">
              {t.hero.trustLine}
            </p>
          </div>

          {/* Right: Delkind-style 3D Tactile Morphing Blocks Animation (synced with slider!) */}
          <div className="lg:col-span-5">
            <div
              className="relative mx-auto aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-[24px]"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 45%, rgba(243,239,232,0.055) 0%, rgba(15,14,13,0) 75%)",
              }}
              aria-hidden="true"
            >
              {/* Subtle concentric ambient rings matching reference screenshot */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[78%] w-[78%] rounded-full border border-[#F3EFE8]/[0.03]" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[52%] w-[52%] rounded-full border border-[#F3EFE8]/[0.04]" />
              </div>

              {/* Matte Charcoal Backplate with tiny status pill */}
              <div
                style={blockStyle(sculpture.plate)}
                className="absolute rounded-[18px] border border-[#3A3632]/70 bg-gradient-to-b from-[#2A2825] to-[#1D1B19] shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
              >
                <span className="absolute top-3 left-3.5 h-1.5 w-3 rounded-full bg-[#B8B0A5]/60" />
              </div>

              {/* 4 Tactile 3D Ceramic-White Floating Slabs */}
              {[sculpture.white1, sculpture.white2, sculpture.white3, sculpture.white4].map(
                (b, i) => (
                  <div
                    key={`white-${i}`}
                    style={blockStyle(b)}
                    className="absolute rounded-[16px] bg-gradient-to-b from-[#FAF8F5] via-[#F2EFEA] to-[#E6E1D9] shadow-[0_8px_0_#C4BEB5,0_22px_36px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                  />
                )
              )}

              {/* Signature Vibrant Coral-Orange 3D Accent Block */}
              <div
                style={blockStyle(sculpture.coral)}
                className="absolute z-10 rounded-[15px] bg-gradient-to-b from-[#FF7552] via-[#F85B38] to-[#E44927] shadow-[0_8px_0_#A62E14,0_22px_38px_rgba(248,91,56,0.32),inset_0_1px_1px_rgba(255,220,210,0.55)]"
              />
            </div>
          </div>
        </div>

        {/* Synchronized Delkind-style Editorial Service Slider */}
        <div className="mt-12 border-t border-[#3A3632]/70 pt-8 sm:mt-14 sm:pt-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="font-mono-meta text-xs tracking-[0.08em]">
                <span className="font-semibold text-[#F3EFE8]">{pad(activeIndex)}</span>
                <span className="mx-1.5 text-[#57514A]">/</span>
                <span className="text-[#8C857B]">{pad(rows.length - 1)}</span>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Services">
                {rows.map((row, idx) => {
                  const isActive = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <button
                      key={row.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={row.title}
                      onClick={() => setActiveIndex(idx)}
                      className="group relative flex h-5 w-6 items-center sm:w-8 focus:outline-none"
                    >
                      <span className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#3A3632] transition group-hover:bg-[#6B655D]">
                        {isPast && <span className="absolute inset-0 bg-[#8C857B]" />}
                        {isActive && (
                          <span
                            key={`fill-${activeIndex}`}
                            className="animate-hero-progress absolute inset-0 bg-[#F3EFE8]"
                            style={{
                              animationPlayState: paused ? "paused" : "running",
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden items-center gap-3 font-mono-meta text-[11px] tracking-[0.14em] text-[#8C857B] sm:flex">
              <span className="h-px w-8 bg-[#6B655D]" />
              <span>{t.hero.scrollHint}</span>
            </div>
          </div>

          <div
            key={current.code}
            className="animate-hero-reveal mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div className="max-w-3xl">
              <Link
                href={`${basePath}/portfolio#${current.categoryHash}`}
                className="group inline-flex items-baseline gap-3"
              >
                <h2 className="font-display text-[28px] font-extralight leading-[1.1] tracking-[-0.025em] text-[#F3EFE8] transition group-hover:text-[#F85B38] sm:text-[40px] lg:text-[46px]">
                  {current.title}
                </h2>
              </Link>
              <p className="mt-2.5 text-base leading-relaxed text-[#B8B0A5] sm:text-[18px]">
                {current.desc}
              </p>
            </div>

            <Link
              href={`${basePath}#services`}
              className="inline-flex shrink-0 items-center gap-2 font-mono-meta text-xs text-[#8C857B] transition hover:text-[#F85B38]"
            >
              <span className="text-[#F3EFE8]">{current.price}</span>
              <span>·</span>
              <span>{current.timeline}</span>
              <span className="text-[#F85B38]">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
