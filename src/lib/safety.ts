export type SafetyOutcome =
  | "CONTINUE"
  | "PAUSE"
  | "URGENT_MEDICAL_ASSESSMENT";

export type SafetyStatus = "UNSCREENED" | SafetyOutcome;

export interface SafetySymptomOption {
  id: string;
  label: string;
  detail: string;
}

export const CONTINUE_MESSAGE =
  "No concerning symptoms were selected. You may continue with your clinician-approved exercise plan. This screening cannot confirm that exercising is medically safe.";

export const PAUSE_MESSAGE =
  "Stop for today. Please contact your physiotherapist before your next session.";

export const URGENT_MESSAGE =
  "Stop exercising and seek urgent medical assessment.";

export const PRECAUTIONARY_NOTICE =
  "This safety screen is a precautionary interface, not a diagnosis, validated triage system, or substitute for professional medical advice. Its wording and classification require qualified clinical review before real-world clinical use.";

export const EXERCISE_DISCLAIMER =
  "These demonstrations are educational. Follow exercises and repetitions prescribed or approved by your healthcare professional. An exercise being available in KNEURA does not mean it is appropriate for every knee condition.";

export const URGENT_WARNING_SIGNS: readonly SafetySymptomOption[] = [
  {
    id: "inability-to-bear-weight",
    label: "Inability to bear weight",
    detail: "Unable to put weight through the affected leg or take steps safely.",
  },
  {
    id: "locked-knee",
    label: "Locked knee",
    detail: "The knee is physically stuck and cannot bend or straighten.",
  },
  {
    id: "rapid-significant-swelling",
    label: "Rapid or significant knee swelling",
    detail: "Marked or quickly developing swelling around the knee joint.",
  },
  {
    id: "calf-pain-swelling-warmth",
    label: "Calf pain accompanied by swelling or warmth",
    detail: "Pain, tenderness, warmth, or noticeable swelling in the calf.",
  },
  {
    id: "fever-hot-swollen-knee",
    label: "Fever with a hot, swollen knee",
    detail: "A hot, swollen knee accompanied by fever or feeling generally unwell.",
  },
  {
    id: "new-numbness-loss-of-sensation",
    label: "New numbness or loss of sensation",
    detail: "New numbness, pins-and-needles, or reduced feeling in the leg or foot.",
  },
] as const;

export const PAUSE_SYMPTOMS: readonly SafetySymptomOption[] = [
  {
    id: "new-or-worsening-pain",
    label: "New or worsening knee pain",
    detail: "Pain that is sharper, newly appeared, or noticeably worse than your baseline.",
  },
  {
    id: "pain-during-daily-tasks",
    label: "Increased pain during ordinary walking or stairs",
    detail: "Everyday movement feels more painful than at your last clinician check-in.",
  },
  {
    id: "instability-giving-way",
    label: "Feeling of the knee giving way or buckling",
    detail: "New instability or uncertainty trusting the knee during routine standing.",
  },
  {
    id: "mild-swelling-or-stiffness-flare",
    label: "New mild swelling or joint stiffness after your last session",
    detail: "A noticeable flare in tightness or mild puffiness that has not settled.",
  },
  {
    id: "lingering-soreness",
    label: "Discomfort persisting beyond what your clinician advised",
    detail: "Soreness that remains elevated into the next day or disrupts rest.",
  },
] as const;

const VALID_URGENT_IDS = new Set(URGENT_WARNING_SIGNS.map((s) => s.id));
const VALID_PAUSE_IDS = new Set(PAUSE_SYMPTOMS.map((s) => s.id));

export interface SafetyState {
  status: SafetyStatus;
  selectedUrgentIds: string[];
  selectedPauseIds: string[];
  evaluatedAt: string | null;
  pauseAcknowledged: boolean;
  pauseAcknowledgedAt: string | null;
  clinicianContactConfirmed: boolean;
  clinicianContactConfirmedAt: string | null;
}

export interface SafetyEvaluationResult {
  outcome: SafetyOutcome;
  message: string;
  selectedUrgentIds: string[];
  selectedPauseIds: string[];
}

export function createInitialSafetyState(): SafetyState {
  return {
    status: "UNSCREENED",
    selectedUrgentIds: [],
    selectedPauseIds: [],
    evaluatedAt: null,
    pauseAcknowledged: false,
    pauseAcknowledgedAt: null,
    clinicianContactConfirmed: false,
    clinicianContactConfirmedAt: null,
  };
}

export function evaluateSafetyScreen(
  urgentIds: readonly string[],
  pauseIds: readonly string[]
): SafetyEvaluationResult {
  const cleanUrgent = Array.from(new Set(urgentIds.filter((id) => VALID_URGENT_IDS.has(id))));
  const cleanPause = Array.from(new Set(pauseIds.filter((id) => VALID_PAUSE_IDS.has(id))));

  if (cleanUrgent.length > 0) {
    return {
      outcome: "URGENT_MEDICAL_ASSESSMENT",
      message: URGENT_MESSAGE,
      selectedUrgentIds: cleanUrgent,
      selectedPauseIds: cleanPause,
    };
  }

  if (cleanPause.length > 0) {
    return {
      outcome: "PAUSE",
      message: PAUSE_MESSAGE,
      selectedUrgentIds: [],
      selectedPauseIds: cleanPause,
    };
  }

  return {
    outcome: "CONTINUE",
    message: CONTINUE_MESSAGE,
    selectedUrgentIds: [],
    selectedPauseIds: [],
  };
}

