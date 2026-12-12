import type {
  JointAngles,
  ObservableCue,
  SitToStandState,
  SitToStandThresholds,
} from "./types";

const FORWARD_LEAN_THRESHOLD_DEG = 34;

/**
 * Generates limited, transparent, strictly non-diagnostic observable movement feedback
 * based only on visible camera landmarks and current movement phase.
 */
export function evaluateObservableFeedback(
  angles: JointAngles,
  state: SitToStandState,
  thresholds: SitToStandThresholds
): ObservableCue {
  if (!angles.reliable) {
    return {
      id: "low-confidence",
      message:
        "Your body landmarks are difficult to detect. Adjust your camera position.",
      severity: "attention",
    };
  }

  if (
    angles.trunkLeanAngle !== null &&
    angles.trunkLeanAngle >= FORWARD_LEAN_THRESHOLD_DEG &&
    (state === "RISING" || state === "STANDING" || state === "LOWERING")
  ) {
    return {
      id: "torso-lean-forward",
      message: "Your torso is leaning forward.",
      severity: "attention",
    };
  }

  if (
    state === "RISING" &&
    angles.kneeAngle !== null &&
    angles.kneeAngle >= thresholds.risingStartDeg + 12 &&
    angles.kneeAngle < thresholds.standingKneeMinDeg
  ) {
    return {
      id: "return-upright",
      message: "Try to return to a comfortable upright standing position.",
      severity: "neutral",
    };
  }

  if (state === "WAITING_FOR_SEATED") {
    return {
      id: "waiting-seated",
      message:
        "Sit comfortably on the chair side-on to the camera with hip, knee, and ankle visible.",
      severity: "neutral",
    };
  }

  return {
    id: "controlled-pace",
    message: "Movement detected. Continue at a controlled pace.",
    severity: "neutral",
  };
}
