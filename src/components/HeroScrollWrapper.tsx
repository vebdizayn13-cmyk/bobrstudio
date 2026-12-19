"use client";

import React, { useEffect, useRef } from "react";

interface HeroScrollWrapperProps {
  children: React.ReactNode;
}

export function HeroScrollWrapper({ children }: HeroScrollWrapperProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const heroHeight = outer.offsetHeight || window.innerHeight;
      const scrollY = Math.max(0, window.scrollY);
      const progress = Math.min(1, scrollY / (heroHeight * 0.85));

      const scale = 1 - progress * 0.048;
      const opacity = 1 - progress * 0.62;
      const translateY = -progress * 26;

      inner.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      inner.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={outerRef} className="relative z-0 bg-[#0F0E0D]">
      <div className="lg:sticky lg:top-[76px]">
        <div
          ref={innerRef}
          className="origin-top will-change-transform"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
