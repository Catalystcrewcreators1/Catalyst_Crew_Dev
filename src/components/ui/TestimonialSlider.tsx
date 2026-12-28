"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";

const cardThemes = [
  { bg: "bg-brand-red", text: "text-white", subText: "text-white/80" },
  { bg: "bg-brand-ink", text: "text-white", subText: "text-white/80" },
  { bg: "bg-brand-white", text: "text-brand-ink", subText: "text-brand-ink/70" },
];

const avatarPalettes = [
  "bg-brand-yellow text-brand-ink",
  "bg-brand-mint text-brand-ink",
  "bg-brand-lavender text-brand-ink",
  "bg-brand-peach text-brand-ink",
  "bg-brand-red text-white",
  "bg-brand-ink text-white",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const testimonials = [
  {
    content: "Partnering with Catalyst Crew for our merchandise and hackathon swag was incredible. The energy of these student developers is unmatched, and their community engagement is top-notch.",
    author: "Krishna",
    role: "Founder, Posterwa",
  },
  {
    content: "The level of cloud architecture solutions these students build during Catalyst Crew hackathons is insane. Catalyst Crew is setting a new benchmark for AWS Student Builders in India.",
    author: "Aryan Sharma",
    role: "AWS Student Ambassador",
  },
  {
    content: "We hosted an esports and dev intersection event with Catalyst Crew, and the turnout was phenomenal. Finding developers who actually know how to build gaming infrastructure is rare.",
    author: "Rohan Verma",
    role: "Founder, Tribex Esports",
  },
  {
    content: "We challenged the community to build energy-monitoring dashboards, and the MVPs they shipped in a single weekend were production-ready. Absolute rockstars.",
    author: "Vikram Singh",
    role: "CEO, Sulax Solar",
  },
  {
    content: "I love the focus on practical building rather than just tutorials. The masterclasses are dense with information and immediately applicable.",
    author: "David Kumar",
    role: "Systems Engineer",
  },
  {
    content: "The Catalyst Crew environment pushes you to ship code fast and efficiently. It's unlike any other dev community I've seen on campus.",
    author: "Ananya Desai",
    role: "Student Developer",
  },
  {
    content: "Sponsoring their flagship hackathon gave us direct access to 571+ builders across 165 colleges. The ROI for our dev-tools platform was absolutely incredible.",
    author: "Sneha Rao",
    role: "DevRel Manager",
  },
  {
    content: "I built my first real-world production app here. The mentors don't just give you the answers; they teach you how to think like an engineer.",
    author: "Priya Patel",
    role: "Software Intern",
  },
  {
    content: "If you want to surround yourself with people who are actually building the future instead of just talking about it, this is the place to be.",
    author: "Rahul Gupta",
    role: "AI Researcher",
  },
];

export const TestimonialSlider = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Custom state for intersection since framer-motion useInView can sometimes be buggy with horizontal overflow
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Set drag constraints dynamically based on content width
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carouselRef.current && innerRef.current) {
      setDragConstraints({
        left: -innerRef.current.scrollWidth + carouselRef.current.offsetWidth - 100,
        right: 0,
      });
    }
  }, [isVisible]); // Recalculate when rendered

  const rotations = [-4, 2, -3, 3, -2];

  return (
    <section className="py-24 bg-brand-white overflow-hidden" ref={sectionRef}>
      <Container>
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-ink/12 bg-brand-cream px-4 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red mb-4">
            Community Love
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brand-ink tracking-tight">
            What Builders Are <span className="text-brand-red">Saying</span>
          </h2>
          <p className="mt-3 text-base text-brand-neutral max-w-2xl mx-auto font-sans">
            Hear from developers, founders, and recruiters who have experienced the Catalyst Crew ecosystem firsthand.
          </p>
        </div>
      </Container>

      <div className="relative w-full mt-12 pb-20 overflow-hidden" ref={carouselRef}>
        <motion.div
          ref={innerRef}
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.1}
          dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
          className="flex gap-0 w-max items-center py-12 px-6 sm:px-12 md:px-24 xl:px-48 cursor-grab active:cursor-grabbing"
        >
          {testimonials.map((testimonial, i) => {
            const rotation = rotations[i % rotations.length];
            const theme = cardThemes[i % cardThemes.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                animate={isVisible ? { opacity: 1, y: 0, rotate: rotation } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, type: "spring", stiffness: 100 }}
                className={`
                  relative shrink-0 select-none
                  w-[300px] sm:w-[340px] min-h-[320px] rounded-[32px] p-10
                  shadow-[0_10px_40px_rgba(0,0,0,0.06)] ${theme.bg} ${theme.text}
                  -ml-4 sm:-ml-6 first:ml-0
                  flex flex-col justify-between
                `}
                style={{
                  zIndex: i,
                }}
              >
                <p className="text-[17px] sm:text-[19px] leading-[1.4] font-medium tracking-tight mb-8 relative z-10 font-sans">
                  {testimonial.content}
                </p>

                <div className="flex items-center gap-4 mt-auto relative z-10 pt-4">
                  <div
                    aria-hidden="true"
                    className={`flex h-12 w-12 items-center justify-center rounded-full shrink-0 border-2 border-brand-ink/20 font-display text-sm font-extrabold tracking-tight shadow-sm ${
                      avatarPalettes[i % avatarPalettes.length]
                    }`}
                  >
                    {getInitials(testimonial.author)}
                  </div>
                  <div>
                    <h3 className={`font-bold font-sans text-base leading-none mb-1.5 ${theme.text}`}>
                      {testimonial.author}
                    </h3>
                    <p className={`text-[13px] font-sans font-medium ${theme.subText}`}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
