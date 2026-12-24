"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";

interface LiveSitePreviewProps {
  url: string;
  title: string;
  interactive?: boolean;
  screenshot?: string;
  className?: string;
}

const VIEWPORT_W = 1280;
const VIEWPORT_H = 860;

export function LiveSitePreview({
  url,
  title,
  interactive = false,
  screenshot,
  className = "",
}: LiveSitePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.32);
  const [showIframe, setShowIframe] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Auto-activate live iframe as soon as the card nears the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || showIframe) return;
    if (typeof IntersectionObserver === "undefined") {
      setShowIframe(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowIframe(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [showIframe]);

  useEffect(() => {
    if (!showIframe) return;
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
  }, [showIframe]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#171615] select-none ${className}`}
    >
      {/* Lightweight preview surface (zero iframe overhead until explicitly requested) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-5 transition-opacity duration-500 ${
          showIframe && loaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {screenshot && (
          <img
            src={screenshot}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-80"
          />
        )}

        <div className="relative z-10 flex items-center justify-between border-b border-[#3A3632] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
            <span className="h-2 w-2 rounded-full bg-[#3A3632]" />
          </div>
          <span className="font-mono-meta text-[10px] text-[#8C857B] truncate max-w-[200px]">
            {url.replace("https://", "")}
          </span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-start gap-3">
          <div>
            <div className="font-mono-meta text-[10px] text-[#F85B38] uppercase">
              BOBR STUDIO · LIVE
            </div>
            <div className="mt-1 font-display text-xl font-light text-[#F3EFE8]">
              {title}
            </div>
          </div>

          {interactive && !showIframe && (
            <button
              type="button"
              onClick={() => setShowIframe(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#F85B38] bg-[#F85B38]/15 px-4 py-2 font-mono-meta text-xs text-[#F3EFE8] transition hover:bg-[#F85B38] hover:text-[#0F0E0D] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>LIVE PREVIEW</span>
            </button>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] text-[#8C857B]">
          <span>{showIframe ? "LOADING..." : "VERCEL PRODUCTION"}</span>
          <ExternalLink className="h-3 w-3 text-[#F85B38]" />
        </div>
      </div>

      {/* Live iframe mounted only when explicitly activated */}
      {showIframe && (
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
      )}
    </div>
  );
}
