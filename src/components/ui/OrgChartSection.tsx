"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { teamData, TeamMember } from "@/data/team";

function CrewMarqueeCard({ member }: { member: TeamMember }) {
  return (
    <div className="w-[235px] sm:w-[255px] shrink-0 rounded-2xl border border-brand-ink/10 bg-brand-white shadow-[0_8px_24px_rgba(17,17,17,0.05)] hover:shadow-[0_16px_34px_rgba(17,17,17,0.09)] hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col">
      <div className="relative h-60 w-full bg-brand-cream border-b border-brand-ink/10 overflow-hidden">
        <Image
          src={member.avatar}
          alt={member.name}
          fill
          sizes="255px"
          style={{ objectPosition: member.objectPosition || "center top" }}
          className="object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full border border-brand-ink/12 bg-brand-white/95 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-display font-bold uppercase tracking-wider text-brand-ink shadow-sm">
          {member.level === "founder"
            ? "Founder"
            : member.level === "co-founder"
            ? "Co-Founder"
            : "Core Crew"}
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-base font-extrabold text-brand-ink leading-snug">
            {member.name}
          </h3>
          <p className="text-xs font-sans text-brand-neutral mt-0.5 line-clamp-1">
            {member.role}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Minimal pure-CSS infinite marquee showcase for Catalyst Crew leadership & core team.
 */
export function OrgChartSection() {
  return (
    <section className="py-20 sm:py-24 bg-brand-cream relative overflow-hidden border-b border-brand-ink/10">
      <Container className="relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center rounded-full border border-brand-ink/12 bg-brand-white px-4 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red mb-4 shadow-sm">
            Flat Leadership
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
            The <span className="text-brand-red">Crew</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-neutral max-w-xl mx-auto font-sans leading-relaxed">
            Built by student engineers, designers, and organizers who ship first.
          </p>
        </div>
      </Container>

      {/* Lightweight Infinite Marquee (pauses on hover) */}
      <div className="relative z-10 w-full overflow-hidden py-3">
        <div className="flex items-stretch gap-5 sm:gap-6 px-4 animate-marquee-slow w-max">
          {[...teamData, ...teamData].map((member, index) => (
            <CrewMarqueeCard key={`${member.name}-${index}`} member={member} />
          ))}
        </div>
      </div>

      <Container className="relative z-10">
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-ink/12 bg-brand-white px-4 py-2 text-xs font-display font-bold uppercase tracking-wider text-brand-ink shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {teamData.length} Core Builders
          </div>
          <Link
            href="/crew"
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-brand-ink hover:text-brand-red transition-colors"
          >
            Meet the full team <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
