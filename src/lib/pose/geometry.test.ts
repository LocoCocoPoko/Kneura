import { describe, expect, it } from "vitest";
import {
  calculateThreePointAngle,
  calculateTrunkLeanFromVertical,
  computeJointAngles,
  POSE_LANDMARK_INDEX,
} from "./geometry";
import type { PoseLandmark } from "./types";

function createBlankPose(): PoseLandmark[] {
  return Array.from({ length: 33 }, () => ({
    x: 0.5,
    y: 0.5,
    visibility: 0.1,
    presence: 0.1,
  }));
}

describe("pose geometry", () => {
  it("computes exact right angle and straight line with clamped cosine", () => {
    const rightAngle = calculateThreePointAngle(
      { x: 0, y: 0 },
      { x: 0, y: 100 },
      { x: 100, y: 100 }
    );
    expect(rightAngle).toBe(90);

    const straight = calculateThreePointAngle(
      { x: 0, y: 0 },
      { x: 0, y: 100 },
      { x: 0, y: 200 }
    );
    expect(straight).toBe(180);

    // Zero-length vector safely returns null
    expect(
      calculateThreePointAngle({ x: 10, y: 10 }, { x: 10, y: 10 }, { x: 20, y: 10 })
    ).toBeNull();
  });

  it("uses pixel-adjusted coordinates so wide aspect ratio does not distort a true 90-degree knee", () => {
    const pose = createBlankPose();
    // Place left hip at (640, 200), knee at (640, 400), ankle at (840, 400) in 1280x720
    pose[POSE_LANDMARK_INDEX.LEFT_SHOULDER] = { x: 640 / 1280, y: 50 / 720, visibility: 0.95 };
    pose[POSE_LANDMARK_INDEX.LEFT_HIP] = { x: 640 / 1280, y: 200 / 720, visibility: 0.95 };
    pose[POSE_LANDMARK_INDEX.LEFT_KNEE] = { x: 640 / 1280, y: 400 / 720, visibility: 0.95 };
    pose[POSE_LANDMARK_INDEX.LEFT_ANKLE] = { x: 840 / 1280, y: 400 / 720, visibility: 0.95 };
    pose[POSE_LANDMARK_INDEX.LEFT_FOOT_INDEX] = { x: 840 / 1280, y: 500 / 720, visibility: 0.9 };

    const angles = computeJointAngles(pose, 1280, 720);
    expect(angles.reliable).toBe(true);
    expect(angles.activeSide).toBe("left");
    expect(angles.kneeAngle).toBe(90);
    expect(angles.hipAngle).toBe(180);
    expect(angles.ankleAngle).toBe(90);
    expect(angles.trunkLeanAngle).toBe(0);
  });

  it("selects the more reliable visible side and refuses to report misleading angles when landmarks are missing", () => {
    const pose = createBlankPose();
    // Right side strongly visible, left side occluded
    pose[POSE_LANDMARK_INDEX.RIGHT_SHOULDER] = { x: 0.5, y: 0.2, visibility: 0.92 };
    pose[POSE_LANDMARK_INDEX.RIGHT_HIP] = { x: 0.5, y: 0.45, visibility: 0.95 };
    pose[POSE_LANDMARK_INDEX.RIGHT_KNEE] = { x: 0.5, y: 0.7, visibility: 0.96 };
    pose[POSE_LANDMARK_INDEX.RIGHT_ANKLE] = { x: 0.5, y: 0.92, visibility: 0.91 };
    pose[POSE_LANDMARK_INDEX.RIGHT_FOOT_INDEX] = { x: 0.55, y: 0.95, visibility: 0.2 };

    const angles = computeJointAngles(pose, 1000, 1000);
    expect(angles.activeSide).toBe("right");
    expect(angles.reliable).toBe(true);
    expect(angles.kneeAngle).toBe(180);
    // Foot index below threshold -> ankle angle stays null instead of misleading
    expect(angles.ankleAngle).toBeNull();

    // Now drop knee visibility -> whole frame marked unreliable and kneeAngle null
    pose[POSE_LANDMARK_INDEX.RIGHT_KNEE].visibility = 0.2;
    const unreliable = computeJointAngles(pose, 1000, 1000);
    expect(unreliable.reliable).toBe(false);
    expect(unreliable.kneeAngle).toBeNull();
    expect(unreliable.lowConfidenceReason).toContain("knee");
  });

  it("calculates trunk lean relative to vertical", () => {
    // 45 degrees forward lean
    const lean = calculateTrunkLeanFromVertical({ x: 200, y: 100 }, { x: 100, y: 200 });
    expect(lean).toBe(45);
  });
});
