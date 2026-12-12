export type BodySide = "left" | "right";

export type AnalysisMode = "live-camera" | "sample-video";

export type InferenceDelegate = "GPU" | "CPU";

export type SessionLifecycle =
  | "idle"
  | "initializing"
  | "running"
  | "paused"
  | "completed"
  | "error";

export interface PoseLandmark {
  x: number;
  y: number;
  z?: number;
  visibility?: number;
  presence?: number;
}

export interface PixelPoint {
  x: number;
  y: number;
}

export interface JointAngles {
  activeSide: BodySide;
  hipAngle: number | null;
  kneeAngle: number | null;
  ankleAngle: number | null;
  trunkLeanAngle: number | null;
  confidence: number;
  reliable: boolean;
  lowConfidenceReason: string | null;
}

export type SitToStandState =
  | "WAITING_FOR_SEATED"
  | "SEATED"
  | "RISING"
  | "STANDING"
  | "LOWERING";

export interface SitToStandThresholds {
  /** Software event-detection default for seated knee flexion (degrees). Not a medical target. */
  seatedKneeMaxDeg: number;
  /** Hysteresis threshold to transition from SEATED to RISING (degrees). */
  risingStartDeg: number;
  /** Software event-detection default for upright standing knee extension (degrees). Not a medical target. */
  standingKneeMinDeg: number;
  /** Hysteresis threshold to transition from STANDING to LOWERING (degrees). */
  loweringStartDeg: number;
  /** Minimum continuous stability window before confirming a state change (ms). */
  stabilityMs: number;
  /** Continuous low-confidence duration before safely resetting active transition state (ms). */
  confidenceLossResetMs: number;
}

export interface SitToStandSnapshot {
  state: SitToStandState;
  repetitions: number;
  armedForRep: boolean;
  reliableFrames: number;
  lowConfidenceFrames: number;
  averageKneeAngle: number | null;
  stateDurationsMs: Record<SitToStandState, number>;
  lastReliableKneeAngle: number | null;
}

export type CueSeverity = "neutral" | "attention";

export interface ObservableCue {
  id: string;
  message: string;
  severity: CueSeverity;
}

export interface TriggeredCueRecord {
  id: string;
  message: string;
  count: number;
}

export interface MovementSessionSummary {
  mode: AnalysisMode;
  totalRepetitions: number;
  durationMs: number;
  averageKneeAngle: number | null;
  reliableFrames: number;
  lowConfidenceFrames: number;
  stateDurationsMs: Record<SitToStandState, number>;
  hasReliableStateDurations: boolean;
  triggeredCues: TriggeredCueRecord[];
  delegateUsed: InferenceDelegate | null;
  completedAt: string;
}
