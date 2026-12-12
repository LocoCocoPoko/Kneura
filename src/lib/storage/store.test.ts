import { describe, expect, it } from "vitest";
import { applySafetyEvaluation } from "@/lib/safety";
import { MemoryStorageAdapter } from "./adapters";
import { createKneuraStore } from "./store";
import { STORAGE_KEY } from "./types";

describe("KneuraStore — persistence, corruption recovery & isolation", () => {
  it("returns safe defaults when storage is empty", () => {
    const adapter = new MemoryStorageAdapter();
    const store = createKneuraStore(adapter);
    const { state, recoveredFromCorruption } = store.readWithStatus();
    expect(recoveredFromCorruption).toBe(false);
    expect(state.demoMode).toBe(false);
    expect(state.realSafety.status).toBe("UNSCREENED");
    expect(state.realSessions).toEqual([]);
    expect(state.demoSessions.length).toBeGreaterThan(0);
    expect(state.demoSessions.every((s) => s.isSample)).toBe(true);
  });

  it("recovers gracefully from corrupted JSON without throwing", () => {
    const adapter = new MemoryStorageAdapter();
    adapter.setItem(STORAGE_KEY, "{not-valid-json!!!");
    const store = createKneuraStore(adapter);
    const { state, recoveredFromCorruption } = store.readWithStatus();
    expect(recoveredFromCorruption).toBe(true);
    expect(state.version).toBe(1);
    expect(state.realSafety.status).toBe("UNSCREENED");
    // Second read should now be clean
    expect(store.readWithStatus().recoveredFromCorruption).toBe(false);
  });

  it("recovers gracefully from wrong version or malformed schema fields", () => {
    const adapter = new MemoryStorageAdapter();
    adapter.setItem(STORAGE_KEY, JSON.stringify({ version: 999, demoMode: "yes" }));
    const store = createKneuraStore(adapter);
    const { state, recoveredFromCorruption } = store.readWithStatus();
    expect(recoveredFromCorruption).toBe(true);
    expect(state.demoMode).toBe(false);
  });

  it("keeps demo data strictly isolated from real user data and preserves urgent locks", () => {
    const adapter = new MemoryStorageAdapter();
    const store = createKneuraStore(adapter);

    // Real user logs a real session and later triggers an URGENT lock
    store.update((s) => ({
      ...s,
      realSessions: [
        {
          id: "real-1",
          exerciseSlug: "sit-to-stand",
          exerciseName: "Sit-to-Stand",
          completedAt: "2026-12-12T08:00:00.000Z",
          completed: true,
          durationMinutes: 10,
          repetitions: 10,
          comfort: "comfortable",
          clinicianPlanNote: "Real user session",
          isSample: false,
        },
      ],
      realPainLogs: [
        {
          id: "real-pain-1",
          recordedAt: "2026-12-12T09:00:00.000Z",
          score: 3,
          notes: "Real subjective note",
          isSample: false,
        },
      ],
      realMobilityLogs: [
        {
          id: "real-mob-1",
          recordedAt: "2026-12-12T09:05:00.000Z",
          note: "Walked 10 minutes",
          observations: "",
          isSample: false,
        },
      ],
      realSafety: applySafetyEvaluation(s.realSafety, ["locked-knee"], []),
    }));

    // Enable Demo Mode & reset demo data
    store.update((s) => ({ ...s, demoMode: true }));
    const afterDemoReset = store.resetDemoData();

    // Real data and urgent lock must remain completely intact
    expect(afterDemoReset.realSessions).toHaveLength(1);
    expect(afterDemoReset.realSessions[0].id).toBe("real-1");
    expect(afterDemoReset.realPainLogs).toHaveLength(1);
    expect(afterDemoReset.realMobilityLogs).toHaveLength(1);
    expect(afterDemoReset.demoPainLogs.length).toBeGreaterThan(0);
    expect(afterDemoReset.demoMobilityLogs.length).toBeGreaterThan(0);
    expect(afterDemoReset.demoPainLogs.every((p) => p.isSample)).toBe(true);
    expect(afterDemoReset.realSafety.status).toBe("URGENT_MEDICAL_ASSESSMENT");
    expect(afterDemoReset.demoSessions.every((s) => s.isSample)).toBe(true);

    // Even resetAllPreservingUrgentLock preserves real URGENT lock
    const afterResetAll = store.resetAllPreservingUrgentLock();
    expect(afterResetAll.realSafety.status).toBe("URGENT_MEDICAL_ASSESSMENT");
  });
});
