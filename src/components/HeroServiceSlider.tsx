"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ServiceRow } from "@/data/translations";

interface HeroServiceSliderProps {
  rows: ServiceRow[];
  basePath: string;
  scrollHint: string;
}

const SLIDE_DURATION_MS = 4500;

export function HeroServiceSlider({
  rows,
  basePath,
  scrollHint,
}: HeroServiceSliderProps) {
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
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <div
      className="mt-14 border-t border-[#3A3632]/70 pt-8 sm:mt-16 sm:pt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top row: 01 / 06 + animated progress segments + scroll hint */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="font-mono-meta text-xs tracking-[0.08em]">
            <span className="font-semibold text-[#F3EFE8]">{pad(activeIndex)}</span>
            <span className="mx-1.5 text-[#57514A]">/</span>
            <span className="text-[#8C857B]">{pad(rows.length - 1)}</span>
          </div>

          {/* Clickable progress dashes */}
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
                    {isPast && (
                      <span className="absolute inset-0 bg-[#8C857B]" />
                    )}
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
          <span>{scrollHint}</span>
        </div>
      </div>

      {/* Animated Slide Content */}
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
  );
}
