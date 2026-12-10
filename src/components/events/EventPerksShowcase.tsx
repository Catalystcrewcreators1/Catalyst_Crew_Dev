import React from "react";
import { EventPerk } from "@/data/events";
import {
  Trophy,
  Cloud,
  Users,
  Award,
  Globe,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const ICON_MAP = {
  trophy: Trophy,
  cloud: Cloud,
  mentors: Users,
  certificate: Award,
  network: Globe,
  rocket: Rocket,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

interface EventPerksShowcaseProps {
  perks: EventPerk[];
}

export function EventPerksShowcase({ perks }: EventPerksShowcaseProps) {
  if (!perks || perks.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {perks.map((perk) => {
        const IconComponent = ICON_MAP[perk.iconKey] || Sparkles;
        return (
          <div
            key={perk.title}
            className="group rounded-brutal brutal-card border-3 border-brand-ink bg-brand-white p-5 flex flex-col justify-between gap-4 shadow-brutal-sm"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-brutal border-2 border-brand-ink bg-brand-yellow text-brand-ink group-hover:bg-brand-red group-hover:text-white transition-colors">
                  <IconComponent className="h-4 w-4" />
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-neutral">
                  {perk.badge}
                </span>
              </div>

              <h3 className="font-display text-base font-extrabold text-brand-ink leading-snug">
                {perk.title}
              </h3>
              <p className="text-xs text-brand-neutral leading-relaxed line-clamp-3">
                {perk.description}
              </p>
            </div>

            <div className="pt-2.5 border-t-2 border-brand-ink/10 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-red">
              {perk.highlight}
            </div>
          </div>
        );
      })}
    </div>
  );
}
