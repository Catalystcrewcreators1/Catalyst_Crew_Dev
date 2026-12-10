"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Container } from "./Container";

const text =
  "Catalyst Crew is an authentic developer community for builders, innovators, and creators who don't just consume technology — they build with it. We believe in high-agency, relentless iteration, and shipping real products.";

const words = text.split(" ");

const ACCENT_WORDS = new Set([
  "builders,",
  "innovators,",
  "creators",
  "high-agency,",
  "shipping",
]);

const Word = ({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const isAccent = ACCENT_WORDS.has(word.toLowerCase());

  return (
    <span className="relative inline-block mr-[0.3em] mt-[0.2em]">
      <motion.span
        className={`inline-block ${
          isAccent ? "text-brand-red" : "text-brand-ink"
        }`}
        style={{ opacity }}
      >
        {word}
      </motion.span>
    </span>
  );
};

export const BrandPromiseSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 bg-brand-white border-b border-brand-ink/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block rounded-full border border-brand-ink/12 bg-brand-cream px-4 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-brand-red mb-8">
            01 // Our Core Promise
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;

              return (
                <Word
                  key={i}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>
        </div>
      </Container>
    </section>
  );
};
