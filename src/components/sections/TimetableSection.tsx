"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck, Trash2 } from "lucide-react";
import { ARTIST_LINEUP } from "@/data/afterhours";
import type { FestivalDay } from "@/types/festival";
import { useFestival } from "@/context/FestivalContext";

const DAYS: { id: FestivalDay; label: string }[] = [
  { id: "FRI", label: "Night 01 · FRI" },
  { id: "SAT", label: "Peak 02 · SAT" },
  { id: "SUN", label: "Closing 03 · SUN" },
];

export function TimetableSection() {
  const [day, setDay] = useState<FestivalDay>("FRI");
  const { savedSetIds, toggleSavedSet } = useFestival();

  const daySlots = ARTIST_LINEUP.filter((slot) => slot.day === day);
  const savedArtists = ARTIST_LINEUP.filter((slot) =>
    savedSetIds.includes(slot.id)
  );

  return (
    <section
      id="timetable"
      className="signal-grid scroll-mt-16 border-b border-hairline bg-bunker px-4 py-20 text-chalk sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-acid">
              CHAPTER 03 // 72-HOUR EVENT SCHEDULE
            </div>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,6vw,3.35rem)] font-extrabold uppercase leading-none tracking-tight">
              Zero curfew{" "}
              <span className="text-acid">signal timetable.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Festival Day Schedule Selector"
            className="flex flex-wrap gap-2"
          >
            {DAYS.map((tab) => {
              const selected = day === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setDay(tab.id)}
                  className={`border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    selected
                      ? "border-acid bg-acid font-bold text-asphalt"
                      : "border-hairline bg-asphalt text-chalk hover:border-chalk/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Stage Schedule Matrix (8 cols) */}
          <div className="border border-hairline bg-asphalt lg:col-span-8">
            <div className="grid grid-cols-12 border-b border-hairline bg-steel/60 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-concrete-dim sm:px-6">
              <span className="col-span-4 sm:col-span-3">Window</span>
              <span className="col-span-5 sm:col-span-4">Artist / Signal</span>
              <span className="hidden sm:col-span-3 sm:inline">Chamber</span>
              <span className="col-span-3 text-right sm:col-span-2">Order</span>
            </div>

            <div className="divide-y divide-hairline">
              {daySlots.map((slot) => {
                const saved = savedSetIds.includes(slot.id);
                return (
                  <div
                    key={slot.id}
                    className={`grid grid-cols-12 items-center gap-2 px-4 py-5 transition-colors sm:px-6 ${
                      saved ? "bg-bunker/90" : "hover:bg-bunker/50"
                    }`}
                  >
                    <div className="col-span-4 font-mono text-xs uppercase tracking-[0.12em] text-acid tabular-nums sm:col-span-3">
                      {slot.windowLabel}
                    </div>

                    <div className="col-span-5 sm:col-span-4">
                      <div className="font-display text-lg font-extrabold uppercase tracking-tight text-chalk sm:text-xl">
                        {slot.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-concrete-dim">
                        {slot.format} · {slot.bpm}
                      </div>
                    </div>

                    <div className="hidden font-mono text-xs uppercase tracking-[0.14em] text-chalk sm:col-span-3 sm:block">
                      {slot.stageName}
                    </div>

                    <div className="col-span-3 text-right sm:col-span-2">
                      <button
                        type="button"
                        onClick={() => toggleSavedSet(slot.id)}
                        aria-pressed={saved}
                        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          saved
                            ? "border-acid bg-acid font-bold text-asphalt"
                            : "border-hairline text-chalk hover:border-acid hover:text-acid"
                        }`}
                      >
                        {saved ? (
                          <>
                            <BookmarkCheck className="h-3 w-3" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-3 w-3" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Personal Running Order Drawer Summary (4 cols) */}
          <div className="flex flex-col justify-between border border-hairline bg-asphalt p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-vermilion">
                  PERSONAL SIGNAL BRIEFING
                </span>
                <span className="border border-acid bg-acid px-2 py-0.5 font-mono text-[10px] font-bold text-asphalt tabular-nums">
                  {savedArtists.length} SETS
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight">
                My Running Order
              </h3>

              {savedArtists.length === 0 ? (
                <p className="mt-4 border border-hairline bg-bunker p-4 font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-concrete-dim">
                  No sets bookmarked yet. Select any transmission window on the
                  left to build your festival route.
                </p>
              ) : (
                <ul className="mt-4 divide-y divide-hairline border-t border-hairline">
                  {savedArtists.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-acid tabular-nums">
                          {item.day} · {item.windowLabel}
                        </div>
                        <div className="mt-0.5 font-display text-base font-bold uppercase text-chalk">
                          {item.name}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-concrete-dim">
                          {item.stageName}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSavedSet(item.id)}
                        aria-label={`Remove ${item.name} from Running Order`}
                        className="inline-flex h-8 w-8 items-center justify-center border border-hairline text-concrete-dim hover:border-vermilion hover:text-vermilion"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 border-t border-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-concrete-dim">
              DOORS OPEN FRI 21:00 CET · SOUNDCHECK LOCKED ACROSS ALL FOUR
              CHAMBERS.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
