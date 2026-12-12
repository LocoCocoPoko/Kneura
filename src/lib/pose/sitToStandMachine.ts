import type {
  SitToStandSnapshot,
  SitToStandState,
  SitToStandThresholds,
} from "./types";

/**
 * Software event-detection defaults (NOT medical targets or prescribed exercise ranges).
 */
export const DEFAULT_SIT_TO_STAND_THRESHOLDS: SitToStandThresholds = {
  seatedKneeMaxDeg: 115,
  risingStartDeg: 122,
  standingKneeMinDeg: 155,
  loweringStartDeg: 145,
  stabilityMs: 120,
  confidenceLossResetMs: 1200,
};

function createEmptyDurations(): Record<SitToStandState, number> {
  return {
    WAITING_FOR_SEATED: 0,
    SEATED: 0,
    RISING: 0,
    STANDING: 0,
    LOWERING: 0,
  };
}

/**
 * Derives calibrated software detection thresholds with hysteresis
 * from user-captured seated and standing knee reference angles.
 */
export function buildCalibratedThresholds(
  seatedReferenceDeg: number,
  standingReferenceDeg: number,
  base: SitToStandThresholds = DEFAULT_SIT_TO_STAND_THRESHOLDS
): SitToStandThresholds {
  const clampedSeated = Math.max(60, Math.min(135, seatedReferenceDeg));
  const clampedStanding = Math.max(clampedSeated + 25, Math.min(178, standingReferenceDeg));
  const span = clampedStanding - clampedSeated;

  const seatedKneeMaxDeg = Math.round(clampedSeated + span * 0.22);
  const risingStartDeg = Math.round(clampedSeated + span * 0.34);
  const loweringStartDeg = Math.round(clampedStanding - span * 0.26);
  const standingKneeMinDeg = Math.round(clampedStanding - span * 0.14);

  return {
    ...base,
    seatedKneeMaxDeg,
    risingStartDeg: Math.max(seatedKneeMaxDeg + 4, risingStartDeg),
    standingKneeMinDeg: Math.max(risingStartDeg + 8, standingKneeMinDeg),
    loweringStartDeg: Math.min(
      Math.max(risingStartDeg + 2, loweringStartDeg),
      Math.max(risingStartDeg + 8, standingKneeMinDeg) - 4
    ),
  };
}

/**
 * Dedicated 5-state Sit-to-Stand repetition-counting state machine.
 * Enforces:
 * - Reliable SEATED position required before beginning a repetition
 * - SEATED -> RISING -> STANDING (counts 1 repetition) -> LOWERING -> SEATED
 * - Short stability/debounce window to avoid jitter and duplicate counts
 * - Safe recovery after temporary confidence loss and safe reset after extended loss
 */
export class SitToStandEngine {
  private thresholds: SitToStandThresholds;
  private state: SitToStandState = "WAITING_FOR_SEATED";
  private repetitions = 0;
  private armedForRep = false;
  private pendingState: SitToStandState | null = null;
  private pendingSinceMs: number | null = null;
  private lastTimestampMs: number | null = null;
  private lowConfidenceSinceMs: number | null = null;

  private reliableFrames = 0;
  private lowConfidenceFrames = 0;
  private kneeAngleSum = 0;
  private lastReliableKneeAngle: number | null = null;
  private stateDurationsMs: Record<SitToStandState, number> = createEmptyDurations();

  constructor(thresholds: Partial<SitToStandThresholds> = {}) {
    this.thresholds = {
      ...DEFAULT_SIT_TO_STAND_THRESHOLDS,
      ...thresholds,
    };
  }

  public getThresholds(): SitToStandThresholds {
    return { ...this.thresholds };
  }

  public updateThresholds(partial: Partial<SitToStandThresholds>): SitToStandThresholds {
    const merged: SitToStandThresholds = {
      ...this.thresholds,
      ...partial,
    };
    // Maintain safe monotonic ordering with hysteresis
    const seatedMax = Math.max(60, Math.min(140, merged.seatedKneeMaxDeg));
    const standingMin = Math.max(seatedMax + 15, Math.min(178, merged.standingKneeMinDeg));
    const risingStart = Math.max(
      seatedMax + 3,
      Math.min(standingMin - 6, merged.risingStartDeg)
    );
    const loweringStart = Math.max(
      risingStart + 2,
      Math.min(standingMin - 3, merged.loweringStartDeg)
    );

    this.thresholds = {
      ...merged,
      seatedKneeMaxDeg: seatedMax,
      risingStartDeg: risingStart,
      standingKneeMinDeg: standingMin,
      loweringStartDeg: loweringStart,
    };
    return this.getThresholds();
  }

