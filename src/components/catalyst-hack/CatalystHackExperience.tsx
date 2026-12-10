"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Event } from "@/data/events";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EventPerksShowcase } from "@/components/events/EventPerksShowcase";
import { EventImpactAnalytics } from "@/components/events/EventImpactAnalytics";
import { EventShareWidget } from "@/components/events/EventShareWidget";
import { ShowcaseImage } from "./ShowcaseImage";
import { StatCounter } from "./StatCounter";
import { CertificateCard } from "./CertificateCard";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Trophy,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  ShieldAlert,
  AlertTriangle,
  BarChart3,
  Mail,
  Phone,
  Check,
  Flame,
} from "lucide-react";

interface CatalystHackExperienceProps {
  event: Event;
}

export function CatalystHackExperience({ event }: CatalystHackExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineSpineRef = useRef<HTMLDivElement>(null);
  const timelineSectionRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showRules, setShowRules] = useState(false);

  const { reducedMotion } = useThemeMediaPreferences();

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Scroll-driven vertical red spine inside The 3-Round Timeline
      if (timelineSpineRef.current && timelineSectionRef.current) {
        gsap.fromTo(
          timelineSpineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineSectionRef.current,
              start: "top 65%",
              end: "bottom 70%",
              scrub: 0.4,
            },
          }
        );
      }

      // Reveal timeline stages & bento blocks smoothly on scroll
      const blocks = rootRef.current?.querySelectorAll(".scroll-reveal");
      blocks?.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="min-h-screen bg-brand-cream text-brand-ink">
      {/* Top Bar */}
      <div className="border-b-3 border-brand-ink bg-brand-white py-3">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-brand-neutral hover:text-brand-ink transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Quests
            </Link>
            <div className="flex items-center gap-2 text-xs font-mono text-brand-neutral">
              <span>{event.organizer}</span>
              <span>•</span>
              <span className="font-bold text-brand-red">2026 EDITION</span>
            </div>
          </div>
        </Container>
      </div>

      {/* =====================================================================
          1. HERO — Dark Ink + Cream/Red/Yellow Brand Theme + Original Hero Art
      ===================================================================== */}
      <section className="relative bg-brand-ink text-white py-14 sm:py-20 border-b-3 border-brand-ink overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

        <Container className="relative z-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-brutal border-2 border-brand-light/30 bg-brand-soft px-3.5 py-1.5 text-[11px] font-display font-bold uppercase tracking-wider shadow-[3px_3px_0_0_rgba(216,58,53,0.45)]">
                <Flame className="h-3.5 w-3.5 text-brand-red" />
                <span className="text-brand-yellow">{event.tagline}</span>
                <span className="text-white/30">•</span>
                <span className="text-brand-light/85">Registrations Closed</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.04]">
                {event.title}
                <span className="text-brand-red">.</span>
              </h1>

              <p className="font-display text-lg sm:text-xl font-bold text-brand-yellow">
                571 participants. 199 teams. 165 colleges.
              </p>

              <p className="text-sm sm:text-base text-brand-light/80 max-w-xl leading-relaxed font-sans">
                A fully online hackathon by <strong className="text-white">Catalyst Crew Dev Community</strong>, with <strong className="text-white">Posterwa</strong> and <strong className="text-white">AWS SBG PSIT</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button href={event.whatsappUrl} isExternal variant="primary" size="lg" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  JOIN WHATSAPP
                </Button>
                <Button
                  href={event.registrationUrl}
                  isExternal
                  variant="secondary"
                  size="lg"
                  className="gap-2"
                >
                  VIEW ON UNSTOP
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-brand-light/65">
                <span>25 Sep – 1 Nov 2026</span>
                <span>•</span>
                <span>Team Size: 2–5</span>
                <span>•</span>
                <span>Up to ₹20,000 Cash Pool</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ShowcaseImage
                src="hero-main"
                alt="Illustration of a dark voxel world with a glowing laptop above a monolith, representing the Catalyst Hack 2026 hackathon"
                variant="dark-card"
                priority
                caption="Illustration"
              />
            </div>
          </div>

          {/* 6-Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            <StatCounter value={571} suffix="+" label="Participants" sublabel="Verified Unstop" />
            <StatCounter value={199} label="Teams" sublabel="59 inter-college" />
            <StatCounter value={165} label="Colleges" sublabel="160+ institutions" />
            <StatCounter value={96} label="Cities" sublabel="18 states & UTs" />
            <StatCounter value={10} label="Tracks" sublabel="Real-world themes" />
            <StatCounter value={20000} prefix="₹" label="Prize Pool" sublabel="₹12K + ₹8K" />
          </div>
        </Container>
      </section>

      {/* =====================================================================
          2. PAN-INDIA REACH BENTO — Cream Surface
      ===================================================================== */}
      <section className="relative py-16 sm:py-20 bg-brand-cream border-b-3 border-brand-ink">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <Container className="relative z-10 space-y-8">
          <div className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-yellow px-3 py-1 text-[11px] font-display font-bold uppercase tracking-wider shadow-brutal-sm mb-3">
                01 // PAN-INDIA REACH
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
                18 States. 96 Cities.
              </h2>
            </div>

            <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-brutal border-2 border-brand-ink bg-brand-white px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider shadow-brutal-sm">
              <BarChart3 className="h-4 w-4 text-brand-red" />
              <span>Verified 571-Row Export</span>
            </span>
          </div>

          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <ShowcaseImage
                src="india-network"
                alt="Illustration of a voxel map of India with glowing connections between cities"
                caption="Illustration"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: "31.2%", lbl: "Women Builders" },
                  { val: "59", lbl: "Inter-College Squads" },
                  { val: "89/day", lbl: "Peak Sign-Ups" },
                  { val: "81.6%", lbl: "B.Tech / BE" },
                ].map((stat) => (
                  <div
                    key={stat.lbl}
                    className="rounded-brutal border-3 border-brand-ink bg-brand-white p-4 shadow-brutal-sm"
                  >
                    <div className="font-display text-2xl font-black text-brand-ink">{stat.val}</div>
                    <div className="text-[11px] font-mono font-bold uppercase text-brand-red mt-0.5">
                      {stat.lbl}
                    </div>
                  </div>
                ))}
              </div>

              <ShowcaseImage
                src="part-four-cities-call"
                alt="Illustration of four student builders collaborating across cities on a video call"
                caption="Illustration"
              />
            </div>
          </div>

          {event.impactStats && (
            <div className="scroll-reveal">
              <EventImpactAnalytics stats={event.impactStats} />
            </div>
          )}
        </Container>
      </section>

      {/* =====================================================================
          3. SCROLL-TRIGGERED 3-ROUND TIMELINE — White Surface
      ===================================================================== */}
      <section className="py-16 sm:py-24 bg-brand-white border-b-3 border-brand-ink">
        <Container className="space-y-12">
          <div className="scroll-reveal max-w-2xl space-y-3">
            <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-mint px-3 py-1 text-[11px] font-display font-bold uppercase tracking-wider shadow-brutal-sm">
              02 // THE TIMELINE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
              Three Stages. Idea to Prototype.
            </h2>
          </div>

          {/* Vertical Scroll-Triggered Timeline */}
          <div ref={timelineSectionRef} className="relative pl-6 sm:pl-12 space-y-14">
            {/* Animated Spine */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-1 bg-brand-light rounded-full overflow-hidden"
            >
              <div
                ref={timelineSpineRef}
                className="h-full w-full bg-brand-red origin-top"
              />
            </div>

            {/* STAGE 01: ROUND 1 */}
            <div className="scroll-reveal relative space-y-5">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[38px] top-1.5 h-5 w-5 rounded-full border-3 border-brand-ink bg-brand-yellow"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-red">
                    ROUND 01 • 25 SEP – 26 OCT 2026 • FREE
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                    Idea &amp; 7-Slide PPT Submission
                  </h3>
                </div>
                <span className="rounded-brutal border-2 border-brand-ink bg-brand-cream px-3 py-1 font-mono text-xs font-bold">
                  Max 7 Slides
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7">
                  <ShowcaseImage
                    src="r1-seven-slides-path"
                    alt="Illustration of seven steps leading to a glowing star, representing the 7-slide idea round"
                    caption="Illustration"
                  />
                </div>
                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <ShowcaseImage
                    src="r1-idea-spark"
                    alt="Illustration of a student brainstorming ideas at a desk"
                    caption="Illustration"
                  />
                  <ShowcaseImage
                    src="r1-team-planning"
                    alt="Illustration of a student team planning architecture on a whiteboard"
                    caption="Illustration"
                  />
                  <div className="col-span-2 flex items-center gap-3 rounded-brutal border-3 border-brand-ink bg-brand-cream/60 p-3">
                    <div className="w-20 shrink-0">
                      <ShowcaseImage
                        src="r1-deadline-hourglass"
                        alt="Illustration of a glowing hourglass with presentation slides"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="font-display text-sm font-bold text-brand-ink">
                        7-Slide Structure
                      </div>
                      <p className="text-[11px] font-mono text-brand-neutral leading-snug">
                        Team → Problem → Solution → Features → Tech Stack → Impact → Prototype Roadmap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STAGE 02: ROUND 2 */}
            <div className="scroll-reveal relative space-y-5">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[38px] top-1.5 h-5 w-5 rounded-full border-3 border-brand-ink bg-brand-red"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-red">
                    ROUND 02 • 31 OCT 2026 • ₹50 / SHORTLISTED MEMBER
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                    Semi-Final Online Mentor Screening
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Mentor panel", "Screen share pitch", "Q and A"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-brutal border-2 border-brand-ink bg-brand-yellow/60 px-2.5 py-0.5 font-mono text-[10px] font-bold"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-6">
                  <ShowcaseImage
                    src="r2-mentor-call-full"
                    alt="Illustration of an online mentor screening video call with mentors and a student team"
                    caption="Illustration"
                  />
                </div>
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                  <ShowcaseImage
                    src="r2-mentor-panel"
                    alt="Illustration of mentors evaluating a team during Q and A"
                    caption="Illustration"
                  />
                  <ShowcaseImage
                    src="r2-pitch-screenshare"
                    alt="Illustration of a live architecture screen-share pitch"
                    caption="Illustration"
                  />
                  <div className="sm:col-span-3 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center rounded-brutal border-3 border-brand-ink bg-brand-cream/60 p-3">
                    <ShowcaseImage
                      src="r2-waiting-room"
                      alt="Illustration of roommates awaiting host admission into the screening call"
                    />
                    <div className="space-y-1 px-1">
                      <div className="font-display text-sm font-bold text-brand-ink">
                        Live Feasibility Check
                      </div>
                      <p className="text-xs text-brand-neutral leading-snug">
                        Evaluates pitch clarity, technical understanding, feasibility, scalability, and execution readiness.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STAGE 03: ROUND 3 */}
            <div className="scroll-reveal relative space-y-5">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[38px] top-1.5 h-5 w-5 rounded-full border-3 border-brand-ink bg-brand-ink"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-red">
                    ROUND 03 • 1 NOV 2026 • 10 HOURS ONLINE
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                    The Grand Finale Build Sprint
                  </h3>
                </div>
                <span className="rounded-brutal border-2 border-brand-ink bg-brand-ink text-white px-3 py-1 font-mono text-xs font-bold">
                  10 HOURS LIVE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7">
                  <ShowcaseImage
                    src="r3-sprint-10hr"
                    alt="Illustration of a team coding through a 10-hour online build sprint"
                    caption="Illustration"
                  />
                </div>
                <div className="lg:col-span-5 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <ShowcaseImage
                      src="r3-war-room-call"
                      alt="Illustration of a team collaborating in an online build war room"
                      caption="Illustration"
                    />
                    <ShowcaseImage
                      src="r3-demo-judges"
                      alt="Illustration of a team demonstrating a working prototype live to judges"
                      caption="Illustration"
                    />
                  </div>
                  <div className="rounded-brutal border-3 border-brand-ink bg-brand-cream/60 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold text-brand-ink">
                        5 Finale Deliverables
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono">
                      {(event.finalDeliverables || []).map((d) => (
                        <div key={d} className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                          <span className="truncate">{d}</span>
                        </div>
                      ))}
                    </div>
                    <ShowcaseImage
                      src="r3-submission-checklist"
                      alt="Illustration of five final deliverables on a glowing checklist"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. 10 TRACKS & JUDGING BENTO — Dark Ink Surface
      ===================================================================== */}
      <section className="relative py-16 sm:py-20 bg-brand-ink text-white border-b-3 border-brand-ink">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        <Container className="relative z-10 space-y-10">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block rounded-brutal border-2 border-brand-light/20 bg-brand-red px-3 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-white">
                03 // TRACKS &amp; RUBRIC
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
                10 Tracks. 100% Merit.
              </h2>
              <p className="text-sm text-brand-light/75 max-w-md">
                Every prototype was judged across seven weighted engineering and product criteria.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {event.judgingCriteria.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-brutal border border-white/15 bg-brand-soft p-2.5"
                  >
                    <div className="font-mono text-base font-extrabold text-brand-yellow">
                      {c.weight}
                    </div>
                    <div className="font-display text-[11px] font-bold text-white leading-tight mt-0.5">
                      {c.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ShowcaseImage
                src="ten-tracks-grid"
                alt="Illustration of ten glowing icon blocks representing the ten hackathon tracks"
                variant="dark-card"
                caption="Illustration"
              />
            </div>
          </div>

          <div className="scroll-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {event.themes.map((theme, idx) => (
              <div
                key={theme.title}
                className="rounded-brutal border-2 border-white/15 bg-brand-soft/80 p-4 space-y-1.5 hover:border-brand-red transition-colors"
              >
                <span className="font-mono text-[10px] font-bold text-brand-yellow">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-sm font-bold text-white leading-snug">
                  {theme.title}
                </h3>
                <p className="text-[11px] text-brand-light/65 leading-snug line-clamp-2">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          5. PERKS, PODIUM & E-CERTIFICATE — Cream Surface
      ===================================================================== */}
      <section className="relative py-16 sm:py-20 bg-brand-cream border-b-3 border-brand-ink">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <Container className="relative z-10 space-y-12">
          <div className="scroll-reveal space-y-6">
            <div>
              <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-yellow px-3 py-1 text-[11px] font-display font-bold uppercase tracking-wider shadow-brutal-sm mb-3">
                04 // PERKS &amp; PRIZES
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
                Up to ₹20,000 + Builder Edge.
              </h2>
            </div>

            {event.perks && <EventPerksShowcase perks={event.perks} />}
          </div>

          {/* Podium + Interactive E-Certificate */}
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <ShowcaseImage
                src="results-podium"
                alt="Illustration of a winners podium"
                caption="Illustration"
              />
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { rank: "Winner", prize: "Up to ₹12,000" },
                  { rank: "Runner-Up", prize: "Up to ₹8,000" },
                  { rank: "Finalists", prize: "E-Certificates" },
                ].map((slot) => (
                  <div
                    key={slot.rank}
                    className="rounded-brutal border-2 border-brand-ink bg-brand-white p-3 shadow-brutal-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase text-brand-red">
                        {slot.rank}
                      </span>
                      <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    </div>
                    <div className="font-display text-sm font-extrabold text-brand-ink mt-1">
                      {slot.prize}
                    </div>
                    <div className="text-[10px] text-brand-neutral mt-0.5">
                      Winners will be announced here.
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <CertificateCard />
              <div className="rounded-brutal border-2 border-brand-ink bg-brand-white p-4 shadow-brutal-sm flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-sm font-bold text-brand-ink">
                    Official Verified E-Certificates
                  </div>
                  <p className="text-xs text-brand-neutral">
                    For Semi-Finalists, Finalists &amp; all participants — released within 15 days.
                  </p>
                </div>
                <span className="shrink-0 rounded-brutal bg-brand-ink text-white px-2.5 py-1 font-mono text-[10px] font-bold">
                  15 DAYS
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          6. BUILDER EXPERIENCE & TEAM-FINDER — White Surface
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-brand-white border-b-3 border-brand-ink">
        <Container className="space-y-10">
          <div className="scroll-reveal">
            <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-peach px-3 py-1 text-[11px] font-display font-bold uppercase tracking-wider shadow-brutal-sm mb-3">
              05 // PARTICIPANT EXPERIENCE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
              Build. Pitch. Level Up.
            </h2>
          </div>

          <div className="scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Build the deck",
                desc: "Distill your idea into 7 clear architecture & impact slides.",
                src: "part-making-ppt",
                alt: "Illustration of a student crafting a presentation late at night",
              },
              {
                step: "02",
                title: "Pitch it",
                desc: "Present online and defend your engineering decisions live.",
                src: "part-presenting",
                alt: "Illustration of a student presenting online from a desk studio",
              },
              {
                step: "03",
                title: "Learn from mentors",
                desc: "Apply direct mentor feedback before the 10-hour finale.",
                src: "part-mentor-feedback",
                alt: "Illustration of a student taking notes during online mentorship",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-brutal brutal-card border-3 border-brand-ink bg-brand-cream/30 p-4 space-y-3 shadow-brutal-sm"
              >
                <ShowcaseImage src={card.src} alt={card.alt} caption="Illustration" />
                <div>
                  <span className="font-mono text-[10px] font-bold text-brand-red">
                    STEP {card.step}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-brand-ink">
                    {card.title}
                  </h3>
                  <p className="text-xs text-brand-neutral mt-0.5">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* No team? No problem. */}
          <div className="scroll-reveal rounded-brutal border-3 border-brand-ink bg-brand-cream p-6 sm:p-8 shadow-brutal grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 max-w-[260px] mx-auto w-full">
              <ShowcaseImage
                src="part-find-teammate"
                alt="Illustration of a solo builder connecting with teammates across skills"
                caption="Illustration"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-red">
                TEAM-FINDER ENGINE
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                No team? No problem.
              </h3>
              <p className="text-sm text-brand-neutral max-w-xl">
                Solo builders matched across branches and colleges via our Team-Finder form—forming 59 inter-college squads.
              </p>
              <Button
                href={event.teamFinderUrl || "https://formstuff.in/f/catalyst-hack-2026-p092v"}
                isExternal
                variant="primary"
                size="md"
                className="gap-2"
              >
                TEAM-FINDER FORM
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          7. PARTNERS, CONCISE FAQ, SHARE & CLOSING — Cream + Dark Ink
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-brand-cream border-b-3 border-brand-ink">
        <Container className="space-y-12">
          {/* Supported By & Partner Call */}
          <div className="scroll-reveal space-y-6">
            <div className="text-center space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red">
                SUPPORTED BY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Partners &amp; Collaborators
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {event.sponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="group rounded-brutal border-3 border-brand-ink bg-brand-white p-3.5 w-36 flex flex-col items-center gap-2 shadow-brutal-sm"
                >
                  <div className="relative h-12 w-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                    <Image src={sponsor.logo} alt={sponsor.name} fill className="object-contain" />
                  </div>
                  <span className="font-mono text-[9px] font-bold uppercase text-brand-neutral text-center">
                    {sponsor.category}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
              <ShowcaseImage
                src="sponsors-meeting-full"
                alt="Illustration of an online meeting between event partners and the organizing team"
                caption="Illustration"
              />
              <div className="space-y-4">
                <ShowcaseImage
                  src="sponsors-handshake"
                  alt="Illustration of a collaborative handshake between developers and partners"
                  caption="Illustration"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-brutal border-3 border-brand-ink bg-brand-white p-4 shadow-brutal-sm">
                  <span className="font-display text-sm font-bold text-brand-ink">
                    Sponsor our next flagship sprint
                  </span>
                  <Button href="/partners" variant="dark" size="sm" className="gap-1.5">
                    Become a Partner
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Compact FAQ Accordion + Rules Toggle */}
          <div className="scroll-reveal rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-brand-ink flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-brand-red" />
                Quick FAQs
              </h2>
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-brand-cream px-3 py-1.5 font-mono text-[11px] font-bold uppercase hover:bg-brand-yellow transition-colors"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-brand-red" />
                <span>{showRules ? "Hide Rules" : "Rules & Policy"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {event.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-brutal border-2 border-brand-ink bg-brand-cream/30 overflow-hidden self-start"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-brand-yellow/25 transition-colors"
                    >
                      <span className="font-display text-xs sm:text-sm font-bold text-brand-ink">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-brand-red" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3 pt-1 text-xs text-brand-neutral leading-relaxed border-t border-brand-ink/10 bg-brand-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {showRules && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t-2 border-brand-ink/10">
                <div className="lg:col-span-7 space-y-2">
                  <h3 className="font-display text-sm font-bold text-brand-ink">
                    Official Rules &amp; AI Policy
                  </h3>
                  <ul className="space-y-1.5 text-xs text-brand-neutral">
                    {event.rules.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-5 rounded-brutal border-2 border-red-300 bg-red-50 p-4 space-y-2">
                  <h3 className="font-display text-sm font-bold text-red-900 flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    Grounds for Disqualification
                  </h3>
                  <ul className="space-y-1 text-xs text-red-800 list-disc list-inside">
                    {event.eliminationCriteria.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Share Bar */}
          <EventShareWidget title={event.title} slug={event.slug} />
        </Container>
      </section>

      {/* =====================================================================
          8. CLOSING BAND — Dark Ink
      ===================================================================== */}
      <section className="py-16 sm:py-20 bg-brand-ink text-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <ShowcaseImage
                src="results-celebration-call"
                alt="Illustration of a celebratory virtual team victory video call"
                variant="dark-card"
                caption="Illustration"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-yellow">
                CATALYST HACK 2026 • THANK YOU
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Built by 571+ Innovators Across India.
              </h2>
              <p className="text-sm text-brand-light/75">
                Join the WhatsApp community for certificate updates and upcoming Catalyst Crew sprints.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button href={event.whatsappUrl} isExternal variant="primary" size="md" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  JOIN WHATSAPP
                </Button>
                <Button href="/events" variant="secondary" size="md" className="gap-2">
                  ALL QUESTS
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              {event.contacts && event.contacts.length > 0 && (
                <div className="pt-4 border-t border-white/15 space-y-1.5 text-[11px] font-mono text-brand-light/70">
                  {event.contacts.map((c) => (
                    <div key={c.email} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <strong className="text-white">{c.name}:</strong>
                      <a href={`mailto:${c.email}`} className="hover:text-white inline-flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {c.email}
                      </a>
                      <a href={`tel:${c.phone}`} className="hover:text-white inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
