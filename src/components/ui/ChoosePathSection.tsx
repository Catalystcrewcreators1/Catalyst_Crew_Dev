"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Code, Trophy, Briefcase } from "lucide-react";
import { Container } from "@/components/ui/Container";

const paths = [
  {
    role: "Builder",
    subtitle: "Learn. Code. Ship.",
    desc: "Master modern engineering stacks, build real systems, and collaborate on open-source software.",
    ctaText: "Join Community",
    ctaHref: "/community",
    icon: Code,
    badge: "Learn & Build",
    illustration: "/images/catalyst-hack-2026/r1-idea-spark-960.webp",
    aspectClass: "aspect-[16/10]",
  },
  {
    role: "Competitor",
    subtitle: "Hackathons & Bounties.",
    desc: "Pressure-test architecture in 24-hour build sprints, ship live demos, and compete for real prize pools.",
    ctaText: "Explore Quests",
    ctaHref: "/events",
    icon: Trophy,
    badge: "Compete & Win",
    illustration: "/catalyst-hack-offline.png",
    aspectClass: "aspect-[16/10]",
  },
  {
    role: "Partner",
    subtitle: "Sponsor & Hire Talent.",
    desc: "Reach 571+ active builders across 165+ colleges with custom hackathon tracks and product challenges.",
    ctaText: "Partner With Us",
    ctaHref: "/partners",
    icon: Briefcase,
    badge: "Sponsor & Hire",
    illustration: "/images/catalyst-hack-2026/india-network-960.webp",
    aspectClass: "aspect-[16/10]",
  },
];

export function ChoosePathSection() {
  return (
    <section className="relative py-20 sm:py-24 bg-brand-cream border-b border-brand-ink/10 overflow-hidden">
      <Container className="relative z-10">
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center rounded-full border border-brand-ink/12 bg-brand-white px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red shadow-sm">
            Your Starting Point
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-ink">
            Choose Your Path
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-neutral font-sans leading-relaxed">
            Whether you are shipping code, competing online in 24-hour sprints, or partnering with emerging student talent, pick the lane built for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {paths.map((path) => (
            <div
              key={path.role}
              className="group flex flex-col justify-between rounded-2xl border border-brand-ink/10 bg-brand-white p-5 sm:p-6 shadow-[0_10px_30px_rgba(17,17,17,0.05)] hover:shadow-[0_18px_40px_rgba(17,17,17,0.1)] hover:-translate-y-1 transition-all duration-200"
            >
              <div>
                {/* Crisp native-color graphical illustration */}
                <div className="relative rounded-xl overflow-hidden bg-brand-cream/70 border border-brand-ink/8 mb-5">
                  <div className={`relative w-full ${path.aspectClass} overflow-hidden`}>
                    <img
                      src={path.illustration}
                      alt={path.role}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-brand-white/95 backdrop-blur-sm border border-brand-ink/10 px-3 py-1 text-[10px] font-display font-bold uppercase tracking-wider text-brand-ink shadow-sm">
                    <path.icon className="h-3 w-3 text-brand-red" />
                    {path.badge}
                  </span>
                </div>

                <div className="px-1">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-ink">
                    {path.role}
                  </h3>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-red mt-1">
                    {path.subtitle}
                  </div>
                  <p className="mt-3 text-sm text-brand-neutral leading-relaxed font-sans">
                    {path.desc}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-ink/10 px-1">
                <Link
                  href={path.ctaHref}
                  className="inline-flex items-center justify-between w-full rounded-xl bg-brand-cream hover:bg-brand-ink text-brand-ink hover:text-white px-4 py-3 text-xs font-display font-bold tracking-wide uppercase transition-colors"
                >
                  <span>{path.ctaText}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
