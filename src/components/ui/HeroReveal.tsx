"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Minimal opacity + subtle vertical entrance for hero typography.
 */
export function HeroReveal({ children, delay = 0, className = "" }: HeroRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
