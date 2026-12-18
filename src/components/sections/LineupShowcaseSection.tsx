"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bookmark, BookmarkCheck } from "lucide-react";
import { ARTIST_LINEUP } from "@/data/afterhours";
import { useFestival } from "@/context/FestivalContext";

export function LineupShowcaseSection() {
  const { savedSetIds, toggleSavedSet } = useFestival();
  const featured = ARTIST_LINEUP.slice(0, 7);
  const [selectedArtistId, setSelectedArtistId] = useState<string>(
    featured[0].id
  );

  const activeArtist =
    featured.find((a) => a.id === selectedArtistId) ?? featured[0];
  const isSaved = savedSetIds.includes(activeArtist.id);

  return (
    <section
      id="lineup"
      className="scroll-mt-16 border-b border-hairline bg-asphalt px-4 py-20 text-chalk sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
              CHAPTER 02 // SONIC ROSTER & CHAMBERS
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,6vw,3.35rem)] font-extrabold uppercase leading-none tracking-tight">
              Ten artists tuned{" "}
              <span className="text-vermilion">to raw concrete.</span>
            </h2>
          </div>

          <Link
            href="/lineup"
            className="inline-flex items-center gap-2 border border-acid px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-acid transition-colors hover:bg-acid hover:text-asphalt"
          >
            <span>Explore Full Roster ({ARTIST_LINEUP.length})</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Interactive Split Roster Index + Live Stage Plate Dossier */}
        <div className="mt-10 grid grid-cols-1 border border-hairline lg:grid-cols-12">
          {/* Left Artist Index Rows (7 cols) */}
          <div className="divide-y divide-hairline border-b border-hairline lg:col-span-7 lg:border-b-0 lg:border-r">
            {featured.map((artist) => {
              const selected = artist.id === activeArtist.id;
              const starred = savedSetIds.includes(artist.id);
              return (
                <div
                  key={artist.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-4 py-4 transition-colors sm:px-6 ${
                    selected ? "bg-bunker" : "bg-asphalt hover:bg-bunker/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedArtistId(artist.id)}
                    onMouseEnter={() => setSelectedArtistId(artist.id)}
                    className="flex flex-1 flex-wrap items-baseline gap-x-4 gap-y-1 text-left"
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        selected ? "text-acid" : "text-concrete-dim"
                      }`}
                    >
                      {artist.code}
                    </span>
                    <span
                      className={`font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl ${
                        selected ? "text-acid" : "text-chalk"
                      }`}
                    >
                      {artist.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-concrete-dim">
                      {artist.origin}
                    </span>
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-concrete-dim sm:inline">
                      {artist.day} · {artist.stageName}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavedSet(artist.id)}
                      aria-pressed={starred}
                      aria-label={
                        starred
                          ? `Remove ${artist.name} from My Order`
                          : `Save ${artist.name} to My Order`
                      }
                      className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
                        starred
                          ? "border-acid bg-acid text-asphalt"
                          : "border-hairline text-concrete-dim hover:border-chalk hover:text-chalk"
                      }`}
                    >
                      {starred ? (
                        <BookmarkCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Live Stage Plate Preview & Artist Dossier (5 cols) */}
          <div className="flex flex-col justify-between bg-bunker lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-asphalt">
              <Image
                src={activeArtist.image}
                alt={`${activeArtist.stageName} lighting study for ${activeArtist.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="eager"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 border border-acid bg-asphalt/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                {activeArtist.stageName} · {activeArtist.day}
              </div>
              <div className="absolute bottom-3 right-3 border border-hairline bg-asphalt/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk tabular-nums">
                {activeArtist.windowLabel}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim">
                <span>FORMAT: {activeArtist.format}</span>
                <span className="text-vermilion">{activeArtist.freqBand}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-chalk">
                {activeArtist.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-concrete-dim">
                {activeArtist.manifesto}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.18em]">
                <div>
                  <span className="text-concrete-dim">TEMPO RANGE</span>
                  <div className="mt-1 text-chalk tabular-nums">
                    {activeArtist.bpm}
                  </div>
                </div>
                <div>
                  <span className="text-concrete-dim">CHAMBER</span>
                  <div className="mt-1 text-acid">{activeArtist.stageName}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleSavedSet(activeArtist.id)}
                className={`mt-6 w-full border py-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${
                  isSaved
                    ? "border-acid bg-acid text-asphalt"
                    : "border-chalk text-chalk hover:border-acid hover:text-acid"
                }`}
              >
                {isSaved ? "LOCKED IN MY RUNNING ORDER" : "+ ADD TO MY RUNNING ORDER"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
