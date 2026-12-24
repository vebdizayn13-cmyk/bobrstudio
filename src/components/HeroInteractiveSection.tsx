"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Send } from "lucide-react";
import { TranslationDict } from "@/data/translations";
import { SITE } from "@/data/site";

interface HeroInteractiveSectionProps {
  t: TranslationDict;
  basePath: string;
}

// Exact Delkind slide cadence (~3.33s per slide)
const SLIDE_DURATION_MS = 3333;

interface BlockState {
  left: string;
  top: string;
  w: string;
  h: string;
  z?: number;
  rotZ?: number;
}

interface SculpturePreset {
  plate: BlockState;
  slabs: [BlockState, BlockState, BlockState, BlockState];
  coral: BlockState;
  cursorOrigin: { left: string; top: string };
}

const SCULPTURES: SculpturePreset[] = [
  // 01: Сайти та лендинги — navbar + hero slab + 3 feature cards + coral CTA
  {
    plate: { left: "8%", top: "8%", w: "84%", h: "78%", z: -18, rotZ: 0 },
    slabs: [
      { left: "12%", top: "13%", w: "76%", h: "12%", z: 10, rotZ: 0 },
      { left: "12%", top: "29%", w: "48%", h: "28%", z: 18, rotZ: 0 },
      { left: "63%", top: "29%", w: "25%", h: "28%", z: 14, rotZ: 0 },
      { left: "12%", top: "61%", w: "76%", h: "20%", z: 12, rotZ: 0 },
    ],
    coral: { left: "16%", top: "46%", w: "20%", h: "8%", z: 34, rotZ: 0 },
    cursorOrigin: { left: "14%", top: "32%" },
  },
  // 02: Інтернет-магазини — 2x2 product grid + right cart sidebar + coral checkout pill
  {
    plate: { left: "7%", top: "9%", w: "86%", h: "78%", z: -18, rotZ: 0 },
    slabs: [
      { left: "11%", top: "15%", w: "25%", h: "30%", z: 16, rotZ: 0 },
      { left: "39%", top: "15%", w: "25%", h: "30%", z: 20, rotZ: 0 },
      { left: "11%", top: "49%", w: "25%", h: "30%", z: 14, rotZ: 0 },
      { left: "67%", top: "15%", w: "22%", h: "64%", z: 18, rotZ: 0 },
    ],
    coral: { left: "69.5%", top: "66%", w: "17%", h: "9%", z: 36, rotZ: 0 },
    cursorOrigin: { left: "44%", top: "28%" },
  },
  // 03: AI-асистенти — staggered 3D chat bubbles + coral AI reply bubble
  {
    plate: { left: "18%", top: "8%", w: "64%", h: "80%", z: -18, rotZ: -1 },
    slabs: [
      { left: "12%", top: "15%", w: "50%", h: "17%", z: 18, rotZ: 0 },
      { left: "22%", top: "58%", w: "50%", h: "17%", z: 16, rotZ: 0 },
      { left: "66%", top: "15%", w: "14%", h: "14%", z: 22, rotZ: 2 },
      { left: "14%", top: "78%", w: "70%", h: "10%", z: 12, rotZ: 0 },
    ],
    coral: { left: "36%", top: "36%", w: "52%", h: "18%", z: 34, rotZ: 0 },
    cursorOrigin: { left: "26%", top: "42%" },
  },
  // 04: CRM з AI — 3-column Kanban pipeline + floating coral active deal card
  {
    plate: { left: "6%", top: "11%", w: "88%", h: "74%", z: -18, rotZ: 0 },
    slabs: [
      { left: "10%", top: "17%", w: "24%", h: "56%", z: 12, rotZ: 0 },
      { left: "38%", top: "17%", w: "24%", h: "27%", z: 16, rotZ: 0 },
      { left: "66%", top: "17%", w: "24%", h: "34%", z: 14, rotZ: 0 },
      { left: "66%", top: "55%", w: "24%", h: "18%", z: 14, rotZ: 0 },
    ],
    coral: { left: "38%", top: "48%", w: "24%", h: "25%", z: 36, rotZ: 1 },
    cursorOrigin: { left: "24%", top: "36%" },
  },
  // 05: Автоматизації на сайті — trigger slab -> central coral AI processor -> 2 parallel outputs
  {
    plate: { left: "27%", top: "20%", w: "46%", h: "54%", z: -18, rotZ: 0 },
    slabs: [
      { left: "6%", top: "35%", w: "24%", h: "24%", z: 18, rotZ: -1 },
      { left: "70%", top: "15%", w: "24%", h: "20%", z: 16, rotZ: 1 },
      { left: "70%", top: "39%", w: "24%", h: "20%", z: 20, rotZ: 0 },
      { left: "70%", top: "63%", w: "24%", h: "20%", z: 16, rotZ: -1 },
    ],
    coral: { left: "36%", top: "31%", w: "28%", h: "32%", z: 36, rotZ: 0 },
    cursorOrigin: { left: "18%", top: "40%" },
  },
  // 06: Дашборди та аналітика — ascending 3D KPI bar slabs + coral peak
  {
    plate: { left: "9%", top: "12%", w: "82%", h: "74%", z: -18, rotZ: 0 },
    slabs: [
      { left: "14%", top: "18%", w: "34%", h: "16%", z: 14, rotZ: 0 },
      { left: "14%", top: "52%", w: "15%", h: "26%", z: 16, rotZ: 0 },
      { left: "33%", top: "40%", w: "15%", h: "38%", z: 20, rotZ: 0 },
      { left: "52%", top: "29%", w: "15%", h: "49%", z: 24, rotZ: 0 },
    ],
    coral: { left: "71%", top: "18%", w: "15%", h: "60%", z: 36, rotZ: 0 },
    cursorOrigin: { left: "46%", top: "22%" },
  },
];

