"use client";

import { useEffect, useRef } from "react";
import type { FrequencyPreset } from "@/types/festival";

interface SonicScopeFallbackProps {
  preset: FrequencyPreset;
  splitHarmonics: boolean;
  reducedMotion: boolean;
}

export function SonicScopeFallback({
  preset,
  splitHarmonics,
  reducedMotion,
}: SonicScopeFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const draw = () => {
      const w = (canvas.width = canvas.clientWidth || 720);
      const h = (canvas.height = canvas.clientHeight || 460);

      ctx.fillStyle = "#09090B";
      ctx.fillRect(0, 0, w, h);

      // Signal grid lines
      ctx.strokeStyle = "rgba(244,244,239,0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w / 2;
      const cy = h / 2;
      const radiusBase = Math.min(w, h) * (splitHarmonics ? 0.34 : 0.28);
      const harmonics =
        preset.mode === "sub"
          ? 2
          : preset.mode === "pulse"
          ? 5
          : preset.mode === "modular"
          ? 7
          : 11;

      const ringCount = splitHarmonics ? 6 : 3;
      for (let r = 0; r < ringCount; r++) {
        ctx.beginPath();
        ctx.strokeStyle =
          r === 0 ? preset.accent : "rgba(244, 244, 239, 0.32)";
        ctx.lineWidth = r === 0 ? 2 : 1;

        for (let a = 0; a <= Math.PI * 2 + 0.04; a += 0.04) {
          const wave =
            Math.sin(a * harmonics + t * (preset.bpm / 60) + r * 0.9) *
            (18 + r * (splitHarmonics ? 10 : 5));
          const rad = radiusBase + r * (splitHarmonics ? 18 : 10) + wave;
          const px = cx + Math.cos(a) * rad;
          const py = cy + Math.sin(a) * rad;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // Bottom horizontal waveform oscilloscope
      ctx.beginPath();
      ctx.strokeStyle = preset.accent;
      ctx.lineWidth = 1.6;
      for (let x = 24; x <= w - 24; x += 3) {
        const norm = (x - 24) / (w - 48);
        const env = Math.sin(norm * Math.PI);
        const y =
          h -
          52 +
          Math.sin(norm * 14 * harmonics + t * 2.2) *
            22 *
            env;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!reducedMotion) {
        t += 0.025;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [preset, splitHarmonics, reducedMotion]);

  return (
    <div className="relative h-full w-full bg-asphalt">
      <canvas
        ref={canvasRef}
        aria-label="2D Acoustic Signal Oscilloscope Fallback"
        className="block h-full w-full"
      />
      <div className="pointer-events-none absolute bottom-4 right-4 border border-chalk/20 bg-asphalt/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
        2D OSCILLOSCOPE ACTIVE · {preset.shortLabel}
      </div>
    </div>
  );
}
