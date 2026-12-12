import {
  DEFAULT_MIN_LANDMARK_VISIBILITY,
  getLandmarkConfidence,
  POSE_LANDMARK_INDEX,
} from "./geometry";
import type { BodySide, JointAngles, PoseLandmark } from "./types";

const SKELETON_CONNECTIONS: Array<[number, number]> = [
  // Torso
  [11, 12],
  [11, 23],
  [12, 24],
  [23, 24],
  // Left arm
  [11, 13],
  [13, 15],
  // Right arm
  [12, 14],
  [14, 16],
  // Left leg & foot
  [23, 25],
  [25, 27],
  [27, 29],
  [27, 31],
  [29, 31],
  // Right leg & foot
  [24, 26],
  [26, 28],
  [28, 30],
  [28, 32],
  [30, 32],
];

const BODY_LANDMARK_INDICES = [
  11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
];

interface DisplayRect {
  offsetX: number;
  offsetY: number;
  drawWidth: number;
  drawHeight: number;
}

/**
 * Computes the exact rendered rectangle of an object-contain video element inside its CSS box
 * so skeleton landmarks stay aligned on desktop, mobile portrait, and landscape viewports.
 */
function computeContainedVideoRect(
  containerWidth: number,
  containerHeight: number,
  videoWidth: number,
  videoHeight: number
): DisplayRect {
  if (
    containerWidth <= 0 ||
    containerHeight <= 0 ||
    videoWidth <= 0 ||
    videoHeight <= 0
  ) {
    return {
      offsetX: 0,
      offsetY: 0,
      drawWidth: containerWidth,
      drawHeight: containerHeight,
    };
  }

  const containerAspect = containerWidth / containerHeight;
  const videoAspect = videoWidth / videoHeight;

  if (videoAspect > containerAspect) {
    const drawWidth = containerWidth;
    const drawHeight = containerWidth / videoAspect;
    return {
      offsetX: 0,
      offsetY: (containerHeight - drawHeight) / 2,
      drawWidth,
      drawHeight,
    };
  }

  const drawHeight = containerHeight;
  const drawWidth = containerHeight * videoAspect;
  return {
    offsetX: (containerWidth - drawWidth) / 2,
    offsetY: 0,
    drawWidth,
    drawHeight,
  };
}

export function clearPoseCanvas(canvas: HTMLCanvasElement | null): void {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

export function renderPoseSkeleton(params: {
  canvas: HTMLCanvasElement;
  video: HTMLVideoElement;
  landmarks: PoseLandmark[] | null;
  angles: JointAngles | null;
  mirrored: boolean;
}): void {
  const { canvas, video, landmarks, angles, mirrored } = params;
  const rect = canvas.getBoundingClientRect();
  const cssWidth = Math.max(1, Math.round(rect.width));
  const cssHeight = Math.max(1, Math.round(rect.height));
  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

  const targetWidth = Math.round(cssWidth * dpr);
  const targetHeight = Math.round(cssHeight * dpr);

  if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
    canvas.width = targetWidth;
    canvas.height = targetHeight;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);

  if (!landmarks || landmarks.length < 33) {
    ctx.restore();
    return;
  }

  const display = computeContainedVideoRect(
    cssWidth,
    cssHeight,
    video.videoWidth,
    video.videoHeight
  );

  const mapPoint = (lm: PoseLandmark): { x: number; y: number } => {
    const normX = mirrored ? 1 - lm.x : lm.x;
    return {
      x: display.offsetX + normX * display.drawWidth,
      y: display.offsetY + lm.y * display.drawHeight,
    };
  };

  const activeSide: BodySide = angles?.activeSide ?? "left";
  const highlightedIndices =
    activeSide === "left"
      ? new Set<number>([
          POSE_LANDMARK_INDEX.LEFT_HIP,
          POSE_LANDMARK_INDEX.LEFT_KNEE,
          POSE_LANDMARK_INDEX.LEFT_ANKLE,
        ])
      : new Set<number>([
          POSE_LANDMARK_INDEX.RIGHT_HIP,
          POSE_LANDMARK_INDEX.RIGHT_KNEE,
          POSE_LANDMARK_INDEX.RIGHT_ANKLE,
        ]);

  const activeChainEdges =
    activeSide === "left"
      ? new Set<string>(["11-23", "23-25", "25-27", "27-31"])
      : new Set<string>(["12-24", "24-26", "26-28", "28-32"]);

  // Draw skeletal connections
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const [startIdx, endIdx] of SKELETON_CONNECTIONS) {
    const startLm = landmarks[startIdx];
    const endLm = landmarks[endIdx];
    if (
      getLandmarkConfidence(startLm) < DEFAULT_MIN_LANDMARK_VISIBILITY ||
      getLandmarkConfidence(endLm) < DEFAULT_MIN_LANDMARK_VISIBILITY
    ) {
      continue;
    }

    const p1 = mapPoint(startLm);
    const p2 = mapPoint(endLm);
    const edgeKey = `${startIdx}-${endIdx}`;
    const isActiveChain = activeChainEdges.has(edgeKey);

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = isActiveChain ? "#0EA5A4" : "rgba(226, 232, 240, 0.72)";
    ctx.lineWidth = isActiveChain ? 4 : 2.25;
    ctx.stroke();
  }

  // Draw body landmarks
  for (const idx of BODY_LANDMARK_INDICES) {
    const lm = landmarks[idx];
    if (getLandmarkConfidence(lm) < DEFAULT_MIN_LANDMARK_VISIBILITY) {
      continue;
    }

    const pt = mapPoint(lm);
    const isHighlighted = highlightedIndices.has(idx);

    if (isHighlighted) {
      // Outer clinical highlight halo for hip, knee, and ankle
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(14, 165, 164, 0.28)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#10B981";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FFFFFF";
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#F8FAFC";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#0F5C63";
      ctx.stroke();
    }
  }

  // Draw crisp inline angle pill next to the active knee & hip when reliable
  if (angles?.reliable) {
    const kneeIdx =
      activeSide === "left"
        ? POSE_LANDMARK_INDEX.LEFT_KNEE
        : POSE_LANDMARK_INDEX.RIGHT_KNEE;
    const hipIdx =
      activeSide === "left"
        ? POSE_LANDMARK_INDEX.LEFT_HIP
        : POSE_LANDMARK_INDEX.RIGHT_HIP;

    const drawAngleTag = (idx: number, label: string, value: number | null) => {
      if (value === null) return;
      const lm = landmarks[idx];
      if (getLandmarkConfidence(lm) < DEFAULT_MIN_LANDMARK_VISIBILITY) return;
      const pt = mapPoint(lm);
      const text = `${label} ${Math.round(value)}°`;
      ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, monospace";
      const metrics = ctx.measureText(text);
      const padX = 6;
      const boxW = metrics.width + padX * 2;
      const boxH = 22;
      const x = Math.min(cssWidth - boxW - 6, Math.max(6, pt.x + 12));
      const y = Math.min(cssHeight - boxH - 6, Math.max(6, pt.y - 11));

      ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
      ctx.beginPath();
      ctx.roundRect(x, y, boxW, boxH, 6);
      ctx.fill();

      ctx.fillStyle = "#E2F8F7";
      ctx.fillText(text, x + padX, y + 15);
    };

    drawAngleTag(kneeIdx, "Knee", angles.kneeAngle);
    drawAngleTag(hipIdx, "Hip", angles.hipAngle);
  }

  ctx.restore();
}
