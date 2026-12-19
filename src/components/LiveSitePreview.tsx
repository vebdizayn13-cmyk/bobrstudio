"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

interface LiveSitePreviewProps {
  url: string;
  title: string;
  interactive?: boolean;
  className?: string;
}

const VIEWPORT_W = 1280;
const VIEWPORT_H = 860;

export function LiveSitePreview({
  url,
  title,
  interactive = false,
  className = "",
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / VIEWPORT_W);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#171615] select-none ${className}`}
    >
      {/* Clean dark fallback surface visible while the live Vercel site loads */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-500 ${
          loaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#3A3632] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
          </div>
          <span className="font-mono-meta text-[10px] text-[#8C857B] truncate max-w-[200px]">
            {url.replace("https://", "")}
          </span>
        </div>
        <div className="my-auto">
          <div className="font-mono-meta text-[10px] text-[#F85B38] uppercase">
            BOBR STUDIO · LIVE
          </div>
          <div className="mt-1 font-display text-xl font-light text-[#F3EFE8]">
            {title}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono-meta text-[10px] text-[#8C857B]">
          <span>VERCEL PRODUCTION</span>
          <ExternalLink className="h-3 w-3 text-[#F85B38]" />
        </div>
      </div>

      {/* Real live scaled iframe preview of the Vercel site */}
      <iframe
        src={url}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        style={{
          width: `${VIEWPORT_W}px`,
          height: `${VIEWPORT_H}px`,
          transform: `scale(${scale})`,
        }}
        className={`absolute top-0 left-0 origin-top-left border-0 bg-white transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
      />
    </div>
  );
}
