"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";

interface DeviceFrameProps {
  /** Frame title displayed in the pixel browser/laptop bar. */
  title?: string;
  /** Optional 3D scroll tilt (`rotateX(16deg) -> 0`, `scale(0.94) -> 1`). */
  tiltOnScroll?: boolean;
  /** Content inside the device viewport (typically a `<ShowcaseImage>`). */
  children: React.ReactNode;
  className?: string;
}

/**
 * Minimal dark laptop/browser bezel with three pixel window dots,
 * subtle red rim glow and optional ScrollTrigger 3D entrance tilt.
 */
export function DeviceFrame({
  title = "catalyst_session.exe",
  tiltOnScroll = false,
  children,
  className = "",
}: DeviceFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isMobile } = useThemeMediaPreferences();

  useEffect(() => {
    if (!tiltOnScroll || reducedMotion || isMobile || !frameRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const el = frameRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { rotateX: 16, scale: 0.94, transformPerspective: 1100 },
        {
          rotateX: 0,
          scale: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 40%",
            scrub: 0.6,
          },
        }
      );
    }, frameRef);

    return () => ctx.revert();
  }, [tiltOnScroll, reducedMotion, isMobile]);

  return (
    <div className={`relative [perspective:1200px] ${className}`}>
      <div
        ref={frameRef}
        className="relative rounded-brutal border border-white/15 bg-[#0D0D0D] shadow-[0_24px_60px_rgba(0,0,0,0.65),0_0_28px_rgba(216,58,53,0.14)] overflow-hidden will-change-transform"
      >
        {/* Minimal pixel top bar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 bg-[#151414]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-none bg-[var(--accent)] inline-block" />
            <span className="h-2.5 w-2.5 rounded-none bg-amber-400 inline-block" />
            <span className="h-2.5 w-2.5 rounded-none bg-emerald-400 inline-block" />
          </div>
          <span className="font-mono text-[10px] tracking-widest uppercase text-brand-light/60 truncate px-2">
            {title}
          </span>
          <span className="font-mono text-[9px] text-[var(--accent)] uppercase tracking-wider">
            LIVE_HUD
          </span>
        </div>

        {/* Viewport body */}
        <div className="relative bg-brand-ink">{children}</div>
      </div>

      {/* Soft red floor reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto -mt-2 h-6 w-4/5 rounded-full blur-2xl opacity-35"
        style={{ background: "var(--accent, #D83A35)" }}
      />
    </div>
  );
}

