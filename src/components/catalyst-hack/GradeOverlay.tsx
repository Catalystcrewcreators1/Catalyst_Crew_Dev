"use client";

import React from "react";
import { ImageTone } from "./useThemeMediaPreferences";

interface GradeOverlayProps {
  /** Overrides `--img-tone` CSS variable (`duotone` | `native`). */
  tone?: ImageTone;
  /** Strength of bottom gradient blend into dark background. */
  bottomFade?: boolean;
}

/**
 * Harmonisation layer applying red duotone recolouring (when `--img-tone: duotone`),
 * subtle soft-light specular highlight, bottom fade and inner edge vignette.
 */
export function GradeOverlay({ tone = "duotone", bottomFade = true }: GradeOverlayProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {tone === "duotone" && (
        <>
          {/* Overlay A: site accent red recolouring */}
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: "var(--accent, #D83A35)",
              mixBlendMode: "color",
              opacity: 0.55,
            }}
          />
          {/* Overlay B: radial highlight so glowing details pop */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 70%)",
              mixBlendMode: "soft-light",
              opacity: 0.12,
            }}
          />
        </>
      )}

      {/* Overlay C1: bottom 30% vertical fade into site dark ground */}
      {bottomFade && (
        <div
          className="absolute inset-x-0 bottom-0 h-[32%]"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, var(--color-ink, #111111) 100%)",
          }}
        />
      )}

      {/* Overlay C2: inner radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </div>
  );
}