function slabStyle(b: BlockState): React.CSSProperties {
  return {
    left: b.left,
    top: b.top,
    width: b.w,
    height: b.h,
    transform: `translateZ(${b.z ?? 12}px) rotateZ(${b.rotZ ?? 0}deg)`,
    transition:
      "left 720ms cubic-bezier(0.16, 1, 0.3, 1), top 720ms cubic-bezier(0.16, 1, 0.3, 1), width 720ms cubic-bezier(0.16, 1, 0.3, 1), height 720ms cubic-bezier(0.16, 1, 0.3, 1), transform 720ms cubic-bezier(0.16, 1, 0.3, 1)",
  };
}

export function HeroInteractiveSection({
  t,
  basePath,
}: HeroInteractiveSectionProps) {
  const rows = t.services.rows;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // 60fps continuous sinusoidal float + smooth damped pointer parallax (exact Delkind feel)
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;

      // Gentle continuous sinusoidal idle floating (~±4 deg pitch/yaw + vertical drift)
      const idleRotX = Math.sin(elapsed * 0.85) * 3.8 + 14;
      const idleRotY = Math.cos(elapsed * 0.65) * 5.2 - 8;
      const idleY = Math.sin(elapsed * 1.1) * 5;

      // Smooth damped pointer interpolation (lerp 0.065)
      currentTilt.current.x += (pointerTarget.current.x - currentTilt.current.x) * 0.065;
      currentTilt.current.y += (pointerTarget.current.y - currentTilt.current.y) * 0.065;

      const finalRotX = idleRotX - currentTilt.current.y * 8;
      const finalRotY = idleRotY + currentTilt.current.x * 10;

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1100px) translateY(${idleY.toFixed(2)}px) rotateX(${finalRotX.toFixed(2)}deg) rotateY(${finalRotY.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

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

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTarget.current = { x: nx, y: ny };
  }

  function handlePointerLeave() {
    pointerTarget.current = { x: 0, y: 0 };
    setPaused(false);
  }

  return (
    <section
      id="top"
      className="bg-[#0F0E0D] pt-10 pb-20 sm:pt-14 sm:pb-28"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline + Subtitle + CTAs + Synced 01/06 Slider */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-[32px] font-extralight leading-[1.06] tracking-[-0.032em] sm:text-[46px] lg:text-[54px]">
              <span className="block text-[#B8B0A5]">{t.hero.lineMuted}</span>
              <span className="mt-2 block text-[#F3EFE8]">
                {t.hero.lineBrightBefore}
                <span className="font-normal text-[#F85B38]">{t.hero.lineAccent}</span>
                {t.hero.lineBrightAfter}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A5] sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`${basePath}#contact`}
                className="btn-accent inline-flex h-[52px] items-center justify-center px-7 text-[15px]"
              >
                {t.hero.primaryCta}
              </Link>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-5 text-sm"
              >
                <Send className="h-4 w-4 text-[#F85B38]" />
                <span>Telegram</span>
              </a>
              <a
                href={SITE.viberUrl}
                className="btn-ghost-dark inline-flex h-[52px] items-center gap-2 px-5 text-sm"
              >
                <MessageCircle className="h-4 w-4 text-[#F85B38]" />
                <span>Viber</span>
              </a>
            </div>

            <p className="mt-5 font-mono-meta text-xs leading-relaxed text-[#8C857B]">
              {t.hero.trustLine}
            </p>

            {/* Synced 01 / 06 Service Slider */}
            <div
              className="mt-9 border-t border-[#3A3632]/70 pt-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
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
                        className="group relative flex h-5 w-6 items-center sm:w-7 focus:outline-none"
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

              <div key={current.code} className="animate-hero-reveal mt-4">
                <Link
                  href={`${basePath}/portfolio#${current.categoryHash}`}
                  className="group inline-block"
                >
                  <h2 className="font-display text-[26px] font-extralight leading-[1.12] tracking-[-0.025em] text-[#F3EFE8] transition group-hover:text-[#F85B38] sm:text-[36px]">
                    {current.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B0A5] sm:text-base">
                  {current.desc}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 60fps Continuous Floating + Pointer-Parallax 3D Extruded UI Assembly */}
          <div className="lg:col-span-6">
            <div
              className="relative mx-auto aspect-[4/3] w-full max-w-[640px] flex items-center justify-center overflow-visible"
              style={{
                background:
                  "radial-gradient(58% 58% at 50% 48%, rgba(243,239,232,0.065) 0%, rgba(15,14,13,0) 74%)",
              }}
              aria-hidden="true"
            >
              {/* 3D Floating Assembly driven by rAF */}
              <div
                ref={stageRef}
                className="relative h-full w-full will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Matte Charcoal Backplate */}
                <div
                  style={slabStyle(sculpture.plate)}
                  className="absolute rounded-[22px] border border-[#3A3632]/80 bg-gradient-to-b from-[#262421] to-[#191716] shadow-[0_14px_0_#11100F,0_32px_60px_rgba(0,0,0,0.72)]"
                >
                  <div className="flex items-center gap-1.5 p-3.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/45" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/30" />
                  </div>
                </div>

                {/* 4 Extruded Warm-Paper (#F6F3EE) Slabs with Raised #D7D0C4 Inner UI Skeletons */}
                {sculpture.slabs.map((b, i) => (
                  <div
                    key={`slab-${i}`}
                    style={slabStyle(b)}
                    className="absolute rounded-[16px] bg-gradient-to-b from-[#FCFBF8] via-[#F6F3EE] to-[#EAE5DC] p-3 shadow-[0_7px_0_#C8C1B6,0_22px_36px_rgba(0,0,0,0.58),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                  >
                    {/* Staggered inner raised UI skeleton bars matching Delkind */}
                    <div
                      key={`inner-${activeIndex}-${i}`}
                      className="animate-detail-pop flex h-full flex-col justify-between"
                      style={{ animationDelay: `${180 + i * 70}ms` }}
                    >
                      <div className="space-y-1.5">
                        <div className="h-2 w-2/3 rounded-full bg-[#D7D0C4]" />
                        {i !== 0 && <div className="h-1.5 w-4/5 rounded-full bg-[#E3DDD2]" />}
                      </div>
                      {i % 2 === 1 && (
                        <div className="mt-auto flex items-center gap-1.5 pt-2">
                          <span className="h-3.5 w-3.5 rounded-full bg-[#D7D0C4]" />
                          <span className="h-1.5 w-1/2 rounded-full bg-[#E3DDD2]" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Signature Vibrant Coral-Orange (#F85B38) 3D Interactive Focal Block */}
                <div
                  style={slabStyle(sculpture.coral)}
                  className="absolute z-10 flex items-center justify-center rounded-[14px] bg-gradient-to-b from-[#FF7A57] via-[#F85B38] to-[#E04724] shadow-[0_7px_0_#A32C12,0_24px_40px_rgba(248,91,56,0.36),inset_0_1px_1px_rgba(255,225,215,0.55)]"
                >
                  {/* Typing dots for AI slide / pill indicator for others */}
                  <div
                    key={`coral-inner-${activeIndex}`}
                    className="animate-detail-pop flex items-center gap-1.5"
                    style={{ animationDelay: "340ms" }}
                  >
                    {activeIndex === 2 ? (
                      <>
                        <span className="h-2 w-2 rounded-full bg-[#FCFBF8]/90 animate-bounce" />
                        <span
                          className="h-2 w-2 rounded-full bg-[#FCFBF8]/90 animate-bounce"
                          style={{ animationDelay: "120ms" }}
                        />
                        <span
                          className="h-2 w-2 rounded-full bg-[#FCFBF8]/90 animate-bounce"
                          style={{ animationDelay: "240ms" }}
                        />
                      </>
                    ) : (
                      <span className="h-1.5 w-8 rounded-full bg-[#FCFBF8]/80" />
                    )}
                  </div>
                </div>

                {/* Simulated Dark Circular Cursor Dot gliding across the active UI (Delkind detail) */}
                <div
                  key={`cursor-${activeIndex}`}
                  style={{
                    left: sculpture.cursorOrigin.left,
                    top: sculpture.cursorOrigin.top,
                    transform: "translateZ(48px)",
                  }}
                  className="pointer-events-none absolute z-20"
                >
                  <span className="animate-cursor-glide block h-4 w-4 rounded-full border-2 border-[#FCFBF8] bg-[#151311] shadow-[0_6px_14px_rgba(0,0,0,0.55)]" />
                </div>
              </div>
            </div>

            <a
              href="#facts-sheet"
              className="group mt-4 hidden items-center justify-end gap-3 font-mono-meta text-[11px] tracking-[0.14em] text-[#8C857B] transition hover:text-[#F3EFE8] lg:flex"
            >
              <span className="h-px w-8 bg-[#6B655D] transition-all group-hover:w-12 group-hover:bg-[#F85B38]" />
              <span>{t.hero.scrollHint}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
