"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Flame,
  Globe,
  Users,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";

const ROUNDS = [
  {
    num: "01",
    title: "The Idea Arena",
    meta: "FREE • 6–8 Slide PPT/PDF",
    accent: "bg-brand-yellow text-brand-ink",
  },
  {
    num: "02",
    title: "The Unlock Chamber",
    meta: "₹49/Member • Feature Unlock",
    accent: "bg-brand-mint text-brand-ink",
  },
  {
    num: "03",
    title: "The Build Storm",
    meta: "24h Online Finale • No Extra Fee",
    accent: "bg-brand-red text-white",
  },
];

const TRACKS = [
  "01 • LearnLoop",
  "02 • Civic Impact",
  "03 • FinSmart",
  "04 • HealthHive",
  "05 • DevForge",
];

export function AarambhSpotlight() {
  return (
    <section className="relative w-full overflow-hidden bg-brand-ink text-white border-b-3 border-brand-ink py-16 sm:py-24">
      {/* Subtle dark grid & warm glow */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-red/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-brand-yellow/15 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Full Aarambh 2027 Branding & 3-Round Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-brutal border-2 border-brand-light/25 bg-brand-soft px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-[3px_3px_0_0_rgba(216,58,53,0.45)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-brand-yellow">UPCOMING FLAGSHIP</span>
              <span className="text-white/30">•</span>
              <span className="text-emerald-400">100% ONLINE • 10–12 FEB 2027</span>
            </div>

            {/* Official Aarambh Wordmark + Tagline Stamp */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src="/aarambh-logo.png"
                  alt="आRAMBH 2027 — Official Wordmark"
                  width={1812}
                  height={391}
                  className="w-full max-w-[340px] sm:max-w-[420px] h-auto object-contain select-none"
                />
                <span className="rounded-brutal border-3 border-brand-ink bg-brand-red px-3 py-1 font-display text-lg sm:text-xl font-black text-white shadow-brutal-sm rotate-2">
                  2027
                </span>
              </div>

              <div className="inline-block rounded-brutal border-3 border-brand-ink bg-brand-yellow px-4 py-1.5 font-display text-sm sm:text-lg font-extrabold text-brand-ink -rotate-1 shadow-brutal-sm">
                From कल्पना to Creation • Think. Adapt. Build.
              </div>
            </div>

            <p className="text-sm sm:text-base text-brand-light/85 max-w-2xl leading-relaxed font-sans">
              Catalyst Crew Dev Community&apos;s national-level 100% online hackathon. Form a{" "}
              <strong className="text-white">2–4 member team</strong>, pitch your idea across 5
              real-world tracks, unlock online mentorship &amp; a surprise{" "}
              <strong className="text-brand-yellow">Feature Unlock</strong>, and ship a live
              deployed product in the <strong className="text-white">24-hour Build Storm</strong>.
            </p>

            {/* 3-Round Journey Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ROUNDS.map((round) => (
                <div
                  key={round.num}
                  className="rounded-brutal border-2 border-white/15 bg-brand-soft/80 p-3.5 space-y-1.5 hover:border-brand-yellow/60 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-brutal border border-brand-ink px-2 py-0.5 font-mono text-[10px] font-extrabold ${round.accent}`}
                    >
                      ROUND {round.num}
                    </span>
                  </div>
                  <div className="font-display text-sm font-extrabold text-white">
                    {round.title}
                  </div>
                  <div className="font-mono text-[11px] text-brand-light/70">
                    {round.meta}
                  </div>
                </div>
              ))}
            </div>

            {/* 5 Official Tracks Strip */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-brand-light/60">
                <Sparkles className="h-3.5 w-3.5 text-brand-yellow" />
                <span>5 Official Tracks (Pick One)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRACKS.map((track) => (
                  <span
                    key={track}
                    className="rounded-brutal border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold text-brand-light/90"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Meta Pills */}
            <div className="flex flex-wrap gap-2.5 text-xs font-mono text-brand-light/85">
              <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                <Globe className="h-3.5 w-3.5 text-emerald-400" />
                100% Online (Pan-India)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                <Users className="h-3.5 w-3.5 text-brand-yellow" />
                Team Size: 2–4
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-red" />
                24-Hour Finale
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticWrapper>
                <Button
                  href="https://unstop.com/hackathons/aarambh-catalyst-crew-dev-community-1877113"
                  isExternal
                  variant="primary"
                  size="lg"
                  className="gap-2"
                >
                  <Flame className="h-4 w-4" />
                  REGISTER ON UNSTOP
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </MagneticWrapper>

              <MagneticWrapper>
                <Link
                  href="/events/aarambh-2027"
                  className="inline-flex items-center gap-2 rounded-brutal border-3 border-brand-ink bg-brand-yellow px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-brand-ink shadow-brutal hover:-translate-y-0.5 transition-transform"
                >
                  EXPLORE FULL DETAILS
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticWrapper>
            </div>
          </motion.div>

          {/* Right: Neo-Brutalist Window Frame with Official Aarambh 2027 Poster */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-brutal border-3 border-brand-ink bg-brand-white shadow-brutal-xl overflow-hidden text-brand-ink">
              <div className="flex items-center justify-between px-4 py-2.5 border-b-3 border-brand-ink bg-brand-yellow">
                <div className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-red inline-block" />
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-mint inline-block" />
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-lavender inline-block" />
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-brutal border-2 border-brand-ink bg-brand-white text-[10px] font-display font-bold tracking-widest uppercase">
                  <Flame className="h-3 w-3 text-brand-red" />
                  <span>AARAMBH // 2027</span>
                </div>
                <span className="font-mono text-[10px] font-bold">100%_ONLINE</span>
              </div>

              <div className="p-3.5 sm:p-4 bg-brand-cream space-y-3">
                <Link
                  href="/events/aarambh-2027"
                  className="block relative aspect-[3/4] max-h-[460px] mx-auto w-full overflow-hidden rounded-brutal border-2 border-brand-ink bg-[#F4EFE6] group"
                >
                  <img
                    src="/aarambh-2027-poster.jpg"
                    alt="Official आRAMBH 2027 Poster — From कल्पना to Creation"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                  <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                    <div className="font-display font-black text-sm">FREE</div>
                    <div className="text-[9px] uppercase text-brand-neutral">Round 1 Entry</div>
                  </div>
                  <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                    <div className="font-display font-black text-sm text-brand-red">5 TRACKS</div>
                    <div className="text-[9px] uppercase text-brand-neutral">Idea → Build</div>
                  </div>
                  <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                    <div className="font-display font-black text-sm">UNSTOP</div>
                    <div className="text-[9px] uppercase text-brand-neutral">Open Now</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
