"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface ParticleBrandTextProps {
  primaryText?: string;
  accentText?: string;
}

/**
 * Interactive HTML5 canvas scatter-particle brand wordmark for the footer.
 * Suspends RAF loop when outside the viewport and falls back cleanly on reduced-motion.
 */
export function ParticleBrandText({
  primaryText = "CATALYST",
  accentText = "CREW",
}: ParticleBrandTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId: number | null = null;
    let isVisible = false;
    const mouse = { x: -9999, y: -9999, radius: 78, active: false };

    const sampleParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      height = width < 640 ? 96 : width < 1024 ? 132 : 164;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen rasterization at 1:1 CSS size keeps particle density bounded and fast
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      const fullLabel = `${primaryText} ${accentText}`;
      const computedFont = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-bricolage")
        .trim();
      const fontFamily = computedFont
        ? `${computedFont}, "Bricolage Grotesque", sans-serif`
        : `"Bricolage Grotesque", system-ui, sans-serif`;

      // Fit cleanly inside container width
      let fontSize = width < 640 ? 44 : width < 1024 ? 76 : 104;
      octx.font = `800 ${fontSize}px ${fontFamily}`;
      const measured = octx.measureText(fullLabel).width;
      const maxTextWidth = width * 0.94;
      if (measured > maxTextWidth && measured > 0) {
        fontSize = Math.floor(fontSize * (maxTextWidth / measured));
      }

      octx.clearRect(0, 0, width, height);
      octx.font = `800 ${fontSize}px ${fontFamily}`;
      octx.textBaseline = "middle";
      octx.textAlign = "left";

      const primaryWidth = octx.measureText(primaryText).width;
      const spaceWidth = octx.measureText(" ").width * 0.9;
      const accentWidth = octx.measureText(accentText).width;
      const totalWidth = primaryWidth + spaceWidth + accentWidth;
      const startX = (width - totalWidth) / 2;
      const centerY = height / 2;

      // Primary word in warm brand cream, accent word in Catalyst red
      octx.fillStyle = "#F4EFE6";
      octx.fillText(primaryText, startX, centerY);

      octx.fillStyle = "#D83A35";
      octx.fillText(accentText, startX + primaryWidth + spaceWidth, centerY);

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 3 : 4;
      const dotSize = width < 640 ? 1.85 : 2.35;
      const nextParticles: Particle[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const i = (y * width + x) * 4;
          const alpha = imgData[i + 3];
          if (alpha > 110) {
            const r = imgData[i];
            const g = imgData[i + 1];
            const b = imgData[i + 2];
            nextParticles.push({
              x: x + (prefersReducedMotion ? 0 : (Math.random() - 0.5) * 28),
              y: y + (prefersReducedMotion ? 0 : (Math.random() - 0.5) * 28),
              originX: x,
              originY: y,
              vx: 0,
              vy: 0,
              size: dotSize,
              color: `rgb(${r}, ${g}, ${b})`,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(p.originX, p.originY, p.size, p.size);
      }
    };

    const renderFrame = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const returnPull = 0.085;
      const damping = 0.82;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const radSq = mouse.radius * mouse.radius;

          if (distSq < radSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (mouse.radius - dist) / mouse.radius;
            const push = force * 9.5;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.vx += (p.originX - p.x) * returnPull;
        p.vy += (p.originY - p.y) * returnPull;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawStatic();
        return;
      }
      if (isVisible && rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    sampleParticles();
    if (prefersReducedMotion) drawStatic();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      sampleParticles();
      if (prefersReducedMotion) drawStatic();
    });
    resizeObserver.observe(container);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      mouse.active = true;
    };

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onPointerLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [primaryText, accentText]);

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none pt-4 pb-2"
      aria-label={`${primaryText} ${accentText}`}
    >
      <span className="sr-only">
        {primaryText} {accentText}
      </span>
      <canvas
        ref={canvasRef}
        className="block w-full cursor-crosshair touch-pan-y"
        aria-hidden="true"
      />
    </div>
  );
}
