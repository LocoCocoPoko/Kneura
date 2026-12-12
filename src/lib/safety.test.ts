import { describe, expect, it } from "vitest";
import {
  CONTINUE_MESSAGE,
  PAUSE_MESSAGE,
  URGENT_MESSAGE,
  URGENT_WARNING_SIGNS,
  acknowledgePauseWarning,
  applySafetyEvaluation,
  canStartExerciseSession,
  confirmClinicianContacted,
  createInitialSafetyState,
  evaluateSafetyScreen,
} from "./safety";

describe("Safety Screening Gate — priority & state rules", () => {
  it("contains all 6 required urgent warning signs", () => {
    const labels = URGENT_WARNING_SIGNS.map((s) => s.label);
    expect(labels).toEqual([
      "Inability to bear weight",
      "Locked knee",
      "Rapid or significant knee swelling",
      "Calf pain accompanied by swelling or warmth",
      "Fever with a hot, swollen knee",
      "New numbness or loss of sensation",
    ]);
  });

  it("returns CONTINUE only when neither urgent nor pause symptoms are selected", () => {
    const result = evaluateSafetyScreen([], []);
    expect(result.outcome).toBe("CONTINUE");
    expect(result.message).toBe(CONTINUE_MESSAGE);
  });

  it("returns PAUSE when pause symptoms are selected and no urgent flags are present", () => {
    const result = evaluateSafetyScreen([], ["new-or-worsening-pain"]);
    expect(result.outcome).toBe("PAUSE");
    expect(result.message).toBe(PAUSE_MESSAGE);
    expect(result.selectedPauseIds).toEqual(["new-or-worsening-pain"]);
  });

  it("gives URGENT_MEDICAL_ASSESSMENT strict priority over PAUSE symptoms", () => {
    const result = evaluateSafetyScreen(
      ["locked-knee", "rapid-significant-swelling"],
      ["new-or-worsening-pain", "instability-giving-way"]
    );
    expect(result.outcome).toBe("URGENT_MEDICAL_ASSESSMENT");
    expect(result.message).toBe(URGENT_MESSAGE);
    expect(result.selectedUrgentIds).toEqual(["locked-knee", "rapid-significant-swelling"]);
  });

  it("preserves URGENT lock and cannot be bypassed or downgraded on a real user session", () => {
    const initial = createInitialSafetyState();
    const urgentState = applySafetyEvaluation(initial, ["inability-to-bear-weight"], []);
    expect(urgentState.status).toBe("URGENT_MEDICAL_ASSESSMENT");
    expect(canStartExerciseSession(urgentState)).toEqual({
      allowed: false,
      reason: "URGENT_LOCKED",
    });

    // Attempting to re-evaluate with empty symptoms must NOT clear URGENT lock
    const attemptedBypass = applySafetyEvaluation(urgentState, [], []);
    expect(attemptedBypass.status).toBe("URGENT_MEDICAL_ASSESSMENT");
    expect(attemptedBypass.selectedUrgentIds).toEqual(["inability-to-bear-weight"]);
    expect(canStartExerciseSession(attemptedBypass).allowed).toBe(false);
  });

  it("blocks exercise on PAUSE until both acknowledgement AND clinician contact confirmation occur", () => {
    const initial = createInitialSafetyState();
    const paused = applySafetyEvaluation(initial, [], ["new-or-worsening-pain"]);
    expect(paused.status).toBe("PAUSE");
    expect(canStartExerciseSession(paused)).toEqual({
      allowed: false,
      reason: "PAUSED_NEEDS_ACK",
    });

    // Cannot confirm clinician contact before acknowledging the warning
    const prematureConfirm = confirmClinicianContacted(paused);
    expect(prematureConfirm.status).toBe("PAUSE");

    // Cannot bypass PAUSE by re-submitting empty form
    const attemptedBypass = applySafetyEvaluation(paused, [], []);
    expect(attemptedBypass.status).toBe("PAUSE");

    // Step 1: Acknowledge warning
    const acknowledged = acknowledgePauseWarning(paused);
    expect(acknowledged.pauseAcknowledged).toBe(true);
    expect(canStartExerciseSession(acknowledged)).toEqual({
      allowed: false,
      reason: "PAUSED_NEEDS_CLINICIAN_CONFIRM",
    });

    // Step 2: Confirm clinician contacted -> returns to UNSCREENED (must screen fresh before next session)
    const clearedForRescreen = confirmClinicianContacted(acknowledged);
    expect(clearedForRescreen.status).toBe("UNSCREENED");
    expect(clearedForRescreen.clinicianContactConfirmed).toBe(true);
    expect(canStartExerciseSession(clearedForRescreen)).toEqual({
      allowed: false,
      reason: "NEEDS_SCREEN",
    });

    // Fresh clean screen unlocks CONTINUE
    const ready = applySafetyEvaluation(clearedForRescreen, [], []);
    expect(ready.status).toBe("CONTINUE");
    expect(canStartExerciseSession(ready)).toEqual({
      allowed: true,
      reason: "READY",
    });
  });

  it("allows escalating from PAUSE to URGENT if urgent signs are subsequently reported", () => {
    const paused = applySafetyEvaluation(createInitialSafetyState(), [], ["lingering-soreness"]);
    const escalated = applySafetyEvaluation(paused, ["fever-hot-swollen-knee"], []);
    expect(escalated.status).toBe("URGENT_MEDICAL_ASSESSMENT");
    expect(escalated.selectedUrgentIds).toEqual(["fever-hot-swollen-knee"]);
  });
});
