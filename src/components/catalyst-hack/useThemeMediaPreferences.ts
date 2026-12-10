"use client";

import { useEffect, useState } from "react";

export type ImageTone = "duotone" | "native";

/**
 * Reads `prefers-reduced-motion`, mobile viewport state, and `--img-tone`
 * (`duotone` | `native`) from `document.documentElement` (reacting to live CSS changes).
 */
export function useThemeMediaPreferences(toneOverride?: ImageTone) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tone, setTone] = useState<ImageTone>(toneOverride || "duotone");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 767px)");

    const readTone = () => {
      if (toneOverride) {
        setTone(toneOverride);
        return;
      }
      const cssTone = getComputedStyle(document.documentElement)
        .getPropertyValue("--img-tone")
        .trim()
        .toLowerCase();
      if (cssTone === "native" || cssTone === "duotone") {
        setTone(cssTone);
      }
    };

    const update = () => {
      setReducedMotion(motionMq.matches);
      setIsMobile(mobileMq.matches);
      readTone();
    };

    update();
    motionMq.addEventListener("change", update);
    mobileMq.addEventListener("change", update);

    const observer = new MutationObserver(readTone);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    return () => {
      motionMq.removeEventListener("change", update);
      mobileMq.removeEventListener("change", update);
      observer.disconnect();
    };
  }, [toneOverride]);

  return { reducedMotion, tone, isMobile };
}
