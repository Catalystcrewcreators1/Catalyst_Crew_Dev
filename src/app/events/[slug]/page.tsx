import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { eventsData } from "@/data/events";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EventInteractiveShowcase } from "@/components/events/EventInteractiveShowcase";
import { EventShareWidget } from "@/components/events/EventShareWidget";
import { CatalystHackExperience } from "@/components/catalyst-hack/CatalystHackExperience";
import { UpcomingOfflineExperience } from "@/components/catalyst-hack/UpcomingOfflineExperience";
import {
  Calendar,
  MapPin,
  Users,
  ArrowLeft,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Building2,
  Mail,
  Phone,
  GraduationCap,
  Trophy,
} from "lucide-react";

interface EventDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return eventsData.map((event) => ({
    slug: event.slug,
  }));
}

export function generateMetadata({ params }: EventDetailPageProps): Metadata {
  const event = eventsData.find((e) => e.slug === params.slug);
  if (!event) return { title: "Quest Not Found" };

  return {
    title: `${event.title} — Official Hackathon | Catalyst Crew`,
    description: event.shortBlurb || event.description,
    openGraph: {
      title: event.title,
      description: event.shortBlurb || event.description,
      images: [{ url: event.image }],
    },
  };
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  const event = eventsData.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  if (event.slug === "catalyst-hack-2026") {
    return (
      <>
        <link
          rel="preload"
          as="image"
          href="/images/catalyst-hack-2026/hero-main-1280.webp"
        />
        <CatalystHackExperience event={event} />
      </>
    );
  }

  if (event.slug === "aarambh-2027") {
    return <UpcomingOfflineExperience event={event} />;
  }

  const isEnded = event.status === "ended";
  const statusBadgeVariant =
    event.status === "live"
      ? "live"
      : event.status === "upcoming"
      ? "upcoming"
      : "dark";

  const statusText =
    event.statusLabel ||
    (event.status === "live"
      ? "REGISTRATIONS OPEN"
      : event.status === "upcoming"
      ? "UPCOMING QUEST"
      : "2026 EDITION • CONCLUDED");

  return (
    <div className="flex flex-col min-h-screen bg-brand-cream">
      {/* Top Back Navigation Bar */}
      <div className="border-b border-brand-light bg-brand-white py-3">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider text-brand-neutral hover:text-brand-ink transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Quests
            </Link>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-brand-neutral/80">Organizer:</span>
              <div className="relative h-6 w-28">
                <Image
                  src="/catalyst-crew-logo.png"
                  alt="Catalyst Crew Dev Community"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Compact, High-Impact Hero Section */}
      <section className="bg-brand-ink text-white py-10 sm:py-14 border-b-3 border-brand-ink relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 bg-grid-dark pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-brand-red/15 blur-3xl rounded-full pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Headline, Pitch, Stats & CTAs */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={statusBadgeVariant}>{statusText}</Badge>
                <span className="text-xs font-mono text-amber-400 font-semibold">
                  {event.tagline}
                </span>
                <span className="text-brand-light/40">•</span>
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  CatalystCrew × Posterwa × AWS SBG PSIT
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06]">
                {event.title}
              </h1>

              {event.heroSubline && (
                <p className="font-display text-lg sm:text-xl font-bold text-brand-yellow">
                  {event.heroSubline}
                </p>
              )}

              <p className="text-sm sm:text-base text-brand-light/85 font-sans leading-relaxed max-w-2xl">
                {event.shortBlurb || event.description}
              </p>

              {/* Key Specs Pills */}
              <div className="flex flex-wrap gap-2 text-xs font-mono text-brand-light/90">
                <div className="flex items-center gap-1.5 bg-brand-soft px-3 py-1.5 rounded-brutal border border-white/10">
                  <Calendar className="h-3.5 w-3.5 text-brand-red" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-brand-soft px-3 py-1.5 rounded-brutal border border-white/10">
                  <MapPin className="h-3.5 w-3.5 text-brand-red" />
                  <span>{event.mode} • Pan-India</span>
                </div>
                <div className="flex items-center gap-1.5 bg-brand-soft px-3 py-1.5 rounded-brutal border border-white/10">
                  <Users className="h-3.5 w-3.5 text-brand-red" />
                  <span>{event.teamSize}</span>
                </div>
                {event.institutionalHost && (
                  <div className="flex items-center gap-1.5 bg-brand-soft px-3 py-1.5 rounded-brutal border border-white/10">
                    <GraduationCap className="h-3.5 w-3.5 text-amber-400" />
                    <span>{event.institutionalHost}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Button
                  href={event.registrationUrl}
                  isExternal
                  variant="primary"
                  size="md"
                  className="gap-2 shadow-lg"
                >
                  <span>{isEnded ? "VIEW ON UNSTOP" : "REGISTER ON UNSTOP"}</span>
                  <ExternalLink className="h-4 w-4" />
                </Button>

                <Button
                  href={event.whatsappUrl}
                  isExternal
                  variant="secondary"
                  size="md"
                  className="gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold border-none"
                >
                  <MessageCircle className="h-4 w-4" />
                  JOIN WHATSAPP COMMUNITY
                </Button>
              </div>

              {/* Compact 6-Stat Highlight Strip */}
              {event.impactStats && (
                <div className="pt-2 grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {[
                    { val: "571+", lbl: "Builders" },
                    { val: "199", lbl: "Teams" },
                    { val: "165", lbl: "Colleges" },
                    { val: "96", lbl: "Cities" },
                    { val: "18", lbl: "States" },
                    { val: "₹20K", lbl: "Prize Pool" },
                  ].map((s) => (
                    <div
                      key={s.lbl}
                      className="rounded-brutal border border-white/15 bg-white/5 px-2.5 py-2 text-center"
                    >
                      <div className="font-display text-lg sm:text-xl font-black text-white">
                        {s.val}
                      </div>
                      <div className="text-[9px] font-mono uppercase tracking-wider text-brand-light/65">
                        {s.lbl}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Framed Poster + Prize Strip */}
            <div className="lg:col-span-5">
              <div className="rounded-brutal border-2 border-white/15 bg-brand-soft/90 overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-square max-h-[340px] bg-[#0A0A0A] group">
                  <Image
                    src={event.image}
                    alt={`${event.title} Official Hackathon Poster`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain object-center p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <a
                    href={event.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-black/75 backdrop-blur px-2.5 py-1 text-[10px] font-mono text-white hover:bg-brand-red transition-colors"
                  >
                    <span>Full Poster</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="p-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-brand-light/60">
                      <Trophy className="h-3.5 w-3.5 text-amber-400" />
                      <span>Cash Prize Pool</span>
                    </div>
                    <div className="font-display text-xl font-extrabold text-amber-400">
                      Up to ₹20,000
                    </div>
                  </div>
                  <div className="text-right text-[11px] font-mono text-brand-light/80">
                    <div className="text-emerald-400 font-bold">Round 1: Free</div>
                    <div>Round 2: ₹50/member</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Sponsors Carousel Marquee */}
      {event.sponsors && event.sponsors.length > 0 && (
        <section className="bg-brand-white border-b-3 border-brand-ink py-5 overflow-hidden">
          <style
            dangerouslySetInnerHTML={{
              __html: `
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              display: flex;
              width: max-content;
              animation: marquee 30s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `,
            }}
          />
          <Container>
            <div className="flex items-center gap-4 mb-3">
              <div className="h-px bg-brand-light/70 flex-grow" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-neutral font-bold">
                OFFICIAL PARTNERS &amp; SPONSORS
              </span>
              <div className="h-px bg-brand-light/70 flex-grow" />
            </div>
          </Container>

          <div className="w-full relative">
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-brand-white to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-brand-white to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee gap-8 sm:gap-14 px-4 items-center">
              {[...event.sponsors, ...event.sponsors].map((sponsor, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center gap-1.5 group w-[170px] sm:w-[210px] shrink-0"
                >
                  <div className="relative h-14 sm:h-16 w-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[9px] font-mono font-bold text-brand-neutral uppercase tracking-wider">
                    {sponsor.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Interactive Experience */}
      <section className="py-10 sm:py-14 flex-1">
        <Container className="space-y-10">
          {/* Tabbed Explorer: Perks/Prizes, Impact Wrapped, 10 Tracks/Judging, Playbook/FAQ */}
          <EventInteractiveShowcase event={event} />

          {/* Viral Share / Boost Reach Bar */}
          <EventShareWidget title={event.title} slug={event.slug} />

          {/* Compact Bottom Bento: Organizer/Host + Jury + Contacts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Organizer & Host */}
            <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-brand-red">
                <Building2 className="h-4 w-4" />
                <span>Organizer &amp; Host</span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-brand-ink">
                {event.organizer}
              </h3>
              <p className="text-xs text-brand-neutral leading-relaxed">
                {event.organizerAbout}
              </p>
              {event.institutionalHost && (
                <div className="pt-1 flex flex-wrap gap-1.5 text-[10px] font-mono">
                  <span className="rounded border border-brand-ink bg-brand-yellow/40 px-2 py-0.5 font-bold text-brand-ink">
                    {event.institutionalHost}
                  </span>
                </div>
              )}
            </div>

            {/* Mentors & Jury */}
            <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-brand-red">
                <Sparkles className="h-4 w-4" />
                <span>Mentors &amp; Jury Panel</span>
              </div>
              <div className="space-y-2.5 pt-1">
                {event.mentors.map((mentor, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="relative h-9 w-9 rounded-full overflow-hidden bg-brand-soft shrink-0 border border-brand-ink/20">
                      <Image
                        src={mentor.avatar}
                        alt={mentor.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold text-brand-ink truncate">
                        {mentor.name}
                      </div>
                      <div className="text-[11px] text-brand-neutral truncate">
                        {mentor.role} • {mentor.org}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contacts */}
            {event.contacts && event.contacts.length > 0 && (
              <div className="rounded-brutal border-3 border-brand-ink bg-brand-white p-6 shadow-brutal-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-brand-red">
                  <Phone className="h-4 w-4" />
                  <span>Organiser Contacts</span>
                </div>
                <div className="space-y-2.5 pt-1">
                  {event.contacts.map((contact, idx) => (
                    <div
                      key={idx}
                      className="border-b border-brand-light/70 pb-2 last:border-none last:pb-0"
                    >
                      <div className="font-display text-xs font-bold text-brand-ink">
                        {contact.name}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-brand-neutral mt-0.5">
                        <a
                          href={`mailto:${contact.email}`}
                          className="inline-flex items-center gap-1 hover:text-brand-red transition-colors"
                        >
                          <Mail className="h-3 w-3" />
                          {contact.email}
                        </a>
                        <a
                          href={`tel:${contact.phone}`}
                          className="inline-flex items-center gap-1 hover:text-brand-red transition-colors"
                        >
                          <Phone className="h-3 w-3" />
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
