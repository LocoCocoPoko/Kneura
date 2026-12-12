import type { PoseLandmarker } from "@mediapipe/tasks-vision";
import type { InferenceDelegate } from "./types";

export const MEDIAPIPE_WASM_ROOT = "/mediapipe/wasm";
export const MEDIAPIPE_MODEL_PATH = "/mediapipe/models/pose_landmarker_lite.task";

export interface LoadedPoseLandmarker {
  landmarker: PoseLandmarker;
  delegate: InferenceDelegate;
  fallbackNotice: string | null;
}

/**
 * Checks whether a hardware-accelerated WebGL2 context is available.
 * Software WebGL emulators (SwiftShader, llvmpipe, Microsoft Basic Render)
 * accept GPU initialization but run orders of magnitude slower than SIMD CPU WASM.
 */
function checkHardwareWebGL2(): { supported: boolean; reason?: string } {
  if (typeof document === "undefined") {
    return { supported: false, reason: "Non-browser environment" };
  }
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) {
      return { supported: false, reason: "WebGL2 context unavailable" };
    }
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? "")
      : String(gl.getParameter(gl.RENDERER) ?? "");
    const lower = renderer.toLowerCase();
    if (
      lower.includes("swiftshader") ||
      lower.includes("llvmpipe") ||
      lower.includes("software") ||
      lower.includes("basic render")
    ) {
      return {
        supported: false,
        reason: `Software WebGL renderer detected (${renderer})`,
      };
    }
    return { supported: true };
  } catch {
    return { supported: false, reason: "WebGL2 probe failed" };
  }
}

/**
 * Initialises MediaPipe PoseLandmarker strictly from locally bundled WASM and model assets.
 * Uses GPU delegate on hardware-accelerated browsers and gracefully falls back to CPU
 * when GPU initialisation fails or only software WebGL is available.
 */
export async function createLocalPoseLandmarker(): Promise<LoadedPoseLandmarker> {
  const vision = await import("@mediapipe/tasks-vision");
  const { FilesetResolver, PoseLandmarker: PoseLandmarkerCtor } = vision;

  const wasmFileset = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_ROOT);

  const buildOptions = (delegate: InferenceDelegate) => ({
    baseOptions: {
      modelAssetPath: MEDIAPIPE_MODEL_PATH,
      delegate,
    },
    runningMode: "VIDEO" as const,
    numPoses: 1,
    minPoseDetectionConfidence: 0.5,
    minPosePresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
  });

  const glCheck = checkHardwareWebGL2();

  if (glCheck.supported) {
    try {
      const landmarker = await PoseLandmarkerCtor.createFromOptions(
        wasmFileset,
        buildOptions("GPU")
      );
      return {
        landmarker,
        delegate: "GPU",
        fallbackNotice: null,
      };
    } catch (gpuError) {
      const gpuMessage =
        gpuError instanceof Error ? gpuError.message : "GPU delegate unavailable";
      return initCpuFallback(PoseLandmarkerCtor, wasmFileset, buildOptions, gpuMessage);
    }
  }

  return initCpuFallback(
    PoseLandmarkerCtor,
    wasmFileset,
    buildOptions,
    glCheck.reason ?? "Hardware GPU unavailable"
  );
}

async function initCpuFallback(
  PoseLandmarkerCtor: typeof PoseLandmarker,
  wasmFileset: Awaited<ReturnType<typeof import("@mediapipe/tasks-vision").FilesetResolver.forVisionTasks>>,
  buildOptions: (delegate: InferenceDelegate) => {
    baseOptions: { modelAssetPath: string; delegate: InferenceDelegate };
    runningMode: "VIDEO";
    numPoses: number;
    minPoseDetectionConfidence: number;
    minPosePresenceConfidence: number;
    minTrackingConfidence: number;
  },
  reason: string
): Promise<LoadedPoseLandmarker> {
  try {
    const landmarker = await PoseLandmarkerCtor.createFromOptions(
      wasmFileset,
      buildOptions("CPU")
    );
    return {
      landmarker,
      delegate: "CPU",
      fallbackNotice: `GPU delegate fallback (${reason}). Running locally on SIMD CPU.`,
    };
  } catch (cpuError) {
    const cpuMessage =
      cpuError instanceof Error ? cpuError.message : "Unknown initialization error";
    throw new Error(
      `Unable to initialize local MediaPipe Pose Landmarker (GPU and CPU failed): ${cpuMessage}`
    );
  }
}
