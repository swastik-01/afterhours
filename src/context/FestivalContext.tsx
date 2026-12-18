"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { FREQUENCY_PRESETS } from "@/data/afterhours";
import type { FrequencyPreset } from "@/types/festival";

interface FestivalContextValue {
  activePreset: FrequencyPreset;
  setActivePresetId: (id: string) => void;
  savedSetIds: string[];
  toggleSavedSet: (id: string) => void;
}

const FestivalContext = createContext<FestivalContextValue | null>(null);

export function FestivalProvider({ children }: { children: ReactNode }) {
  const [presetId, setPresetId] = useState<string>(FREQUENCY_PRESETS[1].id);
  const [savedSetIds, setSavedSetIds] = useState<string[]>([
    "kessler-v",
    "maren-volt",
    "vortex-protocol",
  ]);

  const activePreset =
    FREQUENCY_PRESETS.find((p) => p.id === presetId) ?? FREQUENCY_PRESETS[1];

  const toggleSavedSet = useCallback((id: string) => {
    setSavedSetIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  return (
    <FestivalContext.Provider
      value={{
        activePreset,
        setActivePresetId: setPresetId,
        savedSetIds,
        toggleSavedSet,
      }}
    >
      {children}
    </FestivalContext.Provider>
  );
}

export function useFestival() {
  const ctx = useContext(FestivalContext);
  if (!ctx) {
    throw new Error("useFestival must be used within FestivalProvider");
  }
  return ctx;
}
