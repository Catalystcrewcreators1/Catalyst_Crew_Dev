"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  target: number;
  prefix?: string;
  suffix?: string;
  indianFormat?: boolean;
  durationMs?: number;
}

/**
 * Lightweight scroll-triggered numeric count-up using IntersectionObserver + RAF.
 */
export function CountUpStat({
  target,
  prefix = "",
  suffix = "",
  indianFormat = false,
  durationMs = 1000,
}: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        setDisplayValue(0);
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  const formatted = indianFormat
    ? displayValue.toLocaleString("en-IN")
    : displayValue.toLocaleString("en-US");

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