  public reset(): SitToStandSnapshot {
    this.state = "WAITING_FOR_SEATED";
    this.repetitions = 0;
    this.armedForRep = false;
    this.pendingState = null;
    this.pendingSinceMs = null;
    this.lastTimestampMs = null;
    this.lowConfidenceSinceMs = null;
    this.reliableFrames = 0;
    this.lowConfidenceFrames = 0;
    this.kneeAngleSum = 0;
    this.lastReliableKneeAngle = null;
    this.stateDurationsMs = createEmptyDurations();
    return this.getSnapshot();
  }

  public getSnapshot(): SitToStandSnapshot {
    return {
      state: this.state,
      repetitions: this.repetitions,
      armedForRep: this.armedForRep,
      reliableFrames: this.reliableFrames,
      lowConfidenceFrames: this.lowConfidenceFrames,
      averageKneeAngle:
        this.reliableFrames > 0
          ? Math.round((this.kneeAngleSum / this.reliableFrames) * 10) / 10
          : null,
      stateDurationsMs: { ...this.stateDurationsMs },
      lastReliableKneeAngle: this.lastReliableKneeAngle,
    };
  }

  /**
   * Advances the state machine with one video frame's knee angle and reliability status.
   */
  public update(
    kneeAngle: number | null,
    reliable: boolean,
    timestampMs: number
  ): SitToStandSnapshot {
    const dt =
      this.lastTimestampMs !== null && timestampMs >= this.lastTimestampMs
        ? Math.min(timestampMs - this.lastTimestampMs, 500)
        : 0;
    this.lastTimestampMs = timestampMs;

    if (!reliable || kneeAngle === null || !Number.isFinite(kneeAngle)) {
      this.lowConfidenceFrames += 1;
      this.pendingState = null;
      this.pendingSinceMs = null;

      if (this.lowConfidenceSinceMs === null) {
        this.lowConfidenceSinceMs = timestampMs;
      } else if (
        timestampMs - this.lowConfidenceSinceMs >= this.thresholds.confidenceLossResetMs
      ) {
        // Safely reset transient movement state without erasing completed repetitions
        this.state = "WAITING_FOR_SEATED";
        this.armedForRep = false;
      }
      return this.getSnapshot();
    }

    // Reliable frame
    this.lowConfidenceSinceMs = null;
    this.reliableFrames += 1;
    this.kneeAngleSum += kneeAngle;
    this.lastReliableKneeAngle = kneeAngle;
    if (dt > 0) {
      this.stateDurationsMs[this.state] += dt;
    }

    const candidate = this.computeCandidateState(kneeAngle);

    if (candidate === this.state) {
      this.pendingState = null;
      this.pendingSinceMs = null;
      return this.getSnapshot();
    }

    if (this.pendingState !== candidate) {
      this.pendingState = candidate;
      this.pendingSinceMs = timestampMs;
      if (this.thresholds.stabilityMs <= 0) {
        this.commitTransition(candidate);
      }
      return this.getSnapshot();
    }

    if (
      this.pendingSinceMs !== null &&
      timestampMs - this.pendingSinceMs >= this.thresholds.stabilityMs
    ) {
      this.commitTransition(candidate);
    }

    return this.getSnapshot();
  }

  private computeCandidateState(kneeAngle: number): SitToStandState {
    const {
      seatedKneeMaxDeg,
      risingStartDeg,
      standingKneeMinDeg,
      loweringStartDeg,
    } = this.thresholds;

    switch (this.state) {
      case "WAITING_FOR_SEATED":
        return kneeAngle <= seatedKneeMaxDeg ? "SEATED" : "WAITING_FOR_SEATED";

      case "SEATED":
        if (kneeAngle >= risingStartDeg) {
          return "RISING";
        }
        return "SEATED";

      case "RISING":
        if (kneeAngle >= standingKneeMinDeg) {
          return "STANDING";
        }
        if (kneeAngle <= seatedKneeMaxDeg) {
          // Partial movement aborted back to seated — never count
          return "SEATED";
        }
        return "RISING";

      case "STANDING":
        if (kneeAngle <= seatedKneeMaxDeg) {
          return "SEATED";
        }
        if (kneeAngle <= loweringStartDeg) {
          return "LOWERING";
        }
        return "STANDING";

      case "LOWERING":
        if (kneeAngle <= seatedKneeMaxDeg) {
          return "SEATED";
        }
        if (kneeAngle >= standingKneeMinDeg) {
          // Returned to standing without sitting down — already disarmed, so no duplicate count
          return "STANDING";
        }
        return "LOWERING";
    }
  }

  private commitTransition(nextState: SitToStandState): void {
    const prevState = this.state;
    this.state = nextState;
    this.pendingState = null;
    this.pendingSinceMs = null;

    if (nextState === "SEATED") {
      this.armedForRep = true;
    } else if (nextState === "STANDING" && prevState === "RISING" && this.armedForRep) {
      this.repetitions += 1;
      this.armedForRep = false;
    }
  }
}
