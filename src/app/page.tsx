import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EventCard } from "@/components/events/EventCard";
import { HeroEventCarousel } from "@/components/events/HeroEventCarousel";
import { ProjectCard } from "@/components/showcase/ProjectCard";
import { PartnerLogoCloud } from "@/components/ui/PartnerLogoCloud";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { ChoosePathSection } from "@/components/ui/ChoosePathSection";
import { BrandPromiseSection } from "@/components/ui/BrandPromiseSection";
import { EventTicketsSection } from "@/components/ui/EventTicketsSection";
import { CommunityGalleryBento } from "@/components/ui/CommunityGalleryBento";
import { OrgChartSection } from "@/components/ui/OrgChartSection";
import { ImplosionCTA } from "@/components/ui/ImplosionCTA";
import { MinimalHero } from "@/components/ui/MinimalHero";
import { AarambhSpotlight } from "@/components/ui/AarambhSpotlight";
import { eventsData } from "@/data/events";
import { projectsData } from "@/data/projects";
import {
  Code,
  Trophy,
  Briefcase,
  Flame,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle,
  Users2,
  GitBranch,
  Rocket,
  Compass,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catalyst Crew — Developer Community | Learn • Build • Collaborate • Innovate",
  description:
    "Catalyst Crew is a premier developer community for builders, learners and innovators. Discover events, hackathons, projects, challenges and career opportunities.",
  verification: {
    google: "poM4equanfrMyuILmSr_zgh1W1UNStb0in-pL105sGw",
  },
  other: {
    "google-site-verification": "poM4equanfrMyuILmSr_zgh1W1UNStb0in-pL105sGw",
  },
};

export default function HomePage() {
  const featuredEvents = eventsData.slice(0, 3);
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* MINIMAL LIGHT STUDIO HERO */}
      <MinimalHero />

      {/* UPCOMING FLAGSHIP EVENT SPOTLIGHT — AARAMBH 2027 */}
      <AarambhSpotlight />

      {/* MINIMAL PARTNER LOGO STRIP */}
      <PartnerLogoCloud />

      {/* CHOOSE YOUR PATH */}
      <ChoosePathSection />

      {/* BRAND PROMISE */}
      <BrandPromiseSection />

      {/* CURRENT QUESTS / EVENTS */}
      <EventTicketsSection />

      {/* INSIDE CATALYST CREW — ILLUSTRATED BENTO */}
      <CommunityGalleryBento />

      {/* TESTIMONIALS */}
      <TestimonialSlider />

      {/* TEAM ORG CHART */}
      <OrgChartSection />


      {/* FINAL CTA */}
      <ImplosionCTA />
    </div>
  );
}
