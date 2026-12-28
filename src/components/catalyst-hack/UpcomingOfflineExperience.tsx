"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import { Event } from "@/data/events";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { useThemeMediaPreferences } from "./useThemeMediaPreferences";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  ShieldAlert,
  AlertTriangle,
  Mail,
  Phone,
  Check,
  Sparkles,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Lock,
  Layers,
  FileDown,
  Flame,
  ArrowUpRight,
} from "lucide-react";

interface UpcomingOfflineExperienceProps {
  event: Event;
}

const MANIFESTO_WORDS =
  "From कल्पना to Creation. Present your idea in Round 1, unlock mentorship and a surprise Feature Unlock in Round 2, and build live in the 24-hour Build Storm.".split(
    " "
  );

const ACCENT_WORDS = new Set(["कल्पना", "creation.", "feature", "unlock", "24-hour", "build", "storm."]);

function ManifestoWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const isAccent = ACCENT_WORDS.has(word.toLowerCase());

  return (
    <span className="inline-block mr-[0.28em] mt-[0.12em]">
      <motion.span
        style={{ opacity }}
        className={isAccent ? "text-brand-red" : "text-brand-ink"}
      >
        {word}
      </motion.span>
    </span>
  );
}

const TICKET_HOVER_COLORS = [
  "hover:bg-brand-yellow",
  "hover:bg-brand-mint",
  "hover:bg-brand-peach",
  "hover:bg-brand-lavender",
];

const RUBRIC_THEMES = [
  { bg: "bg-brand-ink text-white", sub: "text-brand-light/75", badge: "bg-brand-red text-white" },
  { bg: "bg-brand-white text-brand-ink", sub: "text-brand-neutral", badge: "bg-brand-yellow text-brand-ink" },
  { bg: "bg-brand-red text-white", sub: "text-white/85", badge: "bg-brand-ink text-white" },
];

const RUBRIC_ROTATIONS = [-3, 2, -2, 3, -2, 2, -3, 2];

