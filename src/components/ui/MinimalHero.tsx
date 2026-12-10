"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code2, Zap, Flame, Fingerprint } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CountUpStat } from "@/components/ui/CountUpStat";

/**
 * Clean light-studio editorial hero matching Catalyst Crew's colors (#F4EFE6, #FFFFFF, #111111, #D83A35, #FFD166)
 * with fanned quest pass cards, interactive tactile toggle pill, 3D-layered graphic icon tiles, and subtle entrance motion.
 */
export function MinimalHero() {
  const [sprintMode, setSprintMode] = useState(false);

  const stats = sprintMode
    ? [
        { key: "s1", target: 300, suffix: "+", label: "Target Teams (आrambh)", tone: "text-brand-ink" },
        {
          key: "s2",
          target: 20000,
          prefix: "₹",
          indianFormat: true,
          label: "Kanpur Prize Pool",
          tone: "text-brand-red",
        },
        { key: "s3", target: 24, suffix: " hrs", label: "Single Offline Stage", tone: "text-brand-ink" },
        { key: "s4", target: 50, suffix: "+", label: "Targeted Colleges", tone: "text-brand-red" },
      ]
    : [
        { key: "c1", target: 2500, suffix: "+", label: "Active Builders", tone: "text-brand-ink" },
        {
          key: "c2",
          target: 325000,
          prefix: "₹",
          suffix: "+",
          indianFormat: true,
          label: "Bounties Awarded",
          tone: "text-brand-red",
        },
        { key: "c3", target: 199, label: "Hackathon Teams", tone: "text-brand-ink" },
        { key: "c4", target: 165, suffix: "+", label: "Colleges Reached", tone: "text-brand-red" },
      ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-white via-brand-cream/65 to-brand-cream border-b border-brand-ink/10">
      {/* Subtle studio dot-matrix texture fading softly at edges */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(17, 17, 17, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 45%, #000 50%, transparent 100%)",
        }}
      />

      <Container className="relative z-10 pt-14 pb-16 sm:pt-20 sm:pb-24">
        {/* Live Quest Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex justify-center mb-8"
        >
          <Link
            href="/events/aarambh-2027"
            className="inline-flex items-center gap-2.5 rounded-full border border-brand-ink/12 bg-brand-white/90 px-4 py-1.5 text-xs font-display font-bold tracking-wide text-brand-ink shadow-[0_4px_16px_rgba(17,17,17,0.06)] hover:border-brand-red/40 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{sprintMode ? "KANPUR MODE ON:" : "NEXT UP:"}</span>
            <span className="text-brand-red">
              {sprintMode ? "10–12 FEB 2027 • 3 LIVE PROBLEMS" : "आrambh ’27 • KANPUR"}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-brand-neutral" />
          </Link>
        </motion.div>

        {/* Centerpiece Typography + Floating Tactile Figures */}
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-display font-extrabold tracking-[-0.035em] text-brand-ink leading-[0.94] select-none">
            {/* Row 1: Fanned Quest Cards Stack + "Builders" */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-6"
            >
              {/* Tactile Fanned Card Stack Figure */}
              <span
                aria-hidden="true"
                className="relative inline-flex items-center justify-center h-16 sm:h-24 w-48 sm:w-72 shrink-0 mr-1"
              >
                {/* Dark card tray behind */}
                <span className="absolute inset-x-4 bottom-1 h-12 sm:h-16 rounded-2xl bg-brand-ink shadow-[0_14px_28px_rgba(17,17,17,0.22)] border border-white/10" />

                {/* Card 1: Yellow Catalyst Pass */}
                <motion.span
                  animate={{
                    rotate: sprintMode ? -16 : -12,
                    y: sprintMode ? -4 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="absolute left-1 sm:left-2 bottom-3 h-14 sm:h-20 w-18 sm:w-24 rounded-xl bg-brand-yellow border border-brand-ink/15 p-2 text-left shadow-md"
                >
                  <span className="block text-[7px] sm:text-[9px] font-mono font-bold text-brand-ink/70 uppercase">
                    01 // PASS
                  </span>
                  <span className="block text-[10px] sm:text-xs font-display font-extrabold text-brand-ink mt-1">
                    Build
                  </span>
                </motion.span>

                {/* Card 2: Cream White Card */}
                <motion.span
                  animate={{
                    rotate: sprintMode ? -8 : -6,
                    y: sprintMode ? -8 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="absolute left-12 sm:left-16 bottom-4 h-14 sm:h-20 w-18 sm:w-24 rounded-xl bg-brand-white border border-brand-ink/12 p-2 text-left shadow-md"
                >
                  <span className="block text-[7px] sm:text-[9px] font-mono font-bold text-brand-red uppercase">
                    KANPUR
                  </span>
                  <span className="block text-[10px] sm:text-xs font-display font-extrabold text-brand-ink mt-1">
                    आrambh
                  </span>
                </motion.span>

                {/* Card 3: Red Accent Card */}
                <motion.span
                  animate={{
                    rotate: sprintMode ? 6 : 3,
                    y: sprintMode ? -6 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="absolute right-10 sm:right-14 bottom-4 h-14 sm:h-20 w-18 sm:w-24 rounded-xl bg-brand-red border border-black/10 p-2 text-left shadow-lg"
                >
                  <span className="block text-[7px] sm:text-[9px] font-mono font-bold text-white/80 uppercase">
                    24 HRS
                  </span>
                  <span className="block text-[10px] sm:text-xs font-display font-extrabold text-white mt-1">
                    Ship
                  </span>
                </motion.span>

                {/* Card 4: Ink Hero Card */}
                <motion.span
                  animate={{
                    rotate: sprintMode ? 16 : 12,
                    y: sprintMode ? -3 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="absolute right-1 sm:right-2 bottom-2.5 h-14 sm:h-20 w-18 sm:w-24 rounded-xl bg-gradient-to-br from-[#232323] to-[#111111] border border-white/15 p-2 text-left shadow-xl"
                >
                  <span className="block text-[7px] sm:text-[9px] font-mono font-bold text-brand-yellow uppercase">
                    CREW
                  </span>
                  <span className="block text-[10px] sm:text-xs font-display font-extrabold text-white mt-1">
                    {sprintMode ? "300+" : "571+"}
                  </span>
                </motion.span>

                {/* Crisp White Cursor Arrow on left edge */}
                <svg
                  viewBox="0 0 28 28"
                  className="absolute -bottom-2 left-5 sm:left-8 h-7 w-7 sm:h-9 sm:w-9 drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)]"
                >
                  <path
                    d="M5 3L23 12.5L14.5 15.2L11.8 23.5L5 3Z"
                    fill="#111111"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="text-[3.1rem] sm:text-[5rem] md:text-[6.1rem]">
                Builders
              </span>
            </motion.span>

            {/* Row 2: "who ship" + Interactive Tactile Toggle Pill Button */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="mt-1 sm:mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
            >
              <span className="text-[3.1rem] sm:text-[5rem] md:text-[6.1rem]">
                who ship
              </span>

              {/* Exact UI Tactile Pill Switch — Now Interactive */}
              <button
                type="button"
                role="switch"
                aria-checked={sprintMode}
                aria-label="Toggle live Kanpur sprint mode"
                title="Click to toggle Live Sprint stats"
                onClick={() => setSprintMode((prev) => !prev)}
                className={`inline-flex items-center w-20 sm:w-28 h-10 sm:h-14 rounded-full p-1.5 border border-brand-ink/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink transition-all duration-300 active:scale-95 ${
                  sprintMode
                    ? "justify-end bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-[0_12px_26px_rgba(16,185,129,0.34),inset_0_2px_4px_rgba(255,255,255,0.28)]"
                    : "justify-start bg-gradient-to-r from-brand-red to-[#e6534e] shadow-[0_12px_26px_rgba(216,58,53,0.32),inset_0_2px_4px_rgba(255,255,255,0.28)]"
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 520, damping: 32 }}
                  className="h-7 w-7 sm:h-11 sm:w-11 rounded-full bg-brand-white shadow-[0_4px_10px_rgba(0,0,0,0.2)] flex items-center justify-center"
                >
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                      sprintMode ? "bg-emerald-500" : "bg-brand-red"
                    }`}
                  />
                </motion.span>
              </button>
            </motion.span>

            {/* Row 3: "real products" / "live in 24h" + 3-Tile Graphic Cluster */}
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-1 sm:mt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={sprintMode ? "sprint" : "products"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="text-[3.1rem] sm:text-[5rem] md:text-[6.1rem] text-brand-red inline-block"
                >
                  {sprintMode ? "live in 24h" : "real products"}
                </motion.span>
              </AnimatePresence>

              {/* 3-Tile Layered Developer Emblem Cluster */}
              <span
                aria-hidden="true"
                className="relative inline-flex items-center justify-center h-16 sm:h-24 w-36 sm:w-44 shrink-0"
              >
                {/* Tile 1: Dark Tile + Yellow Bolt */}
                <motion.span
                  animate={{ rotate: sprintMode ? -20 : -12, scale: sprintMode ? 1.06 : 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="absolute left-0 top-1 h-11 w-11 sm:h-14 sm:w-14 rounded-2xl bg-brand-ink shadow-[0_12px_24px_rgba(17,17,17,0.24)] border border-white/10 flex items-center justify-center"
                >
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-brand-yellow fill-brand-yellow" />
                </motion.span>

                {/* Tile 2: Frosted Glass Fingerprint / Identity Badge */}
                <motion.span
                  animate={{ rotate: sprintMode ? -4 : 3, y: sprintMode ? -4 : 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="relative z-10 h-12 w-12 sm:h-15 sm:w-15 rounded-2xl bg-white/80 backdrop-blur-md border border-brand-ink/12 shadow-[0_14px_28px_rgba(17,17,17,0.12)] flex items-center justify-center"
                >
                  <Fingerprint
                    className={`h-6 w-6 sm:h-7 sm:w-7 transition-colors duration-300 ${
                      sprintMode ? "text-emerald-600" : "text-brand-red"
                    }`}
                  />
                </motion.span>

                {/* Tile 3: Warm Yellow Code Tile */}
                <motion.span
                  animate={{ rotate: sprintMode ? 18 : 12, scale: sprintMode ? 1.06 : 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="absolute right-0 bottom-0 h-11 w-11 sm:h-14 sm:w-14 rounded-2xl bg-gradient-to-br from-brand-yellow to-[#f5be42] border border-brand-ink/15 shadow-[0_12px_24px_rgba(17,17,17,0.16)] flex items-center justify-center"
                >
                  <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-brand-ink" />
                </motion.span>
              </span>
            </motion.span>
          </h1>

          {/* Centered Minimal Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="mt-7 sm:mt-8 text-base sm:text-lg text-brand-neutral max-w-xl mx-auto leading-relaxed font-sans"
          >
            {sprintMode
              ? "In Kanpur (10–12 Feb 2027), three mystery problems unlock on event day—teams build, deploy, prepare slides, and pitch live inside 24 hours."
              : "Designed for high-agency student engineers who turn ideas into deployed software, live hackathons, and open source."}
          </motion.p>

          {/* Reference-Style Signature Primary CTA + Secondary Link */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href={sprintMode ? "/events/aarambh-2027" : "/community"}
              className="group relative inline-flex items-center p-1.5 rounded-2xl bg-brand-ink/6 border border-brand-ink/12 shadow-[0_14px_34px_rgba(17,17,17,0.12)] hover:shadow-[0_18px_40px_rgba(17,17,17,0.18)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span className="relative flex items-center justify-center overflow-hidden rounded-xl bg-brand-ink px-10 py-3.5 text-sm font-display font-bold tracking-wide text-white min-w-[210px]">
                <span className="relative z-10">
                  {sprintMode ? "View आrambh ’27" : "Join Community"}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 bottom-0 w-9 bg-brand-red transition-transform duration-200 group-hover:scale-x-110"
                  style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
                />
              </span>
            </Link>

            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-ink/15 bg-brand-white px-6 py-3.5 text-sm font-display font-bold text-brand-ink shadow-sm hover:border-brand-red/40 hover:text-brand-red transition-all"
            >
              <Flame className="h-4 w-4 text-brand-red" />
              Explore Quests
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Minimal Light Stat Cards Row with Count-up Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.14 }}
          className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.key}
              className="rounded-2xl border border-brand-ink/10 bg-brand-white/85 backdrop-blur-sm px-5 py-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] text-center sm:text-left"
            >
              <div className={`font-display text-2xl sm:text-3xl font-extrabold ${stat.tone}`}>
                <CountUpStat
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  indianFormat={stat.indianFormat}
                />
              </div>
              <div className="text-[11px] uppercase font-display font-bold tracking-wider text-brand-neutral mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
