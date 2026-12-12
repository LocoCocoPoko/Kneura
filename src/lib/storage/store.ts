import { createInitialSafetyState, type SafetyState, type SafetyStatus } from "@/lib/safety";
import { createDemoSeedSessions } from "@/data/demo-seed";
import { LocalStorageAdapter } from "./adapters";
import {
  STORAGE_KEY,
  STORAGE_VERSION,
  type ExerciseSessionRecord,
  type KneuraPersistedState,
  type SessionComfortRating,
  type StorageAdapter,
  type SupportedLanguageCode,
  type UserPreferences,
} from "./types";

const VALID_STATUSES = new Set<SafetyStatus>([
  "UNSCREENED",
  "CONTINUE",
  "PAUSE",
  "URGENT_MEDICAL_ASSESSMENT",
]);

const VALID_LANGUAGES = new Set<SupportedLanguageCode>(["en", "ml", "hi", "ta"]);
const VALID_COMFORT = new Set<SessionComfortRating>([
  "comfortable",
  "mild-effort",
  "noticed-fatigue",
]);
const VALID_EXERCISES = new Set(["sit-to-stand", "heel-raises", "mini-squats"]);

export function createDefaultState(): KneuraPersistedState {
  return {
    version: STORAGE_VERSION,
    demoMode: false,
    lastSection: "/",
    preferences: {
      language: "en",
      largeText: false,
      voiceGuidanceInterest: false,
    },
    realSafety: createInitialSafetyState(),
    realSessions: [],
    demoSessions: createDemoSeedSessions(),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function sanitizeSafetyState(value: unknown): SafetyState {
  const fallback = createInitialSafetyState();
  if (!isRecord(value)) return fallback;

  const status =
    typeof value.status === "string" && VALID_STATUSES.has(value.status as SafetyStatus)
      ? (value.status as SafetyStatus)
      : "UNSCREENED";

  return {
    status,
    selectedUrgentIds: sanitizeStringArray(value.selectedUrgentIds),
    selectedPauseIds: sanitizeStringArray(value.selectedPauseIds),
    evaluatedAt: typeof value.evaluatedAt === "string" ? value.evaluatedAt : null,
    pauseAcknowledged: Boolean(value.pauseAcknowledged),
    pauseAcknowledgedAt:
      typeof value.pauseAcknowledgedAt === "string" ? value.pauseAcknowledgedAt : null,
    clinicianContactConfirmed: Boolean(value.clinicianContactConfirmed),
    clinicianContactConfirmedAt:
      typeof value.clinicianContactConfirmedAt === "string"
        ? value.clinicianContactConfirmedAt
        : null,
  };
}

function sanitizePreferences(value: unknown): UserPreferences {
  if (!isRecord(value)) {
    return { language: "en", largeText: false, voiceGuidanceInterest: false };
  }
  const language =
    typeof value.language === "string" &&
    VALID_LANGUAGES.has(value.language as SupportedLanguageCode)
      ? (value.language as SupportedLanguageCode)
      : "en";

  return {
    language,
    largeText: Boolean(value.largeText),
    voiceGuidanceInterest: Boolean(value.voiceGuidanceInterest),
  };
}

function sanitizeSessions(
  value: unknown,
  forceSampleFlag: boolean
): ExerciseSessionRecord[] {
  if (!Array.isArray(value)) return [];
  const results: ExerciseSessionRecord[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    if (
      typeof item.id !== "string" ||
      typeof item.exerciseSlug !== "string" ||
      !VALID_EXERCISES.has(item.exerciseSlug) ||
      typeof item.exerciseName !== "string" ||
      typeof item.completedAt !== "string"
    ) {
      continue;
    }
    const duration =
      typeof item.durationMinutes === "number" &&
      Number.isFinite(item.durationMinutes) &&
      item.durationMinutes >= 1 &&
      item.durationMinutes <= 180
        ? Math.round(item.durationMinutes)
        : 10;

    const comfort: SessionComfortRating =
      typeof item.comfort === "string" &&
      VALID_COMFORT.has(item.comfort as SessionComfortRating)
        ? (item.comfort as SessionComfortRating)
        : "comfortable";

    results.push({
      id: item.id,
      exerciseSlug: item.exerciseSlug as ExerciseSessionRecord["exerciseSlug"],
      exerciseName: item.exerciseName,
      completedAt: item.completedAt,
      durationMinutes: duration,
      comfort,
      clinicianPlanNote:
        typeof item.clinicianPlanNote === "string"
          ? item.clinicianPlanNote.slice(0, 300)
          : "",
      isSample: forceSampleFlag,
    });
  }
  return results;
}

export function parseAndValidateState(raw: string | null): {
  state: KneuraPersistedState;
  recoveredFromCorruption: boolean;
} {
  if (!raw) {
    return { state: createDefaultState(), recoveredFromCorruption: false };
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== STORAGE_VERSION) {
      return { state: createDefaultState(), recoveredFromCorruption: true };
    }

    const demoSessions =
      Array.isArray(parsed.demoSessions) && parsed.demoSessions.length > 0
        ? sanitizeSessions(parsed.demoSessions, true)
        : createDemoSeedSessions();

    return {
      recoveredFromCorruption: false,
      state: {
        version: STORAGE_VERSION,
        demoMode: Boolean(parsed.demoMode),
        lastSection:
          typeof parsed.lastSection === "string" && parsed.lastSection.startsWith("/")
            ? parsed.lastSection
            : "/",
        preferences: sanitizePreferences(parsed.preferences),
        realSafety: sanitizeSafetyState(parsed.realSafety),
        realSessions: sanitizeSessions(parsed.realSessions, false),
        demoSessions,
      },
    };
  } catch {
    return { state: createDefaultState(), recoveredFromCorruption: true };
  }
}

export interface KneuraStore {
  read(): KneuraPersistedState;
  readWithStatus(): { state: KneuraPersistedState; recoveredFromCorruption: boolean };
  write(state: KneuraPersistedState): void;
  update(updater: (current: KneuraPersistedState) => KneuraPersistedState): KneuraPersistedState;
  resetDemoData(): KneuraPersistedState;
  resetAllPreservingUrgentLock(): KneuraPersistedState;
  clearStorageForTests(): void;
}

export function createKneuraStore(
  adapter: StorageAdapter = new LocalStorageAdapter()
): KneuraStore {
  function readWithStatus() {
    const raw = adapter.getItem(STORAGE_KEY);
    const result = parseAndValidateState(raw);
    if (result.recoveredFromCorruption) {
      adapter.setItem(STORAGE_KEY, JSON.stringify(result.state));
    }
    return result;
  }

  function read(): KneuraPersistedState {
    return readWithStatus().state;
  }

  function write(state: KneuraPersistedState): void {
    const normalized: KneuraPersistedState = {
      ...state,
      version: STORAGE_VERSION,
    };
    adapter.setItem(STORAGE_KEY, JSON.stringify(normalized));
  }

  function update(
    updater: (current: KneuraPersistedState) => KneuraPersistedState
  ): KneuraPersistedState {
    const current = read();
    const next = updater(current);
    write(next);
    return next;
  }

  function resetDemoData(): KneuraPersistedState {
    return update((current) => ({
      ...current,
      demoSessions: createDemoSeedSessions(),
    }));
  }

  /**
   * Resets non-safety user preferences and real logs if requested, while preserving
   * an active real-session URGENT safety lock so urgent restrictions cannot be bypassed.
   */
  function resetAllPreservingUrgentLock(): KneuraPersistedState {
    const current = read();
    const fresh = createDefaultState();
    const preservedSafety =
      current.realSafety.status === "URGENT_MEDICAL_ASSESSMENT"
        ? current.realSafety
        : fresh.realSafety;
    const next: KneuraPersistedState = {
      ...fresh,
      realSafety: preservedSafety,
    };
    write(next);
    return next;
  }

  function clearStorageForTests(): void {
    adapter.removeItem(STORAGE_KEY);
  }

  return {
    read,
    readWithStatus,
    write,
    update,
    resetDemoData,
    resetAllPreservingUrgentLock,
    clearStorageForTests,
  };
}
