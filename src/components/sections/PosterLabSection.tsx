"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import {
  PosterCanvasEngine,
  type PosterPaletteMode,
} from "@/components/posters/PosterCanvasEngine";

const MODES: { id: PosterPaletteMode; label: string }[] = [
  { id: "acid", label: "Acid Signal" },
  { id: "vermilion", label: "Vermilion Strobe" },
  { id: "chalk", label: "Inverse Chalk" },
];

export function PosterLabSection() {
  const [seed, setSeed] = useState(3);
  const [mode, setMode] = useState<PosterPaletteMode>("acid");
  const [subdivisions, setSubdivisions] = useState(10);

  return (
    <section
      id="posters-preview"
      className="scroll-mt-16 border-b border-hairline bg-asphalt px-4 py-20 text-chalk sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
            CHAPTER 04 // GENERATIVE POSTER SYSTEM
          </div>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,6vw,3.35rem)] font-extrabold uppercase leading-none tracking-tight">
            Every set leaves a{" "}
            <span className="text-acid">graphic artifact.</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-concrete-dim sm:text-base">
            Our visual identity rejects static campaign prints. Each harmonic
            seed synthesizes unique Swiss-brutalist Silkscreen compositions from
            acoustic wave mathematics in real time.
          </p>

          <div className="mt-8 space-y-5 border border-hairline bg-bunker p-6">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                INK & PAPER SYSTEM
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      mode === m.id
                        ? "border-acid bg-acid font-bold text-asphalt"
                        : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                <label htmlFor="poster-grid-home">GRID SUBDIVISION</label>
                <span className="text-acid tabular-nums">
                  {subdivisions} COLS
                </span>
              </div>
              <input
                id="poster-grid-home"
                type="range"
                min={6}
                max={16}
                step={2}
                value={subdivisions}
                onChange={(e) => setSubdivisions(Number(e.target.value))}
                className="mt-2 w-full accent-[#D9FF00]"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSeed((s) => (s % 9) + 1)}
                className="inline-flex items-center gap-2 border border-chalk px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-chalk hover:border-acid hover:text-acid"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Mutate Harmonic Seed ({seed})</span>
              </button>

              <Link
                href="/posters"
                className="inline-flex items-center gap-2 border border-acid bg-acid px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-asphalt hover:bg-vermilion hover:border-vermilion"
              >
                <span>Open Full Poster Studio</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[440px] lg:col-span-6">
          <PosterCanvasEngine
            seed={seed}
            mode={mode}
            subdivisions={subdivisions}
            animated={true}
          />
        </div>
      </div>
    </section>
  );
}
