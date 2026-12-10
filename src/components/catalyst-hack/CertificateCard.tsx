"use client";

import React, { useState } from "react";
import { Award } from "lucide-react";

/**
 * Pure HTML & CSS interactive e-certificate card styled in the Catalyst Crew theme
 * (`brand-ink`, `brand-red`, `brand-yellow`) with shine sweep and 8-degree cursor tilt.
 */
export function CertificateCard() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 16;
    const rotateX = (0.5 - py) * 16;
    setTilt({ rotateX, rotateY });
    setShine({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setShine((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      className="relative [perspective:1000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative aspect-[4/3] w-full rounded-brutal border-3 border-brand-ink bg-brand-ink text-white p-6 sm:p-8 shadow-brutal overflow-hidden transition-transform duration-200 ease-out flex flex-col justify-between"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: shine.active ? 0.18 : 0,
            background: `radial-gradient(circle 220px at ${shine.x}% ${shine.y}%, rgba(255,209,102,0.7), transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/15 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-brutal border-2 border-brand-red bg-brand-red/15 text-brand-red">
              <Award className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-light/60">
                OFFICIAL CREDENTIAL
              </div>
              <div className="font-display text-sm font-extrabold text-white">
                CATALYST HACK 2026
              </div>
            </div>
          </div>
          <span className="rounded-brutal border border-brand-yellow/40 bg-brand-yellow/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-yellow">
            VERIFIED E-CERT
          </span>
        </div>

        <div className="relative z-10 space-y-4 my-auto py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-red font-bold">
            THIS CERTIFICATE IS PROUDLY PRESENTED TO
          </p>
          <div className="h-7 w-4/5 border-b border-dashed border-white/30 flex items-end pb-1">
            <span className="font-mono text-xs text-white/40 italic">
              Participant name
            </span>
          </div>
          <div className="h-6 w-3/4 border-b border-dashed border-white/25 flex items-end pb-1">
            <span className="font-mono text-[11px] text-white/40 italic">
              Achievement
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/15 pt-3 text-[10px] font-mono text-brand-light/60">
          <span>Catalyst Crew × Posterwa × AWS SBG PSIT</span>
          <span className="text-brand-yellow font-bold">IDEATE • BUILD • IMPACT</span>
        </div>
      </div>
    </div>
  );
}
