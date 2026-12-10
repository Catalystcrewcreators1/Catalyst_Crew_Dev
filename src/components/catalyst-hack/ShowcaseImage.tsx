"use client";

import React, { useState } from "react";
import manifestJson from "@/data/catalyst-hack-images.json";
import { GradeOverlay } from "./GradeOverlay";
import { ImageTone, useThemeMediaPreferences } from "./useThemeMediaPreferences";

interface ManifestEntry {
  name: string;
  width: number;
  height: number;
  ratio: number;
  blur: string;
  ext: string;
}

const MANIFEST = manifestJson as Record<string, ManifestEntry>;

export interface ShowcaseImageProps {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  variant?: "bleed" | "card" | "dark-card";
  caption?: string;
  sizes?: string;
  bottomFade?: boolean;
  toneOverride?: ImageTone;
  decorative?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders optimised AVIF + WebP `<picture>` images in their exact original
 * aspect ratios and native colors, framed cleanly for Catalyst Crew surfaces.
 */
export function ShowcaseImage({
  src,
  alt,
  ratio,
  priority = false,
  variant = "card",
  caption,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 85vw, 1200px",
  bottomFade = false,
  toneOverride,
  decorative = false,
  className = "",
  imgClassName = "",
}: ShowcaseImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { tone } = useThemeMediaPreferences(toneOverride);

  const entry = MANIFEST[src];
  const naturalRatio = entry ? `${entry.width} / ${entry.height}` : ratio || "16 / 9";
  const resolvedRatio = ratio || naturalRatio;

  const base = `/images/catalyst-hack-2026/${src}`;
  const avifSrcSet = `${base}-640.avif 640w, ${base}-960.avif 960w, ${base}-1280.avif 1280w, ${base}-1920.avif 1920w`;
  const webpSrcSet = `${base}-640.webp 640w, ${base}-960.webp 960w, ${base}-1280.webp 1280w, ${base}-1920.webp 1920w`;
  const fallbackSrc = entry ? `${base}-1280.webp` : `${base}.png`;

  const containerClasses =
    variant === "bleed"
      ? "rounded-none border-0"
      : variant === "dark-card"
      ? "rounded-brutal border-2 border-white/15 shadow-2xl"
      : "rounded-brutal border-3 border-brand-ink shadow-brutal";

  return (
    <figure className={`relative ${className}`}>
      <div
        aria-hidden={decorative || undefined}
        className={`relative w-full overflow-hidden bg-brand-ink ${containerClasses}`}
        style={{
          aspectRatio: resolvedRatio,
          backgroundImage: entry?.blur && !loaded ? `url(${entry.blur})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {!entry || hasError ? (
          <div className="absolute inset-0 bg-brand-soft flex items-center justify-center p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-brand-light/40">
              {src}
            </span>
          </div>
        ) : (
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
            <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
            <img
              src={fallbackSrc}
              alt={decorative ? "" : alt}
              width={entry.width}
              height={entry.height}
              loading={priority ? "eager" : "lazy"}
              decoding={priority ? "sync" : "async"}
              fetchPriority={priority ? "high" : undefined}
              onLoad={() => setLoaded(true)}
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover ${
                tone === "duotone" ? "ch-grade-duotone" : ""
              } ${imgClassName}`}
            />
          </picture>
        )}

        {(tone === "duotone" || bottomFade) && (
          <GradeOverlay tone={tone} bottomFade={bottomFade} />
        )}
      </div>

      {caption && !decorative && (
        <figcaption
          className={`mt-1.5 text-right font-mono text-[10px] uppercase tracking-wider ${
            variant === "dark-card" || variant === "bleed"
              ? "text-brand-light/45"
              : "text-brand-neutral"
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
