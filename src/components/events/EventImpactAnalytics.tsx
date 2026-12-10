"use client";

import React, { useState } from "react";
import { EventImpactStats } from "@/data/events";
import {
  BarChart3,
  Globe2,
  GraduationCap,
  Building2,
  Users,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

interface EventImpactAnalyticsProps {
  stats: EventImpactStats;
}

type TabKey = "reach" | "demographics" | "institutions";

export function EventImpactAnalytics({ stats }: EventImpactAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("reach");

  const maxStateCount = Math.max(...stats.topStates.map((s) => s.count), 1);
  const maxSpecCount = Math.max(
    ...stats.academicProfile.topSpecializations.map((s) => s.count),
    1
  );

  return (
    <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 sm:p-8 shadow-brutal space-y-6 text-brand-ink">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-brand-ink/10 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-red mb-1">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>VERIFIED UNSTOP TELEMETRY • 571 REGISTRATIONS</span>
          </div>
          <h3 className="font-display text-2xl font-extrabold text-brand-ink">
            Pan-India Registration Breakdown
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-brutal border-2 border-brand-ink bg-brand-cream p-1">
          <button
            type="button"
            onClick={() => setActiveTab("reach")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-brutal text-xs font-display font-bold uppercase tracking-wider transition-colors ${
              activeTab === "reach" ? "bg-brand-ink text-white" : "text-brand-ink hover:bg-brand-white"
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>Geo &amp; Teams</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("demographics")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-brutal text-xs font-display font-bold uppercase tracking-wider transition-colors ${
              activeTab === "demographics" ? "bg-brand-ink text-white" : "text-brand-ink hover:bg-brand-white"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academics</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("institutions")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-brutal text-xs font-display font-bold uppercase tracking-wider transition-colors ${
              activeTab === "institutions" ? "bg-brand-ink text-white" : "text-brand-ink hover:bg-brand-white"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Colleges &amp; Cities</span>
          </button>
        </div>
      </div>

      {activeTab === "reach" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-bold text-brand-ink flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-brand-red" />
                Top 12 States (of 18 States &amp; UTs)
              </h4>
              <span className="text-[10px] font-mono text-brand-neutral uppercase">Participants</span>
            </div>
            <div className="space-y-2">
              {stats.topStates.map((state) => {
                const widthPct = Math.max(Math.round((state.count / maxStateCount) * 100), 4);
                return (
                  <div key={state.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="font-semibold text-brand-ink">{state.name}</span>
                      <span className="text-brand-red font-bold">{state.count}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-brand-light overflow-hidden">
                      <div className="h-full bg-brand-ink rounded-full" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-brutal border-2 border-brand-ink bg-brand-ink text-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-brand-yellow text-xs font-mono font-bold uppercase">
                <TrendingUp className="h-4 w-4" />
                <span>Registration Momentum</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded bg-white/10 p-2.5">
                  <div className="text-lg font-display font-extrabold text-white">
                    {stats.registrationSummary.completionRate}
                  </div>
                  <div className="text-[10px] font-mono text-brand-light/70">
                    Complete ({stats.registrationSummary.completeRegistrations}/571)
                  </div>
                </div>
                <div className="rounded bg-white/10 p-2.5">
                  <div className="text-lg font-display font-extrabold text-brand-yellow">
                    {stats.registrationSummary.peakSignups} / day
                  </div>
                  <div className="text-[10px] font-mono text-brand-light/70">
                    Peak ({stats.registrationSummary.peakDay})
                  </div>
                </div>
                <div className="rounded bg-white/10 p-2.5">
                  <div className="text-lg font-display font-extrabold text-white">
                    {stats.registrationSummary.interCollegeTeams}
                  </div>
                  <div className="text-[10px] font-mono text-brand-light/70">Inter-College Teams</div>
                </div>
                <div className="rounded bg-white/10 p-2.5">
                  <div className="text-lg font-display font-extrabold text-white">
                    {stats.registrationSummary.fullyCompleteTeams} / {stats.registrationSummary.totalTeams}
                  </div>
                  <div className="text-[10px] font-mono text-brand-light/70">Verified Squads</div>
                </div>
              </div>
            </div>

            <div className="rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-2">
              <h4 className="font-display text-sm font-bold text-brand-ink flex items-center gap-1.5">
                <Users className="h-4 w-4 text-brand-red" />
                Team Size Distribution (199 Teams)
              </h4>
              <div className="space-y-1.5">
                {stats.teamSizeDistribution.map((row) => (
                  <div
                    key={row.size}
                    className="flex items-center justify-between text-xs font-mono border-b border-brand-ink/10 pb-1 last:border-none"
                  >
                    <span>{row.size}</span>
                    <span className="font-bold">{row.teams} teams</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "demographics" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold text-brand-ink">Diversity Split</h4>
                <span className="text-xs font-mono font-bold text-brand-red">
                  {stats.genderSplit.femaleShare} Women
                </span>
              </div>
              <div className="h-3 w-full rounded-full border border-brand-ink overflow-hidden flex">
                <div className="bg-brand-ink h-full" style={{ width: stats.genderSplit.maleShare }} />
                <div className="bg-brand-red h-full" style={{ width: stats.genderSplit.femaleShare }} />
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                <div className="rounded border border-brand-ink/20 bg-brand-white p-2.5">
                  <div className="font-bold">{stats.genderSplit.male} Male ({stats.genderSplit.maleShare})</div>
                  <div className="text-[10px] text-brand-neutral">{stats.genderSplit.maleLeaders} Leaders</div>
                </div>
                <div className="rounded border border-brand-ink/20 bg-brand-white p-2.5">
                  <div className="font-bold text-brand-red">{stats.genderSplit.female} Female ({stats.genderSplit.femaleShare})</div>
                  <div className="text-[10px] text-brand-neutral">{stats.genderSplit.femaleLeaders} Leaders</div>
                </div>
              </div>
            </div>

            <div className="rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-2.5">
              <h4 className="font-display text-sm font-bold text-brand-ink">Degree Mix (571 Students)</h4>
              {stats.academicProfile.courses.map((course) => (
                <div
                  key={course.name}
                  className="flex items-center justify-between text-xs font-mono border-b border-brand-ink/10 pb-1 last:border-none"
                >
                  <span>{course.name}</span>
                  <span className="font-bold">
                    {course.count}
                    {course.share ? ` (${course.share})` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-2.5">
              <h4 className="font-display text-sm font-bold text-brand-ink">Top Specializations</h4>
              {stats.academicProfile.topSpecializations.map((spec) => {
                const pct = Math.max(Math.round((spec.count / maxSpecCount) * 100), 5);
                return (
                  <div key={spec.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span>{spec.name}</span>
                      <span className="text-brand-red font-bold">{spec.count}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-brand-light overflow-hidden">
                      <div className="h-full bg-brand-red rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {stats.academicProfile.graduationYears.map((item) => (
                <div key={item.year} className="rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-2.5 text-center">
                  <div className="font-display text-base font-extrabold">{item.count}</div>
                  <div className="text-[10px] font-mono font-bold text-brand-red">{item.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "institutions" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-2">
            <h4 className="font-display text-sm font-bold text-brand-ink mb-2">
              Top Participating Institutions (160+ Total)
            </h4>
            {stats.topInstitutions.map((inst, idx) => (
              <div
                key={inst.name}
                className="flex items-center justify-between gap-3 rounded border border-brand-ink/15 bg-brand-white px-3 py-1.5 text-xs"
              >
                <span className="truncate font-medium">
                  {idx + 1}. {inst.name}
                </span>
                <span className="shrink-0 font-mono font-bold text-brand-red">{inst.count}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-brutal border-2 border-brand-ink bg-brand-cream/40 p-5 space-y-4">
            <h4 className="font-display text-sm font-bold text-brand-ink">
              Top 15 Cities (96 Cities Total)
            </h4>
            <div className="flex flex-wrap gap-2">
              {stats.topCities.map((city) => (
                <span
                  key={city.name}
                  className="inline-flex items-center gap-1.5 rounded-brutal border border-brand-ink bg-brand-white px-2.5 py-1 text-xs font-mono"
                >
                  <span className="font-bold">{city.name}</span>
                  <span className="text-brand-red font-bold">{city.count}</span>
                </span>
              ))}
            </div>
            <div className="rounded border border-brand-ink/20 bg-brand-white p-3 text-[11px] text-brand-neutral flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Aggregated strictly from 571 verified Unstop registrations.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