/**
 * Applies a safety screening evaluation to a real user session.
 * Strict safety invariant: an active URGENT_MEDICAL_ASSESSMENT lock for the
 * current user session cannot be downgraded or bypassed by re-running the form.
 */
export function applySafetyEvaluation(
  current: SafetyState,
  urgentIds: readonly string[],
  pauseIds: readonly string[],
  nowIso: string = new Date().toISOString()
): SafetyState {
  if (current.status === "URGENT_MEDICAL_ASSESSMENT") {
    return current;
  }

  // If paused and clinician contact has not yet been confirmed, do not allow bypassing PAUSE.
  if (current.status === "PAUSE" && !current.clinicianContactConfirmed) {
    // Allow escalation to URGENT if urgent signs are newly reported, otherwise preserve PAUSE.
    const nextEval = evaluateSafetyScreen(urgentIds, pauseIds);
    if (nextEval.outcome === "URGENT_MEDICAL_ASSESSMENT") {
      return {
        status: "URGENT_MEDICAL_ASSESSMENT",
        selectedUrgentIds: nextEval.selectedUrgentIds,
        selectedPauseIds: nextEval.selectedPauseIds,
        evaluatedAt: nowIso,
        pauseAcknowledged: false,
        pauseAcknowledgedAt: null,
        clinicianContactConfirmed: false,
        clinicianContactConfirmedAt: null,
      };
    }
    return current;
  }

  const evaluation = evaluateSafetyScreen(urgentIds, pauseIds);
  return {
    status: evaluation.outcome,
    selectedUrgentIds: evaluation.selectedUrgentIds,
    selectedPauseIds: evaluation.selectedPauseIds,
    evaluatedAt: nowIso,
    pauseAcknowledged: false,
    pauseAcknowledgedAt: null,
    clinicianContactConfirmed: false,
    clinicianContactConfirmedAt: null,
  };
}

export function acknowledgePauseWarning(
  current: SafetyState,
  nowIso: string = new Date().toISOString()
): SafetyState {
  if (current.status !== "PAUSE") {
    return current;
  }
  return {
    ...current,
    pauseAcknowledged: true,
    pauseAcknowledgedAt: nowIso,
  };
}

/**
 * After acknowledging a PAUSE warning, the user must explicitly confirm they
 * contacted their treating clinician before accessing their next session.
 * Confirming unlocks re-screening (UNSCREENED), not an automatic CONTINUE.
 */
export function confirmClinicianContacted(
  current: SafetyState,
  nowIso: string = new Date().toISOString()
): SafetyState {
  if (current.status !== "PAUSE" || !current.pauseAcknowledged) {
    return current;
  }
  return {
    status: "UNSCREENED",
    selectedUrgentIds: [],
    selectedPauseIds: [],
    evaluatedAt: null,
    pauseAcknowledged: true,
    pauseAcknowledgedAt: current.pauseAcknowledgedAt,
    clinicianContactConfirmed: true,
    clinicianContactConfirmedAt: nowIso,
  };
}

export type SessionAccessReason =
  | "READY"
  | "NEEDS_SCREEN"
  | "PAUSED_NEEDS_ACK"
  | "PAUSED_NEEDS_CLINICIAN_CONFIRM"
  | "URGENT_LOCKED";

export function canStartExerciseSession(state: SafetyState): {
  allowed: boolean;
  reason: SessionAccessReason;
} {
  if (state.status === "URGENT_MEDICAL_ASSESSMENT") {
    return { allowed: false, reason: "URGENT_LOCKED" };
  }
  if (state.status === "PAUSE") {
    if (!state.pauseAcknowledged) {
      return { allowed: false, reason: "PAUSED_NEEDS_ACK" };
    }
    return { allowed: false, reason: "PAUSED_NEEDS_CLINICIAN_CONFIRM" };
  }
  if (state.status === "CONTINUE") {
    return { allowed: true, reason: "READY" };
  }
  return { allowed: false, reason: "NEEDS_SCREEN" };
}

export function getUrgentLabels(ids: readonly string[]): string[] {
  const map = new Map(URGENT_WARNING_SIGNS.map((s) => [s.id, s.label]));
  return ids.map((id) => map.get(id)).filter((v): v is string => Boolean(v));
}

export function getPauseLabels(ids: readonly string[]): string[] {
  const map = new Map(PAUSE_SYMPTOMS.map((s) => [s.id, s.label]));
  return ids.map((id) => map.get(id)).filter((v): v is string => Boolean(v));
}
