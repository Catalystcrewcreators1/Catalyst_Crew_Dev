"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";

interface PinnedChapterProps {
  chapterNumber: string;
  title: string;
  date: string;
  description: string;
  metaChips?: string[];
  children: React.ReactNode;
}

/**
 * Chapter block for The Journey section.
 * Uses desktop ScrollTrigger entrance/pin cues when `>= 768px` and degrades
 * cleanly to a stacked vertical card on mobile or `prefers-reduced-motion`.
 */
export function PinnedChapter({
  chapterNumber,
  title,
  date,
  description,
  metaChips = [],
  children,
}: PinnedChapterProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isMobile } = useThemeMediaPreferences();

  useEffect(() => {
    if (reducedMotion || isMobile || !sectionRef.current || !stageRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.45, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 30%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  return (
    <article
      ref={sectionRef}
      data-chapter={chapterNumber}
      className="relative rounded-brutal border border-white/15 bg-brand-soft/75 p-5 sm:p-8 lg:p-10 shadow-2xl overflow-hidden"
    >
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6 mb-7">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl sm:text-3xl font-black text-[var(--accent)] tracking-tight">
              {chapterNumber}
            </span>
            <span className="rounded-brutal border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {date}
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-brand-light/80 leading-relaxed font-sans">
            {description}
          </p>
        </div>

        {metaChips.length > 0 && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {metaChips.map((chip) => (
              <span
                key={chip}
                className="rounded-brutal border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-light/85"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Stage */}
      <div ref={stageRef} className="relative">
        {children}
      </div>
    </article>
  );
}

