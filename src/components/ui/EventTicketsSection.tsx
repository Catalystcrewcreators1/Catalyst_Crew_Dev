"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Trophy, ArrowUpRight, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { eventsData, Event } from "@/data/events";
import Image from "next/image";
import Link from "next/link";

function MinimalEventRow({ event, index }: { event: Event; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.38, delay: index * 0.08 }}
      className="group"
    >
      <Link
        href={`/events/${event.slug}`}
        className="flex flex-col md:flex-row rounded-2xl border border-brand-ink/10 bg-brand-white shadow-[0_8px_28px_rgba(17,17,17,0.05)] hover:shadow-[0_18px_40px_rgba(17,17,17,0.1)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
      >
        {/* Left Date & Status Column */}
        <div className="md:w-44 bg-brand-cream/70 border-b md:border-b-0 md:border-r border-brand-ink/10 p-6 flex flex-row md:flex-col justify-between items-center md:items-start">
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-brand-ink leading-none">
              {event.date.split(" ")[0]}
            </div>
            <div className="font-display font-bold text-xs uppercase tracking-wider text-brand-neutral mt-1">
              {event.date.split(" ").slice(1).join(" ")}
            </div>
          </div>

          {event.status === "live" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red px-2.5 py-1 text-[10px] font-display font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
              Live Now
            </span>
          ) : event.status === "upcoming" ? (
            <span className="inline-flex items-center rounded-full bg-brand-yellow border border-brand-ink/12 px-2.5 py-1 text-[10px] font-display font-bold uppercase tracking-wider text-brand-ink">
              Upcoming
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-brand-white border border-brand-ink/12 px-2.5 py-1 text-[10px] font-display font-bold uppercase tracking-wider text-brand-neutral">
              Concluded
            </span>
          )}
        </div>

        {/* Middle Details */}
        <div className="flex-1 p-6 md:p-7 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-3 mb-2.5">
            <span className="rounded-full bg-brand-ink text-white px-2.5 py-0.5 text-[10px] font-display font-bold uppercase tracking-wider">
              {event.category}
            </span>
            {event.prize && (
              <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-brand-red">
                <Trophy className="h-3.5 w-3.5" />
                {event.prize}
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink tracking-tight group-hover:text-brand-red transition-colors">
            {event.title}
          </h3>

          <p className="mt-2 font-sans text-brand-neutral text-sm max-w-2xl leading-relaxed">
            {event.heroSubline || event.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-display font-bold text-brand-ink/80">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-cream px-3 py-1 border border-brand-ink/10">
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              {event.mode} • {event.location}
            </span>
            {event.impactStats && (
              <span className="inline-flex items-center rounded-full bg-brand-yellow/60 px-3 py-1 border border-brand-ink/10">
                571+ Builders • 199 Teams • 165 Colleges
              </span>
            )}
          </div>
        </div>

        {/* Right Native-Color Artwork Preview */}
        <div className="hidden lg:flex w-64 relative overflow-hidden bg-brand-ink shrink-0">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="256px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 h-9 w-9 rounded-full bg-brand-white/95 backdrop-blur-sm border border-brand-ink/10 flex items-center justify-center text-brand-ink shadow-sm group-hover:bg-brand-red group-hover:text-white transition-colors">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export const EventTicketsSection = () => {
  const featuredEvents = eventsData.slice(0, 3);

  return (
    <section className="py-20 sm:py-24 bg-brand-white relative overflow-hidden border-b border-brand-ink/10">
      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-brand-ink/12 bg-brand-cream px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red">
              Current Quests
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
              Flagship <span className="text-brand-red">Hackathons</span>
            </h2>
          </div>

          <p className="md:max-w-sm text-brand-neutral font-sans text-sm sm:text-base leading-relaxed">
            Compete alongside sharp student engineers, build working products under tight deadlines, and ship demos to real juries.
          </p>
        </div>

        <div className="flex flex-col gap-5 max-w-5xl mx-auto">
          {featuredEvents.map((event, idx) => (
            <MinimalEventRow key={event.slug} event={event} index={idx} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-ink/15 bg-brand-cream px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-brand-ink hover:bg-brand-ink hover:text-white transition-colors"
          >
            View All Quests &amp; Events
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
};
