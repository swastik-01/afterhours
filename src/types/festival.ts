export type StageId =
  | "turbine-hall"
  | "sub-vault"
  | "quad-reactor"
  | "roof-concrete";

export type FrequencyMode = "sub" | "pulse" | "modular" | "granular";

export interface FrequencyPreset {
  id: string;
  label: string;
  shortLabel: string;
  hz: number;
  bpm: number;
  mode: FrequencyMode;
  stageFocus: string;
  accent: string;
  summary: string;
}

export interface FestivalStage {
  id: StageId;
  code: string;
  name: string;
  frequencyBand: string;
  soundSystem: string;
  capacity: string;
  architecture: string;
  image: string;
  accentColor: string;
}

export type FestivalDay = "FRI" | "SAT" | "SUN";
export type PerformanceFormat =
  | "Live Modular"
  | "Hybrid A/V"
  | "4-Deck Techno"
  | "Electro-Acoustic";

export interface ArtistSlot {
  id: string;
  code: string;
  name: string;
  origin: string;
  day: FestivalDay;
  windowLabel: string;
  stageId: StageId;
  stageName: string;
  format: PerformanceFormat;
  bpm: string;
  freqBand: string;
  manifesto: string;
  image: string;
}

export interface PassTier {
  id: string;
  code: string;
  name: string;
  accessWindow: string;
  priceEur: number;
  availability: string;
  perks: string[];
}
