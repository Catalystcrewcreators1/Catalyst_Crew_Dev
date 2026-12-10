"use client";

import React, { useEffect, useRef, useState } from "react";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";

interface FloatingCardProps {
  /** Scroll parallax multiplier (`0` disables scroll drift). */
  parallaxSpeed?: number;
  /** Optional small pixel label shown at top corner. */
  label?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Framed card with a subtle idle float (±6px, 6s ease-in-out) that pauses
 * automatically when off-screen, hidden tab, or `prefers-reduced-motion`.
 */
export function FloatingCard({
  parallaxSpeed = 0.15,
  label,
  children,
  className = "",
}: FloatingCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [scrollOffset, setScrollOffset] = useState(0);
  const { reducedMotion, isMobile } = useThemeMediaPreferences();

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || isMobile || parallaxSpeed === 0 || !inView) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = outerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        setScrollOffset(Math.max(-36, Math.min(36, -centerOffset * parallaxSpeed * 0.12)));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, isMobile, parallaxSpeed, inView]);

  const shouldAnimate = inView && tabVisible && !reducedMotion && !isMobile;

  return (
    <div
      ref={outerRef}
      className={`relative will-change-transform ${className}`}
      style={{
        transform: reducedMotion || isMobile ? undefined : `translate3d(0, ${scrollOffset}px, 0)`,
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div
        className={`relative rounded-brutal border border-white/15 bg-brand-soft/90 p-1.5 shadow-2xl ${
          shouldAnimate ? "ch-float-idle" : "ch-float-idle ch-float-paused"
        }`}
      >
        {/* Pixel corner brackets */}
        <span aria-hidden="true" className="absolute -top-0.5 -left-0.5 h-2.5 w-2.5 border-t-2 border-l-2 border-[var(--accent)] z-20" />
        <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--accent)] z-20" />

        {label && (
          <div className="absolute top-3 left-3 z-20 rounded-brutal border border-white/20 bg-black/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            {label}
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

