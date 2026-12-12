import type { SafetyState } from "@/lib/safety";

export const STORAGE_VERSION = 1 as const;
export const STORAGE_KEY = "kneura.state.v1";

export type SupportedLanguageCode = "en" | "ml" | "hi" | "ta";
export type SessionComfortRating = "comfortable" | "mild-effort" | "noticed-fatigue";

export interface UserPreferences {
  language: SupportedLanguageCode;
  largeText: boolean;
  voiceGuidanceInterest: boolean;
}

export interface ExerciseSessionRecord {
  id: string;
  exerciseSlug: "sit-to-stand" | "heel-raises" | "mini-squats";
  exerciseName: string;
  completedAt: string;
  completed: boolean;
  durationMinutes: number;
  repetitions?: number;
  comfort: SessionComfortRating;
  clinicianPlanNote: string;
  isSample: boolean;
}

export interface PainLogEntry {
  id: string;
  recordedAt: string;
  /** Subjective self-reported 0-10 scale (not a clinical pain assessment) */
  score: number;
  notes: string;
  isSample: boolean;
}

export interface MobilityLogEntry {
  id: string;
  recordedAt: string;
  /** Everyday user-entered mobility note (not objectively measured clinical ROM) */
  note: string;
  observations: string;
  isSample: boolean;
}

export interface KneuraPersistedState {
  version: typeof STORAGE_VERSION;
  demoMode: boolean;
  lastSection: string;
  preferences: UserPreferences;
  /** Real user session safety state — never overridden by Quick Demo Mode */
  realSafety: SafetyState;
  /** Real user exercise session records — kept strictly isolated from demo data */
  realSessions: ExerciseSessionRecord[];
  /** Clearly labelled sample sessions shown in Demo / Sample Recovery view */
  demoSessions: ExerciseSessionRecord[];
  /** Real user self-reported pain logs */
  realPainLogs: PainLogEntry[];
  /** Isolated sample pain logs */
  demoPainLogs: PainLogEntry[];
  /** Real user everyday mobility notes */
  realMobilityLogs: MobilityLogEntry[];
  /** Isolated sample mobility notes */
  demoMobilityLogs: MobilityLogEntry[];
}

/**
 * Clean storage adapter interface.
 * MVP uses LocalStorageAdapter; future phases can plug in SQLite or IndexedDB
 * without modifying application components or domain logic.
 */
export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
