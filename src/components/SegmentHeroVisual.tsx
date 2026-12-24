"use client";

import React, { useEffect, useRef } from "react";
import { ServiceSegmentSlug } from "@/data/segments";

interface SegmentHeroVisualProps {
  slug: ServiceSegmentSlug;
}

interface BlockState {
  left: string;
  top: string;
  w: string;
  h: string;
  z: number;
  rotZ?: number;
}

interface VisualPreset {
  plate: BlockState;
  slabs: [BlockState, BlockState, BlockState, BlockState];
  coral: BlockState;
  cursorOrigin: { left: string; top: string };
}

const PRESETS: Record<ServiceSegmentSlug, VisualPreset> = {
  business: {
    plate: { left: "8%", top: "8%", w: "84%", h: "78%", z: -18 },
    slabs: [
      { left: "12%", top: "14%", w: "76%", h: "13%", z: 12 },
      { left: "12%", top: "31%", w: "46%", h: "27%", z: 20 },
      { left: "61%", top: "31%", w: "27%", h: "27%", z: 14 },
      { left: "12%", top: "62%", w: "76%", h: "19%", z: 12 },
    ],
    coral: { left: "16%", top: "46%", w: "22%", h: "9%", z: 36 },
    cursorOrigin: { left: "14%", top: "30%" },
  },
  redesign: {
    plate: { left: "6%", top: "11%", w: "88%", h: "74%", z: -18 },
    slabs: [
      { left: "10%", top: "18%", w: "36%", h: "58%", z: 10 },
      { left: "51%", top: "18%", w: "39%", h: "24%", z: 22 },
      { left: "51%", top: "46%", w: "18%", h: "30%", z: 16 },
      { left: "72%", top: "46%", w: "18%", h: "30%", z: 18 },
    ],
    coral: { left: "44%", top: "38%", w: "12%", h: "16%", z: 38, rotZ: 0 },
    cursorOrigin: { left: "38%", top: "34%" },
  },
  landing: {
    plate: { left: "12%", top: "9%", w: "76%", h: "78%", z: -18 },
    slabs: [
      { left: "16%", top: "15%", w: "68%", h: "26%", z: 20 },
      { left: "16%", top: "45%", w: "32%", h: "22%", z: 14 },
      { left: "52%", top: "45%", w: "32%", h: "22%", z: 16 },
      { left: "16%", top: "71%", w: "68%", h: "11%", z: 12 },
    ],
    coral: { left: "21%", top: "30%", w: "24%", h: "9%", z: 36 },
    cursorOrigin: { left: "18%", top: "24%" },
  },
  ecommerce: {
    plate: { left: "7%", top: "9%", w: "86%", h: "78%", z: -18 },
    slabs: [
      { left: "11%", top: "15%", w: "25%", h: "30%", z: 16 },
      { left: "39%", top: "15%", w: "25%", h: "30%", z: 22 },
      { left: "11%", top: "49%", w: "25%", h: "30%", z: 14 },
      { left: "67%", top: "15%", w: "22%", h: "64%", z: 18 },
    ],
    coral: { left: "69.5%", top: "66%", w: "17%", h: "9%", z: 36 },
    cursorOrigin: { left: "44%", top: "28%" },
  },
};

function slabStyle(b: BlockState): React.CSSProperties {
  return {
    left: b.left,
    top: b.top,
    width: b.w,
    height: b.h,
    transform: `translateZ(${b.z}px) rotateZ(${b.rotZ ?? 0}deg)`,
  };
}

export function SegmentHeroVisual({ slug }: SegmentHeroVisualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });
  const preset = PRESETS[slug];

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current = { x: nx, y: ny };
    };

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const idleRotX = Math.sin(elapsed * 0.85) * 3.8 + 14;
      const idleRotY = Math.cos(elapsed * 0.65) * 5.2 - 8;
      const idleY = Math.sin(elapsed * 1.1) * 5;

      currentTilt.current.x += (pointerTarget.current.x - currentTilt.current.x) * 0.065;
      currentTilt.current.y += (pointerTarget.current.y - currentTilt.current.y) * 0.065;

      const finalRotX = idleRotX - currentTilt.current.y * 7;
      const finalRotY = idleRotY + currentTilt.current.x * 9;

      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1100px) translateY(${idleY.toFixed(2)}px) rotateX(${finalRotX.toFixed(2)}deg) rotateY(${finalRotY.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="relative mx-auto flex aspect-[4/3] w-full max-w-[580px] items-center justify-center overflow-visible"
      style={{
        background:
          "radial-gradient(58% 58% at 50% 48%, rgba(243,239,232,0.065) 0%, rgba(15,14,13,0) 74%)",
      }}
      aria-hidden="true"
    >
      <div
        ref={stageRef}
        className="relative h-full w-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Charcoal Matte Backplate */}
        <div
          style={slabStyle(preset.plate)}
          className="absolute rounded-[22px] border border-[#3A3632]/80 bg-gradient-to-b from-[#262421] to-[#191716] shadow-[0_14px_0_#11100F,0_32px_60px_rgba(0,0,0,0.72)]"
        >
          <div className="flex items-center gap-1.5 p-3.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#6B655D]/30" />
          </div>
        </div>

        {/* 4 Warm-Paper 3D Slabs */}
        {preset.slabs.map((b, i) => (
          <div
            key={`slab-${i}`}
            style={slabStyle(b)}
            className="absolute rounded-[16px] bg-gradient-to-b from-[#FCFBF8] via-[#F6F3EE] to-[#EAE5DC] p-3 shadow-[0_7px_0_#C8C1B6,0_22px_36px_rgba(0,0,0,0.58),inset_0_1px_1px_rgba(255,255,255,0.95)]"
          >
            <div
              className="animate-detail-pop flex h-full flex-col justify-between"
              style={{ animationDelay: `${160 + i * 80}ms` }}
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

        {/* Coral-Orange 3D Focal Block */}
        <div
          style={slabStyle(preset.coral)}
          className="absolute z-10 flex items-center justify-center rounded-[14px] bg-gradient-to-b from-[#FF7A57] via-[#F85B38] to-[#E04724] shadow-[0_7px_0_#A32C12,0_24px_40px_rgba(248,91,56,0.36),inset_0_1px_1px_rgba(255,225,215,0.55)]"
        >
          <span className="h-1.5 w-7 rounded-full bg-[#FCFBF8]/85" />
        </div>

        {/* Gliding Cursor Dot */}
        <div
          style={{
            left: preset.cursorOrigin.left,
            top: preset.cursorOrigin.top,
            transform: "translateZ(48px)",
          }}
          className="pointer-events-none absolute z-20"
        >
          <span className="animate-cursor-glide block h-4 w-4 rounded-full border-2 border-[#FCFBF8] bg-[#151311] shadow-[0_6px_14px_rgba(0,0,0,0.55)]" />
        </div>
      </div>
    </div>
  );
}
