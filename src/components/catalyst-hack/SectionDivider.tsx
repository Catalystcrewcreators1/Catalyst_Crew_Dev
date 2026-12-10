"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShowcaseImage } from "./ShowcaseImage";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";

/**
 * Decorative skyline divider between major sections using `bg-divider-skyline`
 * with a subtle horizontal 40px scroll drift on desktop.
 */
export function SectionDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isMobile } = useThemeMediaPreferences();

  useEffect(() => {
    if (reducedMotion || isMobile || !containerRef.current || !trackRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { x: -20 },
        {
          x: 20,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden bg-brand-ink border-y border-white/10 py-2 select-none"
    >
      <div ref={trackRef} className="w-[106%] -ml-[3%] will-change-transform">
        <ShowcaseImage
          src="bg-divider-skyline"
          alt=""
          decorative
          ratio="21/9"
          variant="bleed"
          bottomFade={false}
          className="max-h-24 sm:max-h-32"
        />
      </div>
    </div>
  );
}

