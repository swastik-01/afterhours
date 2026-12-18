"use client";

import { useState } from "react";
import Image from "next/image";
import { Bookmark, BookmarkCheck, Search } from "lucide-react";
import { ARTIST_LINEUP, FESTIVAL_STAGES } from "@/data/afterhours";
import type { PerformanceFormat, StageId } from "@/types/festival";
import { useFestival } from "@/context/FestivalContext";

const STAGES: ("ALL" | StageId)[] = [
  "ALL",
  "turbine-hall",
  "sub-vault",
  "quad-reactor",
  "roof-concrete",
];

const FORMATS: ("ALL" | PerformanceFormat)[] = [
  "ALL",
  "Live Modular",
  "Hybrid A/V",
  "4-Deck Techno",
  "Electro-Acoustic",
];

export function LineupPageClient() {
  const { savedSetIds, toggleSavedSet } = useFestival();
  const [stageFilter, setStageFilter] = useState<"ALL" | StageId>("ALL");
  const [formatFilter, setFormatFilter] = useState<"ALL" | PerformanceFormat>(
    "ALL"
  );
  const [query, setQuery] = useState("");

  const filtered = ARTIST_LINEUP.filter((a) => {
    const matchStage = stageFilter === "ALL" || a.stageId === stageFilter;
    const matchFormat = formatFilter === "ALL" || a.format === formatFilter;
    const matchQuery =
      !query.trim() ||
      a.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      a.origin.toLowerCase().includes(query.trim().toLowerCase());
    return matchStage && matchFormat && matchQuery;
  });

  return (
    <div className="signal-grid min-h-screen bg-asphalt px-4 pb-24 pt-28 text-chalk sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="border-b border-hairline pb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
            ROSTER ARCHIVE // VOL. IX EDITION
          </div>
          <h1 className="mt-3 font-display text-[clamp(1.85rem,6.5vw,3.8rem)] font-extrabold uppercase leading-none tracking-tight">
            Sonic{" "}
            <span className="text-vermilion">Roster & Chambers</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-concrete-dim sm:text-base">
            Filter every confirmed artist by acoustic chamber, synthesis
            format, or origin and assemble your personal 72-hour running order.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 grid grid-cols-1 gap-4 border border-hairline bg-bunker p-4 lg:grid-cols-12">
          <div className="flex flex-wrap gap-2 lg:col-span-5">
            {STAGES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                aria-pressed={stageFilter === st}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] ${
                  stageFilter === st
                    ? "border-acid bg-acid font-bold text-asphalt"
                    : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                }`}
              >
                {st === "ALL"
                  ? "All Chambers"
                  : FESTIVAL_STAGES.find((s) => s.id === st)?.name ?? st}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-4">
            {FORMATS.map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormatFilter(fmt)}
                aria-pressed={formatFilter === fmt}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] ${
                  formatFilter === fmt
                    ? "border-vermilion bg-vermilion font-bold text-asphalt"
                    : "border-hairline bg-asphalt text-concrete-dim hover:text-chalk"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-concrete-dim" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search artist or city..."
                aria-label="Search lineup artists"
                className="w-full border border-hairline bg-asphalt py-2 pl-9 pr-3 font-mono text-xs text-chalk placeholder:text-concrete-dim/60 focus:border-acid focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Filtered Artist Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((artist) => {
            const saved = savedSetIds.includes(artist.id);
            return (
              <article
                key={artist.id}
                className="flex flex-col border border-hairline bg-bunker"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-hairline bg-asphalt">
                  <Image
                    src={artist.image}
                    alt={`${artist.name} stage lighting preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="eager"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3 border border-acid bg-asphalt/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                    {artist.code} · {artist.format}
                  </div>
                  <div className="absolute right-3 top-3 border border-hairline bg-asphalt/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-chalk tabular-nums">
                    {artist.day} · {artist.windowLabel}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-chalk sm:text-3xl">
                        {artist.name}
                      </h2>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">
                        {artist.origin}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-concrete-dim">
                      {artist.manifesto}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-concrete-dim">
                      {artist.stageName} ·{" "}
                      <span className="text-acid">{artist.bpm}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSavedSet(artist.id)}
                      aria-pressed={saved}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                        saved
                          ? "border-acid bg-acid font-bold text-asphalt"
                          : "border-hairline text-chalk hover:border-acid"
                      }`}
                    >
                      {saved ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          <span>Bookmark</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Acoustic Chambers Architectural Matrix */}
        <section className="mt-20 border-t border-hairline pt-14">
          <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
            ARCHITECTURAL SOUND SPEC // 4 TUNED CHAMBERS
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FESTIVAL_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="border border-hairline bg-bunker p-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                  {stage.code} · CAP {stage.capacity}
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-chalk">
                  {stage.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-concrete-dim">
                  {stage.architecture}
                </p>
                <div className="mt-4 border-t border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-acid">
                  {stage.soundSystem}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
