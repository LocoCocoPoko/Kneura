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
  SessionComfortRating,
  SupportedLanguageCode,
} from "@/lib/storage/types";

interface LogSessionInput {
  exerciseSlug: ExerciseSessionRecord["exerciseSlug"];
  exerciseName: string;
  durationMinutes: number;
  comfort: SessionComfortRating;
  clinicianPlanNote: string;
}

interface KneuraContextValue {
  state: KneuraPersistedState;
  hydrated: boolean;
  recoveredFromCorruption: boolean;
  toggleDemoMode: () => void;
  setDemoMode: (enabled: boolean) => void;
  resetDemoData: () => void;
  submitRealSafetyScreen: (urgentIds: string[], pauseIds: string[]) => void;
  acknowledgeRealPause: () => void;
  confirmRealClinicianContact: () => void;
  logExerciseSession: (input: LogSessionInput) => { ok: boolean; error?: string };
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

  // Reflect large-text accessibility preference on root html element.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.kneuraLargeText = state.preferences.largeText
      ? "true"
      : "false";
  }, [state.preferences.largeText]);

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
    const next = store.resetDemoData();
    setState(next);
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
      // Safety invariant: real exercise sessions require CONTINUE on realSafety, even when Demo Mode is active.
      if (state.realSafety.status !== "CONTINUE") {
        return {
          ok: false,
          error:
            "Complete the Safety Screening Gate with a CONTINUE outcome before logging a real exercise session.",
        };
      }

      const record: ExerciseSessionRecord = {
        id: `session-${Date.now()}`,
        exerciseSlug: input.exerciseSlug,
        exerciseName: input.exerciseName,
        completedAt: new Date().toISOString(),
        durationMinutes: Math.max(1, Math.min(180, Math.round(input.durationMinutes))),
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
      preferences: { ...prev.preferences, largeText: !prev.preferences.largeText },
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
      hydrated,
      recoveredFromCorruption,
      toggleDemoMode,
      setDemoMode,
      resetDemoData,
      submitRealSafetyScreen,
      acknowledgeRealPause,
      confirmRealClinicianContact,
      logExerciseSession,
      setLanguagePreference,
      toggleLargeText,
      toggleVoiceGuidanceInterest,
    }),
    [
      state,
      hydrated,
      recoveredFromCorruption,
      toggleDemoMode,
      setDemoMode,
      resetDemoData,
      submitRealSafetyScreen,
      acknowledgeRealPause,
      confirmRealClinicianContact,
      logExerciseSession,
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
