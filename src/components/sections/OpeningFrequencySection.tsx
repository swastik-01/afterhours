"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Activity,
  Compass,
  Expand,
  Radio,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FREQUENCY_PRESETS } from "@/data/afterhours";
import { useFestival } from "@/context/FestivalContext";
import { usePrefersReducedMotion } from "@/hooks/useDeviceCapabilities";
import { useSignalSynth } from "@/lib/audio/useSignalSynth";
import { SonicMonolithStage } from "@/components/three/SonicMonolithStage";

export function OpeningFrequencySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { activePreset, setActivePresetId } = useFestival();
  const synth = useSignalSynth(activePreset.hz, activePreset.bpm);

  const [splitHarmonics, setSplitHarmonics] = useState(false);
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [force2DScope, setForce2DScope] = useState(false);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".ah-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="signal"
      ref={sectionRef}
      className="signal-grid scroll-mt-16 border-b border-hairline bg-asphalt px-4 pb-12 pt-22 text-chalk sm:px-8 lg:px-10 lg:pt-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Brutalist Two-Column Opening Stage */}
        <div className="grid grid-cols-1 border border-hairline lg:grid-cols-12">
          {/* Left Expressive Kinetic Typography Column (6 cols) */}
          <div className="flex min-w-0 flex-col justify-between border-b border-hairline bg-asphalt p-5 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <div className="ah-reveal flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span className="text-acid">
                  TRANSMISSION // OCT 16–19 · 72H NON-STOP
                </span>
                <span className="text-concrete-dim">SECTOR IX · BASIN</span>
              </div>

              <h1 className="ah-reveal mt-6 font-display text-[clamp(1.75rem,6.5vw,2.65rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-chalk lg:text-[clamp(2.25rem,3.05vw,3.15rem)]">
                ENTER A{" "}
                <span className="text-acid">DIFFERENT</span>{" "}
                <span className="block text-vermilion">FREQUENCY.</span>
              </h1>

              <p className="ah-reveal mt-5 max-w-xl text-sm leading-relaxed text-concrete-dim sm:text-base">
                Ten sculptural artists, four acoustically isolated chambers, and
                a zero-curfew sound pressure laboratory. Tune the WebGL cymatic
                resonator below or trigger the live synthesized signal engine.
              </p>
            </div>

            {/* Interactive Frequency Band Matrix */}
            <div className="ah-reveal mt-8">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                <span>SELECT RESONANT FREQUENCY BAND</span>
                <span className="tabular-nums text-acid">
                  {activePreset.hz} HZ // {activePreset.bpm} BPM
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {FREQUENCY_PRESETS.map((preset) => {
                  const selected = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActivePresetId(preset.id)}
                      aria-pressed={selected}
                      className={`border px-3.5 py-3 text-left transition-colors ${
                        selected
                          ? "border-acid bg-acid text-asphalt"
                          : "border-hairline bg-bunker text-chalk hover:border-chalk/50"
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                        {preset.shortLabel}
                      </div>
                      <div
                        className={`mt-1 font-sans text-xs ${
                          selected ? "text-asphalt/80" : "text-concrete-dim"
                        }`}
                      >
                        {preset.stageFocus}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Action Row: Web Audio Synth + Navigation CTAs */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={synth.toggle}
                  aria-pressed={synth.playing}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                    synth.playing
                      ? "border-vermilion bg-vermilion text-asphalt"
                      : "border-chalk bg-chalk text-asphalt hover:border-acid hover:bg-acid"
                  }`}
                >
                  {synth.playing ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>Mute Synth ({activePreset.hz} Hz)</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Play Live Signal</span>
                    </>
                  )}
                </button>

                <a
                  href="#timetable"
                  className="inline-flex items-center gap-2 border border-hairline bg-bunker px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk hover:border-acid hover:text-acid"
                >
                  <Radio className="h-3.5 w-3.5 text-acid" />
                  <span>Timetable Matrix</span>
                </a>

                <Link
                  href="/tickets"
                  className="inline-flex items-center gap-2 border border-hairline bg-bunker px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk hover:border-vermilion hover:text-vermilion"
                >
                  <span>Festival Passes</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Live 3D Cymatic Resonator Viewport (6 cols) */}
          <div className="flex flex-col bg-bunker lg:col-span-6">
            <div className="relative h-[400px] w-full overflow-hidden border-b border-hairline bg-asphalt sm:h-[460px] lg:h-[505px]">
              <SonicMonolithStage
                preset={activePreset}
                splitHarmonics={splitHarmonics}
                orbitEnabled={orbitEnabled}
                force2DScope={force2DScope}
                reducedMotion={reducedMotion}
              />

              {/* Live HUD Telemetry Badge */}
              <div className="pointer-events-none absolute left-4 top-4 border border-hairline bg-asphalt/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk">
                STAGE: {activePreset.stageFocus} ·{" "}
                <span style={{ color: activePreset.accent }}>
                  {activePreset.hz} HZ
                </span>
              </div>
            </div>

            {/* 3D Interaction Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSplitHarmonics((v) => !v)}
                  aria-pressed={splitHarmonics}
                  className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    splitHarmonics
                      ? "border-vermilion bg-vermilion font-bold text-asphalt"
                      : "border-hairline bg-asphalt text-chalk hover:border-acid"
                  }`}
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>
                    {splitHarmonics ? "Collapse Harmonics" : "Deconstruct Core"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrbitEnabled((v) => !v)}
                  aria-pressed={orbitEnabled}
                  className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    orbitEnabled
                      ? "border-acid bg-acid font-bold text-asphalt"
                      : "border-hairline bg-asphalt text-chalk hover:border-acid"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{orbitEnabled ? "360° Orbit On" : "360° Orbit"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setForce2DScope((v) => !v)}
                aria-pressed={force2DScope}
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  force2DScope
                    ? "border-acid bg-acid font-bold text-asphalt"
                    : "border-hairline bg-asphalt text-concrete-dim hover:text-chalk"
                }`}
              >
                <Activity className="h-3.5 w-3.5" />
                <span>
                  {force2DScope ? "3D WebGL Resonator" : "2D Signal Scope"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* High-Contrast Kinetic Signal Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-bunker px-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="text-acid">
            {"/// QUAD-ARRAY PRESSURE LAB · 108 dB CALIBRATED CEILING"}
          </span>
          <span className="text-concrete-dim">
            {activePreset.summary}
          </span>
        </div>
      </div>
    </section>
  );
}
