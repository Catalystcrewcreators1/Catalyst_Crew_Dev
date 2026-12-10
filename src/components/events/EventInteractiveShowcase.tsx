"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Event } from "@/data/events";
import { EventPerksShowcase } from "@/components/events/EventPerksShowcase";
import { EventImpactAnalytics } from "@/components/events/EventImpactAnalytics";
import {
  Trophy,
  BarChart3,
  Layers,
  BookOpen,
  Rocket,
  CheckCircle2,
  FileText,
  Calendar,
  ShieldAlert,
  AlertTriangle,
  HelpCircle,
  ChevronDown,
  Check,
  Sparkles,
  Scale,
} from "lucide-react";

interface EventInteractiveShowcaseProps {
  event: Event;
}

type ShowcaseTab = "perks" | "impact" | "tracks" | "playbook";

export function EventInteractiveShowcase({ event }: EventInteractiveShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("perks");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const tabs: { id: ShowcaseTab; label: string; badge?: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "perks", label: "Perks, Prizes & Format", badge: "₹20K Pool", icon: Trophy },
    ...(event.impactStats
      ? [{ id: "impact" as const, label: "571+ Impact Wrapped", badge: "165 Colleges", icon: BarChart3 }]
      : []),
    { id: "tracks", label: "10 Tracks & Judging", badge: "100% Rubric", icon: Layers },
    { id: "playbook", label: "Playbook, Rules & FAQ", badge: `${event.faqs.length} FAQs`, icon: BookOpen },
  ];

  return (
    <div className="space-y-6">
      {/* Sticky / Prominent Tab Navigation Bar */}
      <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-2 shadow-brutal">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-between gap-2 rounded-brutal border-2 px-3.5 py-3 text-left transition-all ${
                  isActive
                    ? "border-brand-ink bg-brand-ink text-white shadow-brutal-sm"
                    : "border-transparent bg-brand-cream/60 text-brand-ink hover:border-brand-ink/40 hover:bg-brand-yellow/30"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-brand-yellow" : "text-brand-red"
                    }`}
                  />
                  <span className="font-display text-xs sm:text-sm font-bold truncate">
                    {tab.label}
                  </span>
                </div>
                {tab.badge && (
                  <span
                    className={`hidden sm:inline-block shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${
                      isActive
                        ? "bg-brand-red text-white"
                        : "bg-brand-white border border-brand-ink/30 text-brand-ink"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-8"
        >
          {/* TAB 1: PERKS, PRIZES & 3-ROUND FORMAT */}
          {activeTab === "perks" && (
            <div className="space-y-8">
              {/* Prizes Compact Strip */}
              <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-red">
                      REWARDS &amp; RECOGNITION
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                      Prizes &amp; Certificates
                    </h2>
                  </div>
                  <span className="rounded-brutal border-2 border-brand-ink bg-brand-yellow px-3 py-1 font-mono text-xs font-bold text-brand-ink shadow-brutal-sm">
                    Up to ₹20,000 Cash Pool • Released in 15 Days
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {event.prizesBreakdown.map((prize, idx) => (
                    <div
                      key={idx}
                      className={`rounded-brutal border-2 border-brand-ink p-4 flex flex-col justify-between gap-2 ${
                        idx === 0
                          ? "bg-brand-yellow/35"
                          : idx === 1
                          ? "bg-brand-mint/30"
                          : "bg-brand-cream/40"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-neutral">
                            {prize.rank}
                          </span>
                          <Trophy className="h-4 w-4 text-amber-500" />
                        </div>
                        <div className="font-display text-2xl font-black text-brand-ink mt-1">
                          {prize.amount}
                        </div>
                      </div>
                      <p className="text-[11px] text-brand-ink/80 leading-relaxed">
                        {prize.perks}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perks Showcase */}
              {event.perks && event.perks.length > 0 && (
                <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal-sm">
                  <EventPerksShowcase perks={event.perks} />
                </div>
              )}

              {/* 3-Round Sprint Pipeline */}
              <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-red">
                      THE 3-STAGE SPRINT
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-brand-ink">
                      From Idea to 10-Hour Live Build
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-brand-neutral">
                    Idea → Screening → Mentorship → Build → Demo
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {event.rounds.map((round, idx) => (
                    <div
                      key={idx}
                      className="rounded-brutal border-2 border-brand-ink bg-brand-cream/30 p-5 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-brutal bg-brand-ink text-white font-mono text-xs font-bold">
                            0{idx + 1}
                          </span>
                          {round.fee && (
                            <span className="rounded border border-brand-ink bg-brand-yellow px-2 py-0.5 font-mono text-[10px] font-bold text-brand-ink">
                              {round.fee}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-base font-extrabold text-brand-ink">
                          {round.name}
                        </h3>
                        <p className="text-xs text-brand-neutral leading-relaxed">
                          {round.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-brand-ink/10 text-[11px] font-mono font-bold text-brand-red">
                        {round.duration}
                      </div>
                    </div>
                  ))}
                </div>

                {event.finalDeliverables && event.finalDeliverables.length > 0 && (
                  <div className="rounded-brutal border-2 border-brand-ink bg-brand-mint/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-brand-ink shrink-0">
                      <Rocket className="h-4 w-4 text-brand-red" />
                      <span>Finale Deliverables:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {event.finalDeliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 rounded border border-brand-ink/30 bg-brand-white px-2.5 py-1 text-[11px] font-mono text-brand-ink"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: 571+ IMPACT WRAPPED */}
          {activeTab === "impact" && event.impactStats && (
            <EventImpactAnalytics stats={event.impactStats} />
          )}

          {/* TAB 3: 10 TRACKS & JUDGING RUBRIC */}
          {activeTab === "tracks" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 10 Innovation Tracks */}
              <div className="lg:col-span-8 rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-red">
                      CHALLENGE DOMAINS
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-brand-ink">
                      10 Innovation Tracks
                    </h2>
                  </div>
                  <span className="rounded-brutal border border-brand-ink bg-brand-cream px-2.5 py-1 text-[11px] font-mono font-bold text-brand-ink">
                    Pick Any Track
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {event.themes.map((theme, idx) => (
                    <div
                      key={idx}
                      className="rounded-brutal border-2 border-brand-ink/80 bg-brand-cream/25 p-4 hover:bg-brand-yellow/15 transition-colors space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-brand-ink text-[10px] font-mono font-bold text-white">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-sm font-extrabold text-brand-ink">
                          {theme.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-brand-neutral leading-relaxed">
                        {theme.description}
                      </p>
                      {theme.focusAreas && theme.focusAreas.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {theme.focusAreas.map((area) => (
                            <span
                              key={area}
                              className="rounded border border-brand-ink/20 bg-brand-white px-1.5 py-0.5 text-[10px] font-mono text-brand-ink/80"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Judging Criteria Visual Scorecard */}
              <div className="lg:col-span-4 rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-4">
                <div className="flex items-center justify-between border-b-2 border-brand-ink/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Scale className="h-4 w-4 text-brand-red" />
                    <h3 className="font-display text-lg font-extrabold text-brand-ink">
                      Judging Rubric
                    </h3>
                  </div>
                  <span className="rounded bg-brand-red px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    100%
                  </span>
                </div>

                <div className="space-y-3.5">
                  {event.judgingCriteria.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-brand-ink">
                        <span>{item.title}</span>
                        <span className="font-mono text-brand-red">{item.weight}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-brand-light/70 overflow-hidden">
                        <div
                          className="h-full bg-brand-ink rounded-full"
                          style={{ width: item.weight }}
                        />
                      </div>
                      <p className="text-[11px] text-brand-neutral leading-snug">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PLAYBOOK, RULES & INTERACTIVE FAQ */}
          {activeTab === "playbook" && (
            <div className="space-y-6">
              {/* Interactive FAQ Accordion */}
              {event.faqs.length > 0 && (
                <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-extrabold text-brand-ink flex items-center gap-2">
                      <HelpCircle className="h-5 w-5 text-brand-red" />
                      Quick Answers (FAQs)
                    </h2>
                    <span className="text-xs font-mono text-brand-neutral">
                      Click to expand
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {event.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="rounded-brutal border-2 border-brand-ink bg-brand-cream/30 overflow-hidden self-start"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-brand-yellow/20 transition-colors"
                          >
                            <span className="font-display text-xs sm:text-sm font-bold text-brand-ink">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-brand-ink transition-transform ${
                                isOpen ? "rotate-180 text-brand-red" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-3.5 pt-1 text-xs text-brand-neutral leading-relaxed border-t border-brand-ink/10 bg-brand-white">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Timeline + 7-Slide PPT Blueprint */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Official Timeline */}
                <div className="lg:col-span-5 rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-4">
                  <h3 className="font-display text-xl font-extrabold text-brand-ink flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand-red" />
                    Official Timeline (IST)
                  </h3>
                  <div className="space-y-3.5">
                    {event.timeline.map((item, idx) => (
                      <div key={idx} className="border-l-2 border-brand-red pl-3.5 py-0.5">
                        <span className="text-[10px] font-mono font-bold text-brand-red uppercase">
                          {item.date}
                        </span>
                        <h4 className="font-display text-sm font-bold text-brand-ink">
                          {item.phase}
                        </h4>
                        <p className="text-[11px] text-brand-neutral mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 7-Slide PPT Blueprint */}
                <div className="lg:col-span-7 rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-extrabold text-brand-ink flex items-center gap-2">
                      <FileText className="h-4 w-4 text-brand-red" />
                      Round 1: 7-Slide PPT Format
                    </h3>
                    <span className="rounded bg-brand-cream border border-brand-ink px-2 py-0.5 text-[10px] font-mono font-bold">
                      Max 7 Slides
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {event.pptStructure.map((slide) => (
                      <div
                        key={slide.slideNumber}
                        className="flex items-start gap-2.5 rounded-brutal border border-brand-ink/30 bg-brand-cream/30 p-3"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-brand-ink text-white text-[10px] font-mono font-bold">
                          S{slide.slideNumber}
                        </span>
                        <div>
                          <h4 className="font-display text-xs font-bold text-brand-ink">
                            {slide.title}
                          </h4>
                          <p className="text-[11px] text-brand-neutral mt-0.5 leading-snug">
                            {slide.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Rules & Disqualification Compact Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-3">
                  <h3 className="font-display text-lg font-extrabold text-brand-ink flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-brand-red" />
                    Eligibility, AI Policy &amp; Rules
                  </h3>
                  <ul className="space-y-2 text-xs text-brand-neutral leading-relaxed">
                    {event.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 rounded-brutal border-2 border-red-300 bg-red-50/70 p-6 space-y-3">
                  <h3 className="font-display text-lg font-extrabold text-red-900 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    Grounds for Disqualification
                  </h3>
                  <ul className="space-y-1.5 text-xs text-red-800/90 list-disc list-inside leading-relaxed">
                    {event.eliminationCriteria.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

