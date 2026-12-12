import type { BodySide, JointAngles, PixelPoint, PoseLandmark } from "./types";

/**
 * MediaPipe Pose Landmarker 33-point indices required for side-on Sit-to-Stand tracking.
 */
export const POSE_LANDMARK_INDEX = {
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32,
} as const;

export const DEFAULT_MIN_LANDMARK_VISIBILITY = 0.5;

const SIDE_INDICES: Record<
  BodySide,
  {
    shoulder: number;
    hip: number;
    knee: number;
    ankle: number;
    heel: number;
    footIndex: number;
  }
> = {
  left: {
    shoulder: POSE_LANDMARK_INDEX.LEFT_SHOULDER,
    hip: POSE_LANDMARK_INDEX.LEFT_HIP,
    knee: POSE_LANDMARK_INDEX.LEFT_KNEE,
    ankle: POSE_LANDMARK_INDEX.LEFT_ANKLE,
    heel: POSE_LANDMARK_INDEX.LEFT_HEEL,
    footIndex: POSE_LANDMARK_INDEX.LEFT_FOOT_INDEX,
  },
  right: {
    shoulder: POSE_LANDMARK_INDEX.RIGHT_SHOULDER,
    hip: POSE_LANDMARK_INDEX.RIGHT_HIP,
    knee: POSE_LANDMARK_INDEX.RIGHT_KNEE,
    ankle: POSE_LANDMARK_INDEX.RIGHT_ANKLE,
    heel: POSE_LANDMARK_INDEX.RIGHT_HEEL,
    footIndex: POSE_LANDMARK_INDEX.RIGHT_FOOT_INDEX,
  },
};

export function getLandmarkConfidence(landmark: PoseLandmark | undefined): number {
  if (!landmark) return 0;
  if (!Number.isFinite(landmark.x) || !Number.isFinite(landmark.y)) return 0;
  // Treat landmarks far outside the video frame as unreliable
  if (landmark.x < -0.05 || landmark.x > 1.05 || landmark.y < -0.05 || landmark.y > 1.05) {
    return 0;
  }
  const visibility =
    typeof landmark.visibility === "number" && Number.isFinite(landmark.visibility)
      ? landmark.visibility
      : 1;
  const presence =
    typeof landmark.presence === "number" && Number.isFinite(landmark.presence)
      ? landmark.presence
      : 1;
  return Math.max(0, Math.min(1, Math.min(visibility, presence)));
}

/**
 * Converts normalized [0,1] landmark coordinates to pixel-space coordinates
 * so differing video aspect ratios do not distort joint angles.
 */
export function toPixelPoint(
  landmark: PoseLandmark | undefined,
  videoWidth: number,
  videoHeight: number
): PixelPoint | null {
  if (!landmark) return null;
  if (
    !Number.isFinite(landmark.x) ||
    !Number.isFinite(landmark.y) ||
    !Number.isFinite(videoWidth) ||
    !Number.isFinite(videoHeight) ||
    videoWidth <= 0 ||
    videoHeight <= 0
  ) {
    return null;
  }
  return {
    x: landmark.x * videoWidth,
    y: landmark.y * videoHeight,
  };
}

/**
 * Computes the interior angle (in degrees, 0..180) at vertex B formed by points A-B-C
 * using vector dot product and a clamped cosine value.
 */
export function calculateThreePointAngle(
  a: PixelPoint | null,
  b: PixelPoint | null,
  c: PixelPoint | null
): number | null {
  if (!a || !b || !c) return null;

  const baX = a.x - b.x;
  const baY = a.y - b.y;
  const bcX = c.x - b.x;
  const bcY = c.y - b.y;

  const magBA = Math.hypot(baX, baY);
  const magBC = Math.hypot(bcX, bcY);

  if (magBA < 1e-6 || magBC < 1e-6) {
    return null;
  }

  const dot = baX * bcX + baY * bcY;
  const rawCos = dot / (magBA * magBC);
  const clampedCos = Math.max(-1, Math.min(1, rawCos));
  const angleRad = Math.acos(clampedCos);
  const angleDeg = (angleRad * 180) / Math.PI;

  return Number.isFinite(angleDeg) ? Math.round(angleDeg * 10) / 10 : null;
}

/**
 * Computes trunk lean angle in degrees relative to vertical (0 deg = upright vertical).
 * Uses the shoulder-to-hip line in pixel space.
 */
export function calculateTrunkLeanFromVertical(
  shoulder: PixelPoint | null,
  hip: PixelPoint | null
): number | null {
  if (!shoulder || !hip) return null;
  // Vector from hip up to shoulder; in image coordinates, up is negative Y
  const dx = shoulder.x - hip.x;
  const dy = shoulder.y - hip.y;
  const mag = Math.hypot(dx, dy);
  if (mag < 1e-6) return null;

  // Dot with vertical upward unit vector (0, -1) equals -dy
  const clampedCos = Math.max(-1, Math.min(1, -dy / mag));
  const angleDeg = (Math.acos(clampedCos) * 180) / Math.PI;
  return Number.isFinite(angleDeg) ? Math.round(angleDeg * 10) / 10 : null;
}

