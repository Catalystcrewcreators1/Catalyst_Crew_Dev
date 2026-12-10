"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel?: string;
}

/**
 * Catalyst Crew themed count-up stat card triggered once when 40% visible.
 */
export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  label,
  sublabel,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplayValue(value);
      hasAnimated.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="rounded-brutal border-2 border-white/15 bg-brand-soft/80 p-4 sm:p-5 transition-colors hover:border-brand-red/60"
    >
      <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
        {prefix}
        {displayValue.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="mt-1.5 h-[2px] w-8 bg-brand-red" />
      <div className="mt-2 font-display text-xs font-bold uppercase tracking-wider text-brand-yellow">
        {label}
      </div>
      {sublabel && (
        <div className="mt-0.5 text-[11px] font-sans text-brand-light/60">
          {sublabel}
        </div>
      )}
    </div>
  );
}
