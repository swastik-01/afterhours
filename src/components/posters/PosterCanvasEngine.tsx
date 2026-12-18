"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";

export type PosterPaletteMode = "acid" | "vermilion" | "chalk";

interface PosterCanvasEngineProps {
  seed: number;
  mode: PosterPaletteMode;
  subdivisions: number;
  animated: boolean;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
}

const PALETTES: Record<
  PosterPaletteMode,
  { bg: string; ink: string; accent: string; line: string }
> = {
  acid: {
    bg: "#09090B",
    ink: "#F4F4EF",
    accent: "#D9FF00",
    line: "rgba(217, 255, 0, 0.25)",
  },
  vermilion: {
    bg: "#120A08",
    ink: "#F4F4EF",
    accent: "#FF3B00",
    line: "rgba(255, 59, 0, 0.28)",
  },
  chalk: {
    bg: "#F4F4EF",
    ink: "#09090B",
    accent: "#FF3B00",
    line: "rgba(9, 9, 11, 0.16)",
  },
};

export function PosterCanvasEngine({
  seed,
  mode,
  subdivisions,
  animated,
  onCanvasReady,
}: PosterCanvasEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onCanvasReady?.(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = seed * 0.7;

    const render = () => {
      const w = (canvas.width = 600);
      const h = (canvas.height = 840);
      const pal = PALETTES[mode];

      // Background
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // Structural drafting grid
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1;
      const step = Math.round(w / subdivisions);
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Moiré acoustic harmonic rings
      const cx = w / 2;
      const cy = h * 0.48;
      const rings = 14;
      for (let i = 1; i <= rings; i++) {
        const radius = i * 16 + Math.sin(phase + i * 0.5) * 14;
        ctx.beginPath();
        ctx.strokeStyle = i % 3 === 0 ? pal.accent : pal.ink;
        ctx.globalAlpha = i % 3 === 0 ? 0.9 : 0.35;
        ctx.lineWidth = i % 3 === 0 ? 2.5 : 1;
        ctx.arc(
          cx + Math.cos(phase * 0.6 + i) * 18,
          cy + Math.sin(phase * 0.4 + seed) * 12,
          Math.max(12, radius),
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Vertical harmonic slit bars across center band
      const slitCount = 22;
      for (let i = 0; i < slitCount; i++) {
        const x = 44 + (i / (slitCount - 1)) * (w - 88);
        const amp = 45 + Math.sin(phase * 1.4 + i * 0.65 + seed) * 78;
        ctx.fillStyle = i % 5 === 0 ? pal.accent : pal.ink;
        ctx.fillRect(x, cy - Math.abs(amp), 3, Math.abs(amp) * 2);
      }

      // Swiss Poster Typographic Lockup
      ctx.fillStyle = pal.ink;
      ctx.font = "800 58px sans-serif";
      ctx.fillText("AFTERHOURS", 36, 94);

      ctx.fillStyle = pal.accent;
      ctx.font = "700 18px monospace";
      ctx.fillText(`SERIES // VOL. IX · SEED 0${seed}`, 38, 128);

      // Footer brutalist metadata bar
      ctx.fillStyle = pal.accent;
      ctx.fillRect(36, h - 108, w - 72, 3);

      ctx.fillStyle = pal.ink;
      ctx.font = "700 16px monospace";
      ctx.fillText("TURBINE HALL / SUB-VAULT / QUAD REACTOR", 36, h - 74);
      ctx.fillStyle = pal.accent;
      ctx.fillText("ENTER A DIFFERENT FREQUENCY // 72H", 36, h - 46);

      if (animated && !reducedMotion) {
        phase += 0.018;
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [seed, mode, subdivisions, animated, reducedMotion, onCanvasReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Generative AFTERHOURS Animated Festival Poster"
      className="h-auto w-full border border-hairline"
    />
  );
}
