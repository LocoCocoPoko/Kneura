"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  acknowledgePauseWarning,
  applySafetyEvaluation,
  confirmClinicianContacted,
} from "@/lib/safety";
import { createDefaultState, createKneuraStore } from "@/lib/storage/store";
import type {
  ExerciseSessionRecord,
  KneuraPersistedState,
  MobilityLogEntry,
  PainLogEntry,
  SessionComfortRating,
  SupportedLanguageCode,
} from "@/lib/storage/types";
import { resolveLocale, type LocaleDictionary } from "@/locales";

export interface LogSessionInput {
  exerciseSlug: ExerciseSessionRecord["exerciseSlug"];
  exerciseName: string;
  durationMinutes: number;
  completed?: boolean;
  repetitions?: number;
  comfort: SessionComfortRating;
  clinicianPlanNote: string;
  /** When true, writes to isolated demoSessions instead of realSessions */
  targetSample?: boolean;
}

interface KneuraContextValue {
  state: KneuraPersistedState;
  locale: LocaleDictionary;
  hydrated: boolean;
  recoveredFromCorruption: boolean;
  toggleDemoMode: () => void;
  setDemoMode: (enabled: boolean) => void;
  resetDemoData: () => void;
  submitRealSafetyScreen: (urgentIds: string[], pauseIds: string[]) => void;
  acknowledgeRealPause: () => void;
  confirmRealClinicianContact: () => void;
  logExerciseSession: (input: LogSessionInput) => { ok: boolean; error?: string };
  logRecoveryExerciseEntry: (input: Omit<LogSessionInput, "comfort"> & { comfort?: SessionComfortRating }) => void;
  logPainEntry: (score: number, notes: string, targetSample?: boolean) => void;
  logMobilityEntry: (note: string, observations: string, targetSample?: boolean) => void;
  setLanguagePreference: (lang: SupportedLanguageCode) => void;
  toggleLargeText: () => void;
  toggleVoiceGuidanceInterest: () => void;
}

const KneuraContext = createContext<KneuraContextValue | null>(null);

