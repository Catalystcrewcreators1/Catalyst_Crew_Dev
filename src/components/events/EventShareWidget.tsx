"use client";

import React, { useState } from "react";
import { Share2, Copy, Check, MessageCircle, ExternalLink } from "lucide-react";

interface EventShareWidgetProps {
  title: string;
  slug: string;
}

export function EventShareWidget({ title, slug }: EventShareWidgetProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://www.catalystxcrew.in/events/${slug}`;
  const shareText = `Catalyst Hack 2026: 571+ innovators, 199 teams, 165 colleges, 96 cities & 18 states/UTs came together for a 10-hour live online build sprint.\n\nExplore the full recap: ${shareUrl}\n\n#CatalystHack2026 #CatalystCrew #IdeateBuildImpact`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const twitterShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `Catalyst Hack 2026 by @catalystxcrew: 571+ innovators, 199 teams, 165 colleges & 96 cities in a 10-hour online build sprint! #CatalystHack2026 #IdeateBuildImpact`
  )}&url=${encodeURIComponent(shareUrl)}`;
  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="rounded-brutal border-3 border-brand-ink bg-brand-yellow p-6 sm:p-7 shadow-brutal flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <div className="space-y-1">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-red">
          SHARE THE RECAP
        </div>
        <h3 className="font-display text-xl font-extrabold text-brand-ink">
          Built or followed {title}? Share the milestone.
        </h3>
        <p className="text-xs text-brand-ink/80">
          Copy the recap caption or share directly on WhatsApp, LinkedIn, and X.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-brand-ink text-white px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm hover:bg-brand-red transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied!" : "Copy Recap"}</span>
        </button>

        <a
          href={whatsappShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-[#25D366] text-brand-ink px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm hover:brightness-95 transition-all"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>

        <a
          href={linkedinShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-brand-white text-brand-ink px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm hover:bg-brand-cream transition-colors"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>LinkedIn</span>
        </a>

        <a
          href={twitterShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-brutal border-2 border-brand-ink bg-brand-white text-brand-ink px-4 py-2 text-xs font-display font-bold uppercase tracking-wider shadow-brutal-sm hover:bg-brand-cream transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Post on X</span>
        </a>
      </div>
    </div>
  );
}