export function selectMostReliableSide(
  landmarks: PoseLandmark[]
): { side: BodySide; score: number } {
  const scoreSide = (side: BodySide): number => {
    const idx = SIDE_INDICES[side];
    // Weight hip, knee, and ankle highest for Sit-to-Stand
    const shoulder = getLandmarkConfidence(landmarks[idx.shoulder]);
    const hip = getLandmarkConfidence(landmarks[idx.hip]);
    const knee = getLandmarkConfidence(landmarks[idx.knee]);
    const ankle = getLandmarkConfidence(landmarks[idx.ankle]);
    const foot = getLandmarkConfidence(landmarks[idx.footIndex]);
    return shoulder * 0.15 + hip * 0.27 + knee * 0.3 + ankle * 0.2 + foot * 0.08;
  };

  const leftScore = scoreSide("left");
  const rightScore = scoreSide("right");

  if (rightScore > leftScore) {
    return { side: "right", score: rightScore };
  }
  return { side: "left", score: leftScore };
}

/**
 * Calculates pixel-adjusted hip, knee, ankle, and trunk-lean angles
 * for the more reliably visible body side.
 * Returns null joint values when required landmarks fall below visibility thresholds.
 */
export function computeJointAngles(
  landmarks: PoseLandmark[] | null | undefined,
  videoWidth: number,
  videoHeight: number,
  minVisibility: number = DEFAULT_MIN_LANDMARK_VISIBILITY
): JointAngles {
  if (!landmarks || landmarks.length < 33 || videoWidth <= 0 || videoHeight <= 0) {
    return {
      activeSide: "left",
      hipAngle: null,
      kneeAngle: null,
      ankleAngle: null,
      trunkLeanAngle: null,
      confidence: 0,
      reliable: false,
      lowConfidenceReason: "No full-body pose detected in frame.",
    };
  }

  const { side } = selectMostReliableSide(landmarks);
  const idx = SIDE_INDICES[side];

  const shoulderLm = landmarks[idx.shoulder];
  const hipLm = landmarks[idx.hip];
  const kneeLm = landmarks[idx.knee];
  const ankleLm = landmarks[idx.ankle];
  const footLm = landmarks[idx.footIndex];

  const cShoulder = getLandmarkConfidence(shoulderLm);
  const cHip = getLandmarkConfidence(hipLm);
  const cKnee = getLandmarkConfidence(kneeLm);
  const cAnkle = getLandmarkConfidence(ankleLm);
  const cFoot = getLandmarkConfidence(footLm);

  const coreConfidence = Math.min(cHip, cKnee, cAnkle);
  const avgConfidence = Math.round(((cShoulder + cHip + cKnee + cAnkle) / 4) * 100) / 100;

  const shoulderPt = cShoulder >= minVisibility ? toPixelPoint(shoulderLm, videoWidth, videoHeight) : null;
  const hipPt = cHip >= minVisibility ? toPixelPoint(hipLm, videoWidth, videoHeight) : null;
  const kneePt = cKnee >= minVisibility ? toPixelPoint(kneeLm, videoWidth, videoHeight) : null;
  const anklePt = cAnkle >= minVisibility ? toPixelPoint(ankleLm, videoWidth, videoHeight) : null;
  const footPt = cFoot >= minVisibility ? toPixelPoint(footLm, videoWidth, videoHeight) : null;

  const kneeAngle = calculateThreePointAngle(hipPt, kneePt, anklePt);
  const hipAngle = calculateThreePointAngle(shoulderPt, hipPt, kneePt);
  const ankleAngle = calculateThreePointAngle(kneePt, anklePt, footPt);
  const trunkLeanAngle = calculateTrunkLeanFromVertical(shoulderPt, hipPt);

  const reliable = coreConfidence >= minVisibility && kneeAngle !== null;

  let lowConfidenceReason: string | null = null;
  if (!reliable) {
    const missing: string[] = [];
    if (cHip < minVisibility) missing.push("hip");
    if (cKnee < minVisibility) missing.push("knee");
    if (cAnkle < minVisibility) missing.push("ankle");
    lowConfidenceReason =
      missing.length > 0
        ? `Low visibility on ${side} ${missing.join(", ")}.`
        : "Core lower-limb landmarks are unreliable.";
  }

  return {
    activeSide: side,
    hipAngle,
    kneeAngle,
    ankleAngle,
    trunkLeanAngle,
    confidence: avgConfidence,
    reliable,
    lowConfidenceReason,
  };
}