export function KneuraProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const store = useMemo(() => createKneuraStore(), []);
  const [state, setState] = useState<KneuraPersistedState>(() => createDefaultState());
  const [hydrated, setHydrated] = useState(false);
  const [recoveredFromCorruption, setRecoveredFromCorruption] = useState(false);

  const locale = useMemo(
    () => resolveLocale(state.preferences.language),
    [state.preferences.language]
  );

  // Hydrate strictly on the client to avoid SSR localStorage access or hydration mismatches.
  useEffect(() => {
    const result = store.readWithStatus();
    setState(result.state);
    setRecoveredFromCorruption(result.recoveredFromCorruption);
    setHydrated(true);
  }, [store]);

  // Persist last visited navigation section after hydration.
  useEffect(() => {
    if (!hydrated || !pathname) return;
    setState((prev) => {
      if (prev.lastSection === pathname) return prev;
      const next = { ...prev, lastSection: pathname };
      store.write(next);
      return next;
    });
  }, [hydrated, pathname, store]);

  // Reflect large-text & language preferences on root html element.
  useEffect(() => {
    if (!hydrated || typeof document === "undefined") return;
    document.documentElement.classList.toggle("kneura-large-text", state.preferences.largeText);
    document.documentElement.lang = locale.code;
  }, [hydrated, state.preferences.largeText, locale.code]);

  const mutate = useCallback(
    (updater: (current: KneuraPersistedState) => KneuraPersistedState) => {
      setState((prev) => {
        const next = updater(prev);
        store.write(next);
        return next;
      });
    },
    [store]
  );

  const toggleDemoMode = useCallback(() => {
    mutate((prev) => ({ ...prev, demoMode: !prev.demoMode }));
  }, [mutate]);

  const setDemoMode = useCallback(
    (enabled: boolean) => {
      mutate((prev) => ({ ...prev, demoMode: enabled }));
    },
    [mutate]
  );

  const resetDemoData = useCallback(() => {
    const updated = store.resetDemoData();
    setState(updated);
  }, [store]);

  const submitRealSafetyScreen = useCallback(
    (urgentIds: string[], pauseIds: string[]) => {
      mutate((prev) => ({
        ...prev,
        realSafety: applySafetyEvaluation(prev.realSafety, urgentIds, pauseIds),
      }));
    },
    [mutate]
  );

  const acknowledgeRealPause = useCallback(() => {
    mutate((prev) => ({
      ...prev,
      realSafety: acknowledgePauseWarning(prev.realSafety),
    }));
  }, [mutate]);

  const confirmRealClinicianContact = useCallback(() => {
    mutate((prev) => ({
      ...prev,
      realSafety: confirmClinicianContacted(prev.realSafety),
    }));
  }, [mutate]);

  const logExerciseSession = useCallback(
    (input: LogSessionInput): { ok: boolean; error?: string } => {
      if (input.targetSample) {
        const sampleRecord: ExerciseSessionRecord = {
          id: `demo-session-${Date.now()}`,
          exerciseSlug: input.exerciseSlug,
          exerciseName: input.exerciseName,
          completedAt: new Date().toISOString(),
          completed: input.completed ?? true,
          durationMinutes: Math.max(1, Math.min(180, Math.round(input.durationMinutes))),
          repetitions: input.repetitions,
          comfort: input.comfort,
          clinicianPlanNote: input.clinicianPlanNote.trim().slice(0, 300),
          isSample: true,
        };
        mutate((prev) => ({
          ...prev,
          demoSessions: [sampleRecord, ...prev.demoSessions],
        }));
        return { ok: true };
      }

      if (state.realSafety.status !== "CONTINUE") {
        return {
          ok: false,
          error:
            "Complete the Pre-Session Safety Screening Gate with a CONTINUE outcome before logging a real exercise session.",
        };
      }
      const record: ExerciseSessionRecord = {
        id: `session-${Date.now()}`,
        exerciseSlug: input.exerciseSlug,
        exerciseName: input.exerciseName,
        completedAt: new Date().toISOString(),
        completed: input.completed ?? true,
        durationMinutes: Math.max(1, Math.min(180, Math.round(input.durationMinutes))),
        repetitions: input.repetitions,
        comfort: input.comfort,
        clinicianPlanNote: input.clinicianPlanNote.trim().slice(0, 300),
        isSample: false,
      };
      mutate((prev) => ({
        ...prev,
        realSessions: [record, ...prev.realSessions],
      }));
      return { ok: true };
    },
    [mutate, state.realSafety.status]
  );

  const logRecoveryExerciseEntry = useCallback(
    (input: Omit<LogSessionInput, "comfort"> & { comfort?: SessionComfortRating }) => {
      const isSample = Boolean(input.targetSample);
      const record: ExerciseSessionRecord = {
        id: `${isSample ? "demo" : "real"}-session-${Date.now()}`,
        exerciseSlug: input.exerciseSlug,
        exerciseName: input.exerciseName,
        completedAt: new Date().toISOString(),
        completed: input.completed ?? true,
        durationMinutes: Math.max(1, Math.min(180, Math.round(input.durationMinutes))),
        repetitions: input.repetitions,
        comfort: input.comfort ?? "comfortable",
        clinicianPlanNote: input.clinicianPlanNote.trim().slice(0, 300),
        isSample,
      };
      mutate((prev) =>
        isSample
          ? { ...prev, demoSessions: [record, ...prev.demoSessions] }
          : { ...prev, realSessions: [record, ...prev.realSessions] }
      );
    },
    [mutate]
  );

  const logPainEntry = useCallback(
    (score: number, notes: string, targetSample = false) => {
      const entry: PainLogEntry = {
        id: `${targetSample ? "demo" : "real"}-pain-${Date.now()}`,
        recordedAt: new Date().toISOString(),
        score: Math.max(0, Math.min(10, Math.round(score))),
        notes: notes.trim().slice(0, 300),
        isSample: targetSample,
      };
      mutate((prev) =>
        targetSample
          ? { ...prev, demoPainLogs: [entry, ...prev.demoPainLogs] }
          : { ...prev, realPainLogs: [entry, ...prev.realPainLogs] }
      );
    },
    [mutate]
  );

  const logMobilityEntry = useCallback(
    (note: string, observations: string, targetSample = false) => {
      if (!note.trim()) return;
      const entry: MobilityLogEntry = {
        id: `${targetSample ? "demo" : "real"}-mob-${Date.now()}`,
        recordedAt: new Date().toISOString(),
        note: note.trim().slice(0, 240),
        observations: observations.trim().slice(0, 300),
        isSample: targetSample,
      };
      mutate((prev) =>
        targetSample
          ? { ...prev, demoMobilityLogs: [entry, ...prev.demoMobilityLogs] }
          : { ...prev, realMobilityLogs: [entry, ...prev.realMobilityLogs] }
      );
    },
    [mutate]
  );

  const setLanguagePreference = useCallback(
    (language: SupportedLanguageCode) => {
      mutate((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, language },
      }));
    },
    [mutate]
  );

  const toggleLargeText = useCallback(() => {
    mutate((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        largeText: !prev.preferences.largeText,
      },
    }));
  }, [mutate]);

  const toggleVoiceGuidanceInterest = useCallback(() => {
    mutate((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        voiceGuidanceInterest: !prev.preferences.voiceGuidanceInterest,
      },
    }));
  }, [mutate]);

  const value = useMemo<KneuraContextValue>(
    () => ({
      state,
      locale,
      hydrated,
      recoveredFromCorruption,
      toggleDemoMode,
      setDemoMode,
      resetDemoData,
      submitRealSafetyScreen,
      acknowledgeRealPause,
      confirmRealClinicianContact,
      logExerciseSession,
      logRecoveryExerciseEntry,
      logPainEntry,
      logMobilityEntry,
      setLanguagePreference,
      toggleLargeText,
      toggleVoiceGuidanceInterest,
    }),
    [
      state,
      locale,
      hydrated,
      recoveredFromCorruption,
      toggleDemoMode,
      setDemoMode,
      resetDemoData,
      submitRealSafetyScreen,
      acknowledgeRealPause,
      confirmRealClinicianContact,
      logExerciseSession,
      logRecoveryExerciseEntry,
      logPainEntry,
      logMobilityEntry,
      setLanguagePreference,
      toggleLargeText,
      toggleVoiceGuidanceInterest,
    ]
  );

  return <KneuraContext.Provider value={value}>{children}</KneuraContext.Provider>;
}

export function useKneura(): KneuraContextValue {
  const ctx = useContext(KneuraContext);
  if (!ctx) {
    throw new Error("useKneura must be used within KneuraProvider");
  }
  return ctx;
}
