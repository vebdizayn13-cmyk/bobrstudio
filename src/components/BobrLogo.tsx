import React from "react";

interface BobrLogoProps {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  subtitle?: string;
  className?: string;
}

export function BobrLogo({
  tone = "dark",
  size = "md",
  subtitle,
  className = "",
}: BobrLogoProps) {
  const stroke = tone === "dark" ? "#F3EFE8" : "#151311";
  const accent = "#F85B38";
  const isLarge = size === "lg";

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width={isLarge ? "66" : "56"}
        height={isLarge ? "52" : "44"}
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <path
          d="M34 55C22 57 9 56 6 47C4 39 14 34 24 38C29 40 33 45 35 50"
          stroke={stroke}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M33 50C31 37 36 24 46 19C44 13 49 9 53 13C59 15 66 20 69 25C71 28 69 32 65 34C62 35 60 37 61 42C62 47 62 52 57 54"
          stroke={stroke}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M44 42C50 40 56 44 57 51"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="58" cy="21" r="2.4" fill={stroke} />
        <circle cx="69" cy="24.5" r="3" fill={accent} />
        <path
          d="M64.5 34.5L64.5 38.5L67.5 38.5L67.5 33.5"
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M47 56H81" stroke={accent} strokeWidth="4.2" strokeLinecap="round" />
        <path
          d="M65 55L71 36H84L78 55H65Z"
          fill={accent}
          fillOpacity="0.25"
          stroke={accent}
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-2">
          <span
            className={`font-display font-semibold tracking-[0.06em] uppercase ${
              isLarge ? "text-[28px]" : "text-[24px]"
            } ${tone === "dark" ? "text-[#F3EFE8]" : "text-[#151311]"}`}
          >
            BOBR
          </span>
          <span
            className={`font-display font-light tracking-[0.14em] uppercase ${
              isLarge ? "text-[22px]" : "text-[18px]"
            } ${tone === "dark" ? "text-[#F85B38]" : "text-[#B5321A]"}`}
          >
            STUDIO
          </span>
        </div>
        {subtitle && (
          <span
            className={`mt-1 text-[11px] font-normal tracking-[0.02em] ${
              tone === "dark" ? "text-[#B8B0A5]" : "text-[#57514A]"
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