export function UpcomingOfflineExperience({ event }: UpcomingOfflineExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const rubricOuterRef = useRef<HTMLDivElement>(null);
  const rubricInnerRef = useRef<HTMLDivElement>(null);

  const [hoveredStatement, setHoveredStatement] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showRules, setShowRules] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [typedCmd, setTypedCmd] = useState("");
  const [dragConstraints, setDragConstraints] = useState({ left: -900, right: 0 });

  const { reducedMotion } = useThemeMediaPreferences();

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 85%", "end 55%"],
  });

  // Typewriter for final Implosion CTA
  useEffect(() => {
    const full = "> return aarambh.online(2027);";
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (i <= full.length) {
        setTypedCmd(full.slice(0, i));
        i++;
        timer = setTimeout(tick, 75);
      } else {
        timer = setTimeout(() => {
          i = 0;
          tick();
        }, 4500);
      }
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);

  // Drag bounds for rubric deck
  useEffect(() => {
    const updateBounds = () => {
      if (rubricOuterRef.current && rubricInnerRef.current) {
        const diff = rubricInnerRef.current.scrollWidth - rubricOuterRef.current.offsetWidth;
        setDragConstraints({ left: diff > 0 ? -(diff + 48) : 0, right: 0 });
      }
    };
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  // GSAP ScrollTrigger staggered card & bento reveals
  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const grids = rootRef.current?.querySelectorAll(".stagger-grid");
      grids?.forEach((grid) => {
        const items = grid.querySelectorAll(".stagger-item");
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 82%",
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
      {/* Slim Top Navigation Bar */}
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
              <span className="font-bold text-brand-red">100% ONLINE • 10–12 FEB 2027</span>
            </div>
          </div>
        </Container>
      </div>

      {/* =====================================================================
          1. HERO — Brutalist Window Frame + Magnetic CTAs + 4-Stat Strip
      ===================================================================== */}
      <section className="relative bg-brand-ink text-white py-14 sm:py-20 border-b-3 border-brand-ink overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

        <Container className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-brutal border-2 border-brand-light/30 bg-brand-soft px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-[3px_3px_0_0_rgba(216,58,53,0.45)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-brand-yellow">100% ONLINE</span>
                <span className="text-white/30">•</span>
                <span className="text-emerald-400">3 ROUNDS • TEAM 2–4</span>
              </div>

              <div className="space-y-4">
                <h1 className="sr-only">{event.title}</h1>
                <img
                  src="/aarambh-logo.png"
                  alt="आrambh — Official Wordmark"
                  width={1812}
                  height={391}
                  className="w-full max-w-[420px] sm:max-w-[500px] h-auto object-contain select-none"
                />
                <div className="inline-block rounded-brutal border-3 border-brand-ink bg-brand-yellow px-3.5 py-1 font-display text-base sm:text-xl font-extrabold text-brand-ink -rotate-1 shadow-brutal-sm">
                  From कल्पना to Creation • Think. Adapt. Build.
                </div>
              </div>

              <p className="text-sm sm:text-base text-brand-light/80 max-w-lg leading-relaxed font-sans">
                {event.shortBlurb || event.description}
              </p>

              {/* Magnetic CTAs matching Homepage */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagneticWrapper>
                  <Button href={event.registrationUrl} isExternal variant="primary" size="lg" className="gap-2">
                    <Flame className="h-4 w-4" />
                    REGISTER ON UNSTOP
                  </Button>
                </MagneticWrapper>

                <MagneticWrapper>
                  <Button href={event.whatsappUrl} isExternal variant="secondary" size="lg" className="gap-2">
                    <MessageCircle className="h-4 w-4" />
                    WHATSAPP UPDATES
                  </Button>
                </MagneticWrapper>
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs font-mono text-brand-light/85">
                <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-red" />
                  10–12 Feb 2027 (Proposed)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-red" />
                  100% Online (Pan-India)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-brutal border border-white/15 bg-brand-soft px-3 py-1.5">
                  <Users className="h-3.5 w-3.5 text-brand-yellow" />
                  Team Size: 2–4
                </span>
              </div>
            </div>

            {/* Right Column: Neo-Brutalist Window Card (matching HeroEventCarousel) */}
            <div className="lg:col-span-6">
              <div className="rounded-brutal border-3 border-brand-ink bg-brand-white shadow-brutal-xl overflow-hidden text-brand-ink">
                <div className="flex items-center justify-between px-4 py-2.5 border-b-3 border-brand-ink bg-brand-yellow">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-red inline-block" />
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-mint inline-block" />
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-ink bg-brand-lavender inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-brutal border-2 border-brand-ink bg-brand-white text-[10px] font-display font-bold tracking-widest uppercase">
                    <Flame className="h-3 w-3 text-brand-red" />
                    <span>AARAMBH // ONLINE</span>
                  </div>
                  <span className="font-mono text-[10px] font-bold">24H_ONLINE</span>
                </div>

                <div className="p-4 sm:p-5 bg-brand-cream space-y-3">
                  <div className="relative aspect-[3/4] max-h-[440px] mx-auto w-full overflow-hidden rounded-brutal border-2 border-brand-ink bg-[#F4EFE6]">
                    <img
                      src={event.image}
                      alt="Official आRAMBH 2027 poster — From कल्पना to Creation"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                    <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                      <div className="font-display font-black text-base">3 ROUNDS</div>
                      <div className="text-[9px] uppercase text-brand-neutral">R1 Free • R2 ₹49</div>
                    </div>
                    <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                      <div className="font-display font-black text-base text-brand-red">5 TRACKS</div>
                      <div className="text-[9px] uppercase text-brand-neutral">Pick One</div>
                    </div>
                    <div className="rounded-brutal border-2 border-brand-ink bg-brand-white py-2">
                      <div className="font-display font-black text-base">24 HRS</div>
                      <div className="text-[9px] uppercase text-brand-neutral">Build Storm</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Scale Bar */}
          <div className="stagger-grid pt-6 border-t-2 border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { val: "100%", lbl: "Online / Pan-India", color: "text-white" },
              { val: "2–4", lbl: "Team Size (No Solo)", color: "text-brand-yellow" },
              { val: "FREE", lbl: "Round 1 Entry", color: "text-brand-red" },
              { val: "24 HRS", lbl: "Round 3 Finale", color: "text-emerald-400" },
            ].map((s) => (
              <div
                key={s.lbl}
                className="stagger-item rounded-brutal border-2 border-white/15 bg-brand-soft/65 p-4 sm:p-5"
              >
                <div className={`font-display text-2xl sm:text-3xl font-extrabold ${s.color}`}>
                  {s.val}
                </div>
                <div className="text-[11px] font-display font-bold uppercase tracking-wider text-brand-light/55 mt-1">
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          2. SCROLL-TRIGGERED WORD-BY-WORD MANIFESTO (BrandPromiseSection style)
      ===================================================================== */}
      <section
        ref={manifestoRef}
        className="py-24 sm:py-36 bg-brand-white border-b-3 border-brand-ink relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />
        <Container className="relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-yellow px-3.5 py-1 text-xs font-display font-bold uppercase tracking-widest text-brand-ink mb-8 shadow-brutal-sm -rotate-1">
              01 // One Hackathon. One Shot.
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight">
              {MANIFESTO_WORDS.map((word, i) => {
                const start = i / MANIFESTO_WORDS.length;
                const end = start + 1 / MANIFESTO_WORDS.length;
                return (
                  <ManifestoWord
                    key={`${word}-${i}`}
                    word={word}
                    progress={manifestoProgress}
                    range={[start, end]}
                  />
                );
              })}
            </h2>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          3. HOVER-REACTIVE 3 PROBLEM STATEMENTS (ChoosePathSection style)
      ===================================================================== */}
      <section className="relative py-20 sm:py-24 bg-brand-cream border-b-3 border-brand-ink overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <Container className="relative z-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-mint px-3.5 py-1 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm -rotate-1">
                02 // Official Tracks
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-brand-ink tracking-tight uppercase">
                Five Tracks.{" "}
                <span className="bg-brand-red text-white px-3 border-3 border-brand-ink inline-block rotate-1">
                  Pick One.
                </span>
              </h2>
            </div>
            <p className="text-sm text-brand-neutral max-w-sm border-l-4 border-brand-ink pl-4">
              Select exactly one official track for Round 1 and retain it through the Build Storm finale.
            </p>
          </div>

          <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {event.themes.map((item, idx) => {
              const isActive = hoveredStatement === idx;
              return (
                <div
                  key={item.title}
                  onMouseEnter={() => setHoveredStatement(idx)}
                  className={`stagger-item relative flex flex-col justify-between rounded-brutal border-3 border-brand-ink p-7 sm:p-8 transition-all duration-200 ${
                    isActive
                      ? "bg-brand-white shadow-brutal-lg -translate-y-1.5"
                      : "bg-brand-cream/70 shadow-brutal-sm"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-brutal border-2 border-brand-ink transition-colors ${
                          isActive ? "bg-brand-yellow text-brand-ink" : "bg-brand-white text-brand-ink"
                        }`}
                      >
                        <Lock className="h-5 w-5" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-brutal border-2 border-brand-ink text-[10px] font-display font-bold uppercase tracking-wider ${
                          isActive ? "bg-brand-red text-white" : "bg-brand-white text-brand-ink"
                        }`}
                      >
                        TRACK 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-brand-ink">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-neutral leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t-2 border-brand-ink/10 flex flex-wrap gap-1.5">
                    {item.focusAreas?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-brutal border border-brand-ink/40 bg-brand-cream px-2.5 py-1 font-mono text-[10px] font-bold text-brand-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================================
          4. RUN-OF-SHOW TICKET ROWS + ON-SITE DECK & DELIVERABLES (EventTicketsSection style)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-brand-white border-b-3 border-brand-ink relative overflow-hidden">
        <Container className="space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-peach px-3.5 py-1 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm -rotate-1">
                03 // 3-Round Competition Journey
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-brand-ink tracking-tight uppercase">
                How It <span className="text-brand-red">Unfolds</span>
              </h2>
            </div>
            <p className="font-mono text-xs text-brand-neutral">
              Unstop Reg → Idea Arena (Free) → Unlock Chamber (₹49) → Build Storm (24h Finale)
            </p>
          </div>

          <div className="stagger-grid space-y-4">
            {event.timeline.map((step, idx) => {
              const hoverBg = TICKET_HOVER_COLORS[idx % TICKET_HOVER_COLORS.length];
              return (
                <div
                  key={step.phase}
                  className={`stagger-item group relative overflow-hidden rounded-brutal border-3 border-brand-ink bg-brand-white shadow-brutal transition-colors duration-200 flex flex-col md:flex-row ${hoverBg}`}
                >
                  {/* Left Perforated Number Block */}
                  <div className="md:w-52 border-b-3 md:border-b-0 md:border-r-3 border-brand-ink bg-brand-cream group-hover:bg-brand-ink group-hover:text-white p-5 flex flex-row md:flex-col justify-between items-center md:items-start transition-colors">
                    <div className="font-display text-4xl font-black leading-none">
                      0{idx + 1}
                    </div>
                    <span className="rounded-brutal border-2 border-brand-ink bg-brand-white text-brand-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase mt-0 md:mt-3">
                      {step.date}
                    </span>
                  </div>

                  {/* Right Content with subtle giant watermark on hover */}
                  <div className="relative flex-1 p-5 sm:p-6 flex items-center justify-between gap-4">
                    <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 font-display text-6xl font-black uppercase text-brand-ink/5 opacity-0 group-hover:opacity-100 transition-opacity select-none hidden lg:block">
                      STAGE 0{idx + 1}
                    </div>
                    <div className="relative z-10 space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-brand-ink">
                        {step.phase}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-ink/80 max-w-2xl">
                        {step.description}
                      </p>
                    </div>
                    <ArrowUpRight className="relative z-10 h-6 w-6 text-brand-ink shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live PPT + Mandatory Deliverables Bento */}
          <div className="stagger-grid grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="stagger-item lg:col-span-7 rounded-brutal border-3 border-brand-ink bg-brand-cream p-6 sm:p-7 shadow-brutal space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-extrabold text-brand-ink flex items-center gap-2">
                  <Layers className="h-5 w-5 text-brand-red" />
                  Round 1 Idea Arena — 6–8 Slide Deck
                </h3>
                <span className="rounded-brutal border-2 border-brand-ink bg-brand-yellow px-2.5 py-0.5 font-mono text-[10px] font-bold">
                  8 SLIDES
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {event.pptStructure.map((slide) => (
                  <div
                    key={slide.slideNumber}
                    className="rounded-brutal border-2 border-brand-ink bg-brand-white p-3.5 space-y-1"
                  >
                    <span className="font-mono text-[10px] font-bold text-brand-red">
                      SLIDE 0{slide.slideNumber}
                    </span>
                    <div className="font-display text-xs font-bold text-brand-ink">
                      {slide.title}
                    </div>
                    <p className="text-[11px] text-brand-neutral leading-snug">
                      {slide.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="stagger-item lg:col-span-5 rounded-brutal border-3 border-brand-ink bg-brand-ink text-white p-6 sm:p-7 shadow-brutal space-y-4">
              <h3 className="font-display text-xl font-extrabold text-brand-yellow">
                What Every Team Delivers
              </h3>
              <ul className="space-y-3 text-xs font-mono text-brand-light/90">
                {(event.finalDeliverables || []).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================================
          5. DRAGGABLE TILTED 100-MARK RUBRIC DECK (TestimonialSlider style)
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-brand-cream border-b-3 border-brand-ink overflow-hidden">
        <Container className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-brutal border-2 border-brand-ink bg-brand-yellow px-4 py-1 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm">
                04 // Drag to Inspect Criteria
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
                100-Mark{" "}
                <span className="bg-brand-red text-white px-2.5 inline-block border-3 border-brand-ink -rotate-1">
                  Merit Rubric
                </span>
              </h2>
            </div>

            {event.tieBreakOrder && (
              <div className="rounded-brutal border-2 border-brand-ink bg-brand-white px-4 py-2 font-mono text-[11px] shadow-brutal-sm">
                <strong className="text-brand-red">Tie-Break:</strong>{" "}
                {event.tieBreakOrder.join(" → ")}
              </div>
            )}
          </div>
        </Container>

        {/* Horizontal Draggable Tilted Card Deck */}
        <div ref={rubricOuterRef} className="relative w-full mt-8 pb-8 overflow-hidden">
          <motion.div
            ref={rubricInnerRef}
            drag="x"
            dragConstraints={dragConstraints}
            dragElastic={0.1}
            dragTransition={{ bounceStiffness: 500, bounceDamping: 22 }}
            className="flex gap-2 w-max items-center py-8 px-6 sm:px-12 md:px-20 cursor-grab active:cursor-grabbing"
          >
            {event.judgingCriteria.map((c, idx) => {
              const theme = RUBRIC_THEMES[idx % RUBRIC_THEMES.length];
              const rot = RUBRIC_ROTATIONS[idx % RUBRIC_ROTATIONS.length];
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 24, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: rot }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`relative shrink-0 select-none w-[260px] sm:w-[290px] min-h-[240px] rounded-[24px] border-3 border-brand-ink p-7 shadow-brutal flex flex-col justify-between ${theme.bg}`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-brutal border-2 border-brand-ink px-2.5 py-0.5 font-mono text-xs font-extrabold ${theme.badge}`}
                    >
                      {c.weight}
                    </span>
                    <span className="font-mono text-[10px] opacity-60">0{idx + 1}/08</span>
                  </div>
                  <div className="space-y-2 pt-4">
                    <h3 className="font-display text-xl font-extrabold leading-tight">
                      {c.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${theme.sub}`}>{c.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          6. SPONSOR PACKAGES & QUICK FAQS — White Surface
      ===================================================================== */}
      <section className="py-20 sm:py-24 bg-brand-white border-b-3 border-brand-ink">
        <Container className="space-y-14">
          {event.sponsorPackages && event.sponsorPackages.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block rounded-brutal border-2 border-brand-ink bg-brand-yellow px-3.5 py-1 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm">
                    05 // Partner Packages
                  </span>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
                    Four Ways to Partner.
                  </h2>
                </div>
                {event.brochureUrl && (
                  <Button href={event.brochureUrl} isExternal variant="dark" size="md" className="gap-2">
                    <FileDown className="h-4 w-4" />
                    DOWNLOAD BROCHURE (PDF)
                  </Button>
                )}
              </div>

              <div className="stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {event.sponsorPackages.map((pkg) => (
                  <div
                    key={pkg.tier}
                    className={`stagger-item rounded-brutal brutal-card border-3 border-brand-ink p-6 flex flex-col justify-between gap-5 shadow-brutal ${
                      pkg.featured ? "bg-brand-ink text-white" : "bg-brand-cream/40 text-brand-ink"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                            pkg.featured ? "text-brand-yellow" : "text-brand-red"
                          }`}
                        >
                          {pkg.tier}
                        </span>
                        <span className="font-mono text-[10px] opacity-70">{pkg.type}</span>
                      </div>
                      <div className="font-display text-3xl font-black">{pkg.price}</div>
                      <ul
                        className={`space-y-2 text-xs pt-3 border-t ${
                          pkg.featured
                            ? "border-white/15 text-brand-light/85"
                            : "border-brand-ink/15 text-brand-neutral"
                        }`}
                      >
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                pkg.featured ? "text-brand-yellow" : "text-brand-red"
                              }`}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      href="/partners"
                      variant={pkg.featured ? "primary" : "outline"}
                      size="sm"
                      className="w-full justify-center gap-1.5"
                    >
                      <span>Partner Inquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>

              {event.sponsorKeyDates && (
                <div className="stagger-grid grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {event.sponsorKeyDates.map((kd) => (
                    <div
                      key={kd.label}
                      className="stagger-item rounded-brutal border-2 border-brand-ink bg-brand-cream p-3.5 text-center shadow-brutal-sm"
                    >
                      <div className="font-mono text-[10px] font-bold uppercase text-brand-red">
                        {kd.label}
                      </div>
                      <div className="font-display text-sm font-extrabold text-brand-ink mt-0.5">
                        {kd.date}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Compact FAQ Accordion + Rules Toggle */}
          <div className="rounded-brutal border-3 border-brand-ink bg-brand-cream/40 p-6 sm:p-8 shadow-brutal space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-brand-ink flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-brand-red" />
                Quick FAQs
              </h2>
              <button
                type="button"
                onClick={() => setShowRules((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-brand-white px-3 py-1.5 font-mono text-[11px] font-bold uppercase hover:bg-brand-yellow transition-colors"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-brand-red" />
                <span>{showRules ? "Hide Rules" : "Rules & AI Policy"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {event.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-brutal border-2 border-brand-ink bg-brand-white overflow-hidden self-start"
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
                      <div className="px-4 pb-3 pt-1 text-xs text-brand-neutral leading-relaxed border-t border-brand-ink/10">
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
                    Rules &amp; AI Disclosure Policy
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
                    Disqualification Policy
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
        </Container>
      </section>

      {/* =====================================================================
          7. IMPLOSION FINALE CTA (ImplosionCTA.tsx style)
      ===================================================================== */}
      <section className="relative py-28 sm:py-36 bg-[#050505] overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-grid-dark opacity-[0.15] origin-center pointer-events-none"
          animate={{
            scale: ctaHovered ? 0.85 : 1,
            opacity: ctaHovered ? 0.04 : 0.15,
            rotate: ctaHovered ? 18 : 0,
          }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-[520px] h-[520px] shrink-0 border border-brand-red/30 rounded-full"
            animate={{ scale: ctaHovered ? 0.2 : 1, opacity: ctaHovered ? 0 : 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-[820px] h-[820px] shrink-0 border border-brand-red/10 rounded-full"
            animate={{ scale: ctaHovered ? 0.2 : 1, opacity: ctaHovered ? 0 : 1 }}
            transition={{ duration: 0.7 }}
          />
        </div>

        <Container className="relative z-10 text-center space-y-8">
          <div className="h-6 font-mono text-brand-red text-sm tracking-widest font-bold">
            {typedCmd}
            <span className="animate-pulse">_</span>
          </div>

          <img
            src="/aarambh-logo.png"
            alt="आrambh"
            width={1812}
            height={391}
            className="w-[180px] sm:w-[230px] h-auto object-contain mx-auto opacity-95 select-none"
          />

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight">
            Ready for आRAMBH?
          </h2>

          <p className="text-sm sm:text-base text-brand-light/70 max-w-lg mx-auto">
            From कल्पना to Creation — 100% online. Form a 2–4 member team and register on Unstop today.
          </p>

          <div className="flex justify-center">
            <motion.div
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              className="inline-block"
            >
              <Button
                href={event.registrationUrl}
                isExternal
                size="lg"
                className="group relative overflow-hidden bg-brand-red text-white px-10 py-6 text-base rounded-brutal border-3 border-brand-ink shadow-brutal-xl"
              >
                <div className="absolute inset-0 bg-brand-ink translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 flex items-center font-display font-extrabold tracking-widest uppercase">
                  REGISTER ON UNSTOP
                  <ArrowRight className="ml-3 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Button>
            </motion.div>
          </div>

          {event.contacts && event.contacts.length > 0 && (
            <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-brand-light/65">
              {event.contacts.map((c) => (
                <span key={c.email} className="inline-flex flex-wrap items-center gap-3">
                  <strong className="text-white">{c.name}:</strong>
                  <a href={`mailto:${c.email}`} className="hover:text-white inline-flex items-center gap-1">
                    <Mail className="h-3 w-3" /> {c.email}
                  </a>
                  <a href={`tel:${c.phone}`} className="hover:text-white inline-flex items-center gap-1">
                    <Phone className="h-3 w-3" /> {c.phone}
                  </a>
                </span>
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
