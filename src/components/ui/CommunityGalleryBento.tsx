"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, GitPullRequest, Clock, Globe, Layers, CheckCircle2, Terminal } from "lucide-react";
import { Container } from "@/components/ui/Container";

/**
 * Clean solid geometric & UI editorial illustrations (no busy AI raster artwork).
 */
function IllustrationEcosystem() {
  return (
    <div className="relative w-full h-full bg-brand-ink p-5 flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle geometric circle accent */}
      <div className="absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-brand-red/20" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-red" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-mint" />
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono text-brand-yellow">
          prod-deploy.sh
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 my-auto pt-4 relative z-10">
        {[
          { code: "01", label: "Spec", bg: "bg-brand-cream text-brand-ink" },
          { code: "02", label: "Build", bg: "bg-brand-red text-white" },
          { code: "03", label: "Ship", bg: "bg-brand-yellow text-brand-ink" },
        ].map((node) => (
          <div
            key={node.code}
            className={`rounded-xl ${node.bg} p-3.5 shadow-md transition-transform duration-300 group-hover:-translate-y-1`}
          >
            <div className="text-[10px] font-mono font-bold opacity-70">{node.code}</div>
            <div className="font-display text-sm sm:text-base font-extrabold mt-1">
              {node.label}
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-current opacity-20" />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[11px] font-mono text-white/65 relative z-10">
        <Terminal className="h-3.5 w-3.5 text-brand-yellow" />
        <span>165+ campuses • 96 cities connected</span>
      </div>
    </div>
  );
}

function IllustrationMentorship() {
  return (
    <div className="relative w-full h-full bg-brand-cream p-5 flex flex-col justify-center gap-3 overflow-hidden select-none">
      <div className="rounded-xl bg-brand-white border border-brand-ink/10 p-3.5 shadow-sm flex items-center justify-between transition-transform duration-300 group-hover:translate-x-1">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-red text-white flex items-center justify-center shrink-0">
            <GitPullRequest className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-display font-bold text-brand-ink">Architecture PR #42</div>
            <div className="text-[11px] text-brand-neutral">Mentor review completed</div>
          </div>
        </div>
        <span className="rounded-full bg-brand-mint px-2.5 py-0.5 text-[10px] font-mono font-bold text-brand-ink">
          LGTM
        </span>
      </div>

      <div className="rounded-xl bg-brand-ink text-white p-3.5 shadow-md flex items-center justify-between ml-4 transition-transform duration-300 group-hover:-translate-x-1">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-yellow text-brand-ink flex items-center justify-center shrink-0 font-display font-extrabold text-xs">
            9/10
          </div>
          <div>
            <div className="text-xs font-display font-bold text-white">Latency Benchmark</div>
            <div className="text-[11px] text-white/65">Ready for final demo</div>
          </div>
        </div>
        <CheckCircle2 className="h-4 w-4 text-brand-mint shrink-0" />
      </div>
    </div>
  );
}

function IllustrationSprints() {
  return (
    <div className="relative w-full h-full bg-brand-yellow p-5 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-brand-ink text-white px-2.5 py-0.5 text-[10px] font-mono font-bold">
          LIVE WINDOW
        </span>
        <Clock className="h-4 w-4 text-brand-ink" />
      </div>

      <div className="my-auto py-2">
        <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-ink">
          24:00
        </div>
        <div className="text-xs font-mono font-bold text-brand-ink/70 mt-1">
          CONTINUOUS BUILD SPRINT
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="h-2 flex-1 rounded-full bg-brand-ink" />
        <span className="h-2 flex-1 rounded-full bg-brand-red" />
        <span className="h-2 flex-1 rounded-full bg-brand-white" />
      </div>
    </div>
  );
}

function IllustrationDemos() {
  return (
    <div className="relative w-full h-full bg-brand-red p-5 flex flex-col justify-between text-white overflow-hidden select-none">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-mono font-bold">
          RUBRIC // 100
        </span>
        <Globe className="h-4 w-4 text-white/85" />
      </div>

      <div className="space-y-2.5 my-auto py-2">
        {[
          { label: "Engineering", w: "w-[88%]", color: "bg-brand-yellow" },
          { label: "Live Deploy", w: "w-[78%]", color: "bg-brand-white" },
          { label: "Impact", w: "w-[82%]", color: "bg-brand-ink" },
        ].map((bar) => (
          <div key={bar.label} className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono font-bold text-white/90">
              <span>{bar.label}</span>
              <span>VERIFIED</span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/20 overflow-hidden">
              <div className={`h-full rounded-full ${bar.color} ${bar.w}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IllustrationPartners() {
  return (
    <div className="relative w-full h-full bg-brand-cream p-5 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-brand-white border border-brand-ink/10 px-2.5 py-0.5 text-[10px] font-mono font-bold text-brand-ink">
          SPONSOR TRACKS
        </span>
        <Layers className="h-4 w-4 text-brand-red" />
      </div>

      <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
        {[
          { label: "Cloud Credits", tone: "bg-brand-ink text-white" },
          { label: "Swag Kits", tone: "bg-brand-white text-brand-ink border border-brand-ink/10" },
          { label: "Hiring Jury", tone: "bg-brand-white text-brand-ink border border-brand-ink/10" },
          { label: "Prize Pool", tone: "bg-brand-red text-white" },
        ].map((chip) => (
          <div
            key={chip.label}
            className={`rounded-xl px-3 py-2.5 text-[11px] font-display font-bold shadow-sm ${chip.tone}`}
          >
            {chip.label}
          </div>
        ))}
      </div>
    </div>
  );
}

const GALLERY_TILES = [
  {
    figure: <IllustrationEcosystem />,
    tag: "01 // ECOSYSTEM",
    title: "Built Around Real Engineering",
    desc: "Student builders from 165+ colleges teaming up to design, ship, and deploy products under live deadlines.",
    span: "md:col-span-7",
    aspect: "h-60 sm:h-72",
  },
  {
    figure: <IllustrationMentorship />,
    tag: "02 // MENTORSHIP",
    title: "Live Mentor Feedback",
    desc: "Architecture reviews and direct product critique before final pitches.",
    span: "md:col-span-5",
    aspect: "h-60 sm:h-72",
  },
  {
    figure: <IllustrationSprints />,
    tag: "03 // SPRINTS",
    title: "Build & Ship Windows",
    desc: "Focused, zero-fluff build marathons with working deployments.",
    span: "md:col-span-4",
    aspect: "aspect-[16/10]",
  },
  {
    figure: <IllustrationDemos />,
    tag: "04 // JURY DEMOS",
    title: "Live Product Demos",
    desc: "Working code scored by engineering leads—not slide promises.",
    span: "md:col-span-4",
    aspect: "aspect-[16/10]",
  },
  {
    figure: <IllustrationPartners />,
    tag: "05 // PARTNERSHIPS",
    title: "Partner-Backed Tracks",
    desc: "Developer tools, cloud credits, swag, and direct hiring pipelines.",
    span: "md:col-span-4",
    aspect: "aspect-[16/10]",
  },
];

/**
 * Minimal solid-vector editorial bento highlighting Catalyst Crew's builder culture.
 */
export function CommunityGalleryBento() {
  return (
    <section className="py-20 sm:py-24 bg-brand-cream border-b border-brand-ink/10 overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-ink/12 bg-brand-white px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red shadow-sm">
              <Sparkles className="h-3 w-3" />
              Inside Catalyst Crew
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-ink">
              How Builders <span className="text-brand-red">Operate</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/events/catalyst-hack-2026"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-ink/15 bg-brand-white px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-brand-ink shadow-sm hover:bg-brand-ink hover:text-white transition-colors"
            >
              See 2026 Recap
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_TILES.map((tile) => (
            <div
              key={tile.title}
              className={`${tile.span} group rounded-2xl border border-brand-ink/10 bg-brand-white p-3 sm:p-4 shadow-[0_8px_28px_rgba(17,17,17,0.05)] hover:shadow-[0_18px_40px_rgba(17,17,17,0.1)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col`}
            >
              <div
                className={`relative w-full ${tile.aspect} rounded-xl overflow-hidden border border-brand-ink/8`}
              >
                {tile.figure}
                <span className="sr-only">{tile.tag}</span>
              </div>

              <div className="pt-4 px-1 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-brand-red uppercase tracking-wider">
                    {tile.tag}
                  </span>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-brand-ink tracking-tight">
                    {tile.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-brand-neutral leading-relaxed font-sans">
                    {tile.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
