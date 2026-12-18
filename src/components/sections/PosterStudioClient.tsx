"use client";

import { useCallback, useRef, useState } from "react";
import { Download, Pause, Play, RefreshCw } from "lucide-react";
import {
  PosterCanvasEngine,
  type PosterPaletteMode,
} from "@/components/posters/PosterCanvasEngine";

const EDITIONS: {
  seed: number;
  title: string;
  mode: PosterPaletteMode;
  cols: number;
}[] = [
  { seed: 2, title: "NO. 01 // TURBINE RESONANCE", mode: "acid", cols: 10 },
  { seed: 5, title: "NO. 02 // SUB-VAULT PRESSURE", mode: "vermilion", cols: 8 },
  { seed: 7, title: "NO. 03 // CHALK MONOLITH", mode: "chalk", cols: 12 },
];

export function PosterStudioClient() {
  const [seed, setSeed] = useState(EDITIONS[0].seed);
  const [mode, setMode] = useState<PosterPaletteMode>("acid");
  const [subdivisions, setSubdivisions] = useState(10);
  const [animated, setAnimated] = useState(true);
  const [exportedNote, setExportedNote] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleCanvasReady = useCallback((el: HTMLCanvasElement | null) => {
    canvasRef.current = el;
  }, []);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `afterhours-ix-seed-${seed}-${mode}.png`;
    a.click();
    setExportedNote(`Exported afterhours-ix-seed-${seed}-${mode}.png`);
  };

  return (
    <div className="signal-grid min-h-screen bg-asphalt px-4 pb-24 pt-28 text-chalk sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-hairline pb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
            GENERATIVE PRINT LAB // SILKSCREEN ENGINE
          </div>
          <h1 className="mt-3 font-display text-[clamp(1.85rem,6.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
            Animated <span className="text-acid">Poster Matrix</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-concrete-dim sm:text-base">
            Synthesize custom Swiss brutalist silkscreen prints generated live
            on HTML5 Canvas, or load curated festival series editions below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Controls Column (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-hairline bg-bunker p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                CURATED SERIES PRESETS
              </div>
              <div className="mt-3 space-y-2">
                {EDITIONS.map((ed) => (
                  <button
                    key={ed.title}
                    type="button"
                    onClick={() => {
                      setSeed(ed.seed);
                      setMode(ed.mode);
                      setSubdivisions(ed.cols);
                    }}
                    className={`block w-full border px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.18em] ${
                      seed === ed.seed && mode === ed.mode
                        ? "border-acid bg-acid font-bold text-asphalt"
                        : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                    }`}
                  >
                    {ed.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5 border border-hairline bg-bunker p-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                  CHROMATIC INK
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(["acid", "vermilion", "chalk"] as PosterPaletteMode[]).map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] ${
                          mode === m
                            ? "border-acid bg-acid font-bold text-asphalt"
                            : "border-hairline bg-asphalt text-chalk hover:border-chalk/40"
                        }`}
                      >
                        {m}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                  <label htmlFor="studio-grid-slider">GRID SUBDIVISION</label>
                  <span className="text-acid tabular-nums">
                    {subdivisions} COLS
                  </span>
                </div>
                <input
                  id="studio-grid-slider"
                  type="range"
                  min={4}
                  max={18}
                  step={2}
                  value={subdivisions}
                  onChange={(e) => setSubdivisions(Number(e.target.value))}
                  className="mt-2 w-full accent-[#D9FF00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSeed((s) => (s % 9) + 1)}
                  className="inline-flex items-center justify-center gap-2 border border-chalk py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk hover:border-acid hover:text-acid"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Seed #{seed}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAnimated((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 border border-hairline bg-asphalt py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk hover:border-acid"
                >
                  {animated ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-acid" />
                      <span>Freeze Frame</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-acid" />
                      <span>Animate</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex w-full items-center justify-center gap-2 border border-acid bg-acid py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-asphalt hover:border-vermilion hover:bg-vermilion"
              >
                <Download className="h-4 w-4" />
                <span>Export PNG Artifact</span>
              </button>

              {exportedNote && (
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acid">
                  {exportedNote}
                </p>
              )}
            </div>
          </div>

          {/* Poster Viewport (7 cols) */}
          <div className="flex justify-center lg:col-span-7">
            <div className="w-full max-w-[520px]">
              <PosterCanvasEngine
                seed={seed}
                mode={mode}
                subdivisions={subdivisions}
                animated={animated}
                onCanvasReady={handleCanvasReady}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
