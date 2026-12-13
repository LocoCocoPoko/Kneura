"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PoseLandmarker } from "@mediapipe/tasks-vision";
import {
  Activity,
  AlertTriangle,
  Camera,
  CameraOff,
  Film,
  FlipHorizontal2,
  Lock,
  Pause,
  Play,
  Repeat2,
  RotateCcw,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Square,
  SwitchCamera,
  Timer,
  Upload,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { SessionSummaryCard } from "@/components/movement/SessionSummaryCard";
import { computeJointAngles } from "@/lib/pose/geometry";
import { evaluateObservableFeedback } from "@/lib/pose/feedback";
import { createLocalPoseLandmarker } from "@/lib/pose/mediapipeLoader";
import {
  buildCalibratedThresholds,
  DEFAULT_SIT_TO_STAND_THRESHOLDS,
  SitToStandEngine,
} from "@/lib/pose/sitToStandMachine";
import { clearPoseCanvas, renderPoseSkeleton } from "@/lib/pose/skeletonRenderer";
import type {
  AnalysisMode,
  InferenceDelegate,
  JointAngles,
  MovementSessionSummary,
  ObservableCue,
  SessionLifecycle,
  SitToStandSnapshot,
  SitToStandState,
  SitToStandThresholds,
  TriggeredCueRecord,
} from "@/lib/pose/types";

const DEFAULT_SAMPLE_VIDEO_URL = "/demo/kneura-sit-to-stand-sample.mp4";
const MIN_INFERENCE_INTERVAL_MS = 33; // ~30 fps cap to keep rendering smooth
const MIN_RELIABLE_FRAMES_FOR_AVG = 8;

const STATE_ORDER: Array<{ id: SitToStandState; label: string }> = [
  { id: "WAITING_FOR_SEATED", label: "Wait" },
  { id: "SEATED", label: "Seated" },
  { id: "RISING", label: "Rising" },
  { id: "STANDING", label: "Standing" },
  { id: "LOWERING", label: "Lowering" },
];

type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (
    callback: (now: number, metadata: { mediaTime: number }) => void
  ) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

function formatClock(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function MovementAnalysisWorkspace() {
  const { state: kneuraState, locale, logExerciseSession } = useKneura();
  const realSafetyStatus = kneuraState.realSafety.status;
  const urgentLocked = realSafetyStatus === "URGENT_MEDICAL_ASSESSMENT";
  const canLogRealSession = realSafetyStatus === "CONTINUE";

  // Mode & media sources
  const [mode, setMode] = useState<AnalysisMode>("live-camera");
  const [sampleVideoUrl, setSampleVideoUrl] = useState<string>(DEFAULT_SAMPLE_VIDEO_URL);
  const [sampleVideoLabel, setSampleVideoLabel] = useState<string>(
    "Bundled CDC Side-On Sit-to-Stand Sample (Public Domain)"
  );
  const [mirrored, setMirrored] = useState<boolean>(true);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("");

  // Session lifecycle & MediaPipe status
  const [lifecycle, setLifecycle] = useState<SessionLifecycle>("idle");
  const [statusMessage, setStatusMessage] = useState<string>(
    "Ready. Select Live Camera or Sample Video Demo Mode, then press Start Session."
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [delegate, setDelegate] = useState<InferenceDelegate | null>(null);
  const [delegateNotice, setDelegateNotice] = useState<string | null>(null);
  const [processingFps, setProcessingFps] = useState<number>(0);

  // Live telemetry
  const [snapshot, setSnapshot] = useState<SitToStandSnapshot>(() =>
    new SitToStandEngine().getSnapshot()
  );
  const [angles, setAngles] = useState<JointAngles | null>(null);
  const [currentCue, setCurrentCue] = useState<ObservableCue>({
    id: "idle",
    message:
      "Position your camera side-on. Ensure your entire body, including your hip, knee and ankle, is visible.",
    severity: "neutral",
  });
  const [durationMs, setDurationMs] = useState<number>(0);

  // Calibration & thresholds
  const [thresholds, setThresholds] = useState<SitToStandThresholds>(
    DEFAULT_SIT_TO_STAND_THRESHOLDS
  );
  const [showCalibration, setShowCalibration] = useState<boolean>(false);
  const [seatedRefDeg, setSeatedRefDeg] = useState<number | null>(null);
  const [standingRefDeg, setStandingRefDeg] = useState<number | null>(null);

  // Summary
  const [summary, setSummary] = useState<MovementSessionSummary | null>(null);
  const [loggedToRecovery, setLoggedToRecovery] = useState<boolean>(false);

  // Refs for real-time loop & cleanup
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const delegateRef = useRef<InferenceDelegate | null>(null);
  const engineRef = useRef<SitToStandEngine>(new SitToStandEngine());
  const loopActiveRef = useRef<boolean>(false);
  const loopTokenRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const vfcIdRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const lastInferencePerfRef = useRef<number>(0);
  const lastMediaPipeTimestampRef = useRef<number>(0);
  const sessionStartPerfRef = useRef<number | null>(null);
  const accumulatedDurationRef = useRef<number>(0);
  const fpsCounterRef = useRef<{ frames: number; windowStart: number }>({
    frames: 0,
    windowStart: 0,
  });
  const cueCountsRef = useRef<Map<string, TriggeredCueRecord>>(new Map());
  const lastRecordedCueIdRef = useRef<string | null>(null);
  const mirroredRef = useRef<boolean>(mirrored);
  const modeRef = useRef<AnalysisMode>(mode);

  useEffect(() => {
    mirroredRef.current = mirrored;
  }, [mirrored]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const stopFrameLoop = useCallback(() => {
    loopActiveRef.current = false;
    loopTokenRef.current += 1;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const video = videoRef.current as VideoWithFrameCallback | null;
    if (video && vfcIdRef.current !== null && video.cancelVideoFrameCallback) {
      video.cancelVideoFrameCallback(vfcIdRef.current);
      vfcIdRef.current = null;
    }
  }, []);

  const stopCameraTracks = useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.onended = null;
        track.stop();
      }
      streamRef.current = null;
    }
    const video = videoRef.current;
    if (video && video.srcObject) {
      video.srcObject = null;
    }
  }, []);

  const ensureLandmarker = useCallback(async (): Promise<PoseLandmarker> => {
    if (landmarkerRef.current) {
      return landmarkerRef.current;
    }
    setStatusMessage("Initializing local MediaPipe Pose Landmarker...");
    const loaded = await createLocalPoseLandmarker();
    landmarkerRef.current = loaded.landmarker;
    delegateRef.current = loaded.delegate;
    setDelegate(loaded.delegate);
    setDelegateNotice(loaded.fallbackNotice);
    return loaded.landmarker;
  }, []);

  const refreshCameraList = useCallback(async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.enumerateDevices
    ) {
      return;
    }
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter((d) => d.kind === "videoinput");
      setCameras(videoInputs);
      setSelectedDeviceId((prev) =>
        prev && videoInputs.some((d) => d.deviceId === prev)
          ? prev
          : videoInputs[0]?.deviceId ?? ""
      );
    } catch {
      // Enumeration is optional; ignore if restricted before permission
    }
  }, []);

  const resetTrackingMetrics = useCallback(() => {
    const fresh = engineRef.current.reset();
    setSnapshot(fresh);
    setAngles(null);
    setDurationMs(0);
    setProcessingFps(0);
    setSummary(null);
    setLoggedToRecovery(false);
    accumulatedDurationRef.current = 0;
    sessionStartPerfRef.current = null;
    lastVideoTimeRef.current = -1;
    lastInferencePerfRef.current = 0;
    cueCountsRef.current.clear();
    lastRecordedCueIdRef.current = null;
    fpsCounterRef.current = { frames: 0, windowStart: performance.now() };
    clearPoseCanvas(canvasRef.current);
  }, []);

  const finalizeSession = useCallback(
    (finalMode: AnalysisMode) => {
      stopFrameLoop();
      if (sessionStartPerfRef.current !== null) {
        accumulatedDurationRef.current += performance.now() - sessionStartPerfRef.current;
        sessionStartPerfRef.current = null;
      }
      const totalDurationMs = Math.round(accumulatedDurationRef.current);
      setDurationMs(totalDurationMs);

      const finalSnap = engineRef.current.getSnapshot();
      setSnapshot(finalSnap);

      const totalStateTime = Object.values(finalSnap.stateDurationsMs).reduce(
        (acc, v) => acc + v,
        0
      );

      setSummary({
        mode: finalMode,
        totalRepetitions: finalSnap.repetitions,
        durationMs: totalDurationMs,
        averageKneeAngle:
          finalSnap.reliableFrames >= MIN_RELIABLE_FRAMES_FOR_AVG
            ? finalSnap.averageKneeAngle
            : null,
        reliableFrames: finalSnap.reliableFrames,
        lowConfidenceFrames: finalSnap.lowConfidenceFrames,
        stateDurationsMs: finalSnap.stateDurationsMs,
        hasReliableStateDurations:
          finalSnap.reliableFrames >= MIN_RELIABLE_FRAMES_FOR_AVG && totalStateTime > 200,
        triggeredCues: Array.from(cueCountsRef.current.values()),
        delegateUsed: delegateRef.current,
        completedAt: new Date().toISOString(),
      });

      if (finalMode === "live-camera") {
        stopCameraTracks();
      } else if (videoRef.current) {
        videoRef.current.pause();
      }

      setLifecycle("completed");
      setStatusMessage("Session finished. Review the non-clinical summary below.");
    },
    [stopCameraTracks, stopFrameLoop]
  );

  const runFrameInference = useCallback(
    (token: number) => {
      if (!loopActiveRef.current || loopTokenRef.current !== token) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const landmarker = landmarkerRef.current;

      if (!video || !canvas || !landmarker) return;

      const nowPerf = performance.now();

      // Update live clock
      if (sessionStartPerfRef.current !== null) {
        setDurationMs(
          Math.round(accumulatedDurationRef.current + (nowPerf - sessionStartPerfRef.current))
        );
      }

      // Skip if video isn't ready or frame hasn't advanced
      const ready =
        video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
        video.videoWidth > 0 &&
        video.videoHeight > 0;

      if (
        ready &&
        video.currentTime !== lastVideoTimeRef.current &&
        nowPerf - lastInferencePerfRef.current >= MIN_INFERENCE_INTERVAL_MS
      ) {
        lastVideoTimeRef.current = video.currentTime;
        lastInferencePerfRef.current = nowPerf;

        // MediaPipe VIDEO mode requires strictly monotonically increasing timestamps
        const monotonicTs = Math.max(
          Math.round(nowPerf),
          lastMediaPipeTimestampRef.current + 1
        );
        lastMediaPipeTimestampRef.current = monotonicTs;

        try {
          const result = landmarker.detectForVideo(video, monotonicTs);
          const poseLandmarks = result.landmarks?.[0] ?? null;

          const computedAngles = computeJointAngles(
            poseLandmarks,
            video.videoWidth,
            video.videoHeight
          );
          const nextSnap = engineRef.current.update(
            computedAngles.kneeAngle,
            computedAngles.reliable,
            monotonicTs
          );
          const cue = evaluateObservableFeedback(
            computedAngles,
            nextSnap.state,
            engineRef.current.getThresholds()
          );

          // Record distinct cue transitions for Session Summary
          if (cue.id !== lastRecordedCueIdRef.current) {
            lastRecordedCueIdRef.current = cue.id;
            const existing = cueCountsRef.current.get(cue.id);
            if (existing) {
              existing.count += 1;
            } else {
              cueCountsRef.current.set(cue.id, {
                id: cue.id,
                message: cue.message,
                count: 1,
              });
            }
          }

          renderPoseSkeleton({
            canvas,
            video,
            landmarks: poseLandmarks,
            angles: computedAngles,
            mirrored: modeRef.current === "live-camera" && mirroredRef.current,
          });

          setAngles(computedAngles);
          setSnapshot(nextSnap);
          setCurrentCue(cue);

          // Update actual measured FPS every 750ms
          fpsCounterRef.current.frames += 1;
          const elapsed = nowPerf - fpsCounterRef.current.windowStart;
          if (elapsed >= 750) {
            setProcessingFps(
              Math.round((fpsCounterRef.current.frames * 1000) / elapsed)
            );
            fpsCounterRef.current = { frames: 0, windowStart: nowPerf };
          }
        } catch (err) {
          console.error("MediaPipe frame inference error:", err);
        }
      }
    },
    []
  );

  const startFrameLoop = useCallback(() => {
    stopFrameLoop();
    const video = videoRef.current as VideoWithFrameCallback | null;
    if (!video) return;

    loopActiveRef.current = true;
    const token = loopTokenRef.current;
    fpsCounterRef.current = { frames: 0, windowStart: performance.now() };

    if (typeof video.requestVideoFrameCallback === "function") {
      const onVideoFrame = () => {
        if (!loopActiveRef.current || loopTokenRef.current !== token) return;
        runFrameInference(token);
        if (loopActiveRef.current && loopTokenRef.current === token && video.requestVideoFrameCallback) {
          vfcIdRef.current = video.requestVideoFrameCallback(onVideoFrame);
        }
      };
      vfcIdRef.current = video.requestVideoFrameCallback(onVideoFrame);
    } else {
      const onAnimationFrame = () => {
        if (!loopActiveRef.current || loopTokenRef.current !== token) return;
        runFrameInference(token);
        if (loopActiveRef.current && loopTokenRef.current === token) {
          rafIdRef.current = requestAnimationFrame(onAnimationFrame);
        }
      };
      rafIdRef.current = requestAnimationFrame(onAnimationFrame);
    }
  }, [runFrameInference, stopFrameLoop]);

  const startLiveCameraSession = useCallback(async (overrideFacing?: "user" | "environment") => {
    setErrorMessage(null);

    if (typeof window !== "undefined" && !window.isSecureContext) {
      setLifecycle("error");
      setErrorMessage(
        "Live camera access requires a secure browser context (HTTPS or localhost). Switch to Sample Video Demo Mode or open KNEURA over HTTPS/localhost."
      );
      return;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function"
    ) {
      setLifecycle("error");
      setErrorMessage(
        "This browser does not expose camera access (getUserMedia). You can still test real MediaPipe pose detection in Sample Video Demo Mode."
      );
      return;
    }

    setLifecycle("initializing");
    resetTrackingMetrics();

    try {
      await ensureLandmarker();
      setStatusMessage("Requesting camera permission...");

      const activeFacing = overrideFacing ?? facingMode;
      const useDeviceId = !overrideFacing && Boolean(selectedDeviceId);
      const videoConstraints: MediaTrackConstraints = useDeviceId
        ? {
            deviceId: { exact: selectedDeviceId },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          }
        : {
            facingMode: { ideal: activeFacing },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          };

      const stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraints,
        audio: false,
      });

      streamRef.current = stream;
      await refreshCameraList();

      const track = stream.getVideoTracks()[0];
      if (track) {
        track.onended = () => {
          if (loopActiveRef.current) {
            setErrorMessage(
              "Your camera stream ended unexpectedly. Check your webcam connection and start a new session."
            );
            finalizeSession("live-camera");
          }
        };
      }

      const video = videoRef.current;
      if (!video) {
        stopCameraTracks();
        setLifecycle("error");
        setErrorMessage("Video element unavailable.");
        return;
      }

      video.removeAttribute("src");
      video.srcObject = stream;
      video.muted = true;
      video.playsInline = true;
      await video.play();

      sessionStartPerfRef.current = performance.now();
      setLifecycle("running");
      setStatusMessage("Live camera pose tracking active (100% in-browser).");
      startFrameLoop();
    } catch (err) {
      stopCameraTracks();
      setLifecycle("error");

      if (err instanceof DOMException) {
        if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
          setErrorMessage(
            "Camera permission was denied. Allow camera access in your browser site settings and try again, or switch to Sample Video Demo Mode."
          );
        } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
          setErrorMessage(
            "No camera was detected on this device. Connect a webcam or switch to Sample Video Demo Mode to run genuine MediaPipe inference on the bundled video."
          );
        } else if (err.name === "NotReadableError") {
          setErrorMessage(
            "The camera is currently in use by another application. Close the other app and try again."
          );
        } else {
          setErrorMessage(`Camera setup failed (${err.name}): ${err.message}`);
        }
      } else {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Unable to initialize camera or MediaPipe Pose Landmarker."
        );
      }
    }
  }, [
    ensureLandmarker,
    facingMode,
    finalizeSession,
    refreshCameraList,
    resetTrackingMetrics,
    selectedDeviceId,
    startFrameLoop,
    stopCameraTracks,
  ]);

  const handleToggleFacingMode = useCallback(async () => {
    const nextFacing: "user" | "environment" =
      facingMode === "user" ? "environment" : "user";
    setFacingMode(nextFacing);
    setSelectedDeviceId("");
    setMirrored(nextFacing === "user");

    if (mode === "live-camera" && (lifecycle === "running" || lifecycle === "paused")) {
      stopFrameLoop();
      stopCameraTracks();
      await startLiveCameraSession(nextFacing);
    }
  }, [
    facingMode,
    lifecycle,
    mode,
    startLiveCameraSession,
    stopCameraTracks,
    stopFrameLoop,
  ]);

  const startSampleVideoSession = useCallback(async () => {
    setErrorMessage(null);
    setLifecycle("initializing");
    stopCameraTracks();
    resetTrackingMetrics();

    try {
      await ensureLandmarker();
      const video = videoRef.current;
      if (!video) {
        setLifecycle("error");
        setErrorMessage("Sample video element unavailable.");
        return;
      }

      setStatusMessage("Loading sample sit-to-stand video...");
      video.srcObject = null;
      video.src = sampleVideoUrl;
      video.muted = true;
      video.playsInline = true;
      video.currentTime = 0;

      await new Promise<void>((resolve, reject) => {
        const onLoaded = () => {
          cleanup();
          resolve();
        };
        const onErr = () => {
          cleanup();
          reject(
            new Error(
              `Could not load sample video (${sampleVideoUrl}). Try loading a local .mp4 or .webm file using the picker.`
            )
          );
        };
        const cleanup = () => {
          video.removeEventListener("loadeddata", onLoaded);
          video.removeEventListener("error", onErr);
        };
        if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          resolve();
          return;
        }
        video.addEventListener("loadeddata", onLoaded);
        video.addEventListener("error", onErr);
        video.load();
      });

      await video.play();
      sessionStartPerfRef.current = performance.now();
      setLifecycle("running");
      setStatusMessage("Sample Video Demo active — running live MediaPipe inference.");
      startFrameLoop();
    } catch (err) {
      setLifecycle("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to play sample video or initialize MediaPipe."
      );
    }
  }, [
    ensureLandmarker,
    resetTrackingMetrics,
    sampleVideoUrl,
    startFrameLoop,
    stopCameraTracks,
  ]);

  const handleStartOrResume = useCallback(async () => {
    if (lifecycle === "paused") {
      const video = videoRef.current;
      if (video) {
        await video.play();
      }
      sessionStartPerfRef.current = performance.now();
      setLifecycle("running");
      setStatusMessage(
        mode === "sample-video"
          ? "Sample Video Demo resumed."
          : "Live camera pose tracking resumed."
      );
      startFrameLoop();
      return;
    }

    if (mode === "sample-video") {
      await startSampleVideoSession();
    } else {
      await startLiveCameraSession();
    }
  }, [lifecycle, mode, startFrameLoop, startLiveCameraSession, startSampleVideoSession]);

  const handlePause = useCallback(() => {
    if (lifecycle !== "running") return;
    stopFrameLoop();
    if (sessionStartPerfRef.current !== null) {
      accumulatedDurationRef.current += performance.now() - sessionStartPerfRef.current;
      sessionStartPerfRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setLifecycle("paused");
    setStatusMessage("Session paused. Press Start Session to resume.");
  }, [lifecycle, stopFrameLoop]);

  const handleStop = useCallback(() => {
    if (lifecycle === "idle") return;
    finalizeSession(mode);
  }, [finalizeSession, lifecycle, mode]);

  const handleReset = useCallback(() => {
    stopFrameLoop();
    if (mode === "live-camera") {
      stopCameraTracks();
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    resetTrackingMetrics();
    setErrorMessage(null);
    setLifecycle("idle");
    setCurrentCue({
      id: "idle",
      message:
        "Position your camera side-on. Ensure your entire body, including your hip, knee and ankle, is visible.",
      severity: "neutral",
    });
    setStatusMessage("Session reset. Press Start Session to begin.");
  }, [mode, resetTrackingMetrics, stopCameraTracks, stopFrameLoop]);

  const handleReplaySample = useCallback(async () => {
    if (mode !== "sample-video") return;
    await startSampleVideoSession();
  }, [mode, startSampleVideoSession]);

  const handleSwitchMode = useCallback(
    (nextMode: AnalysisMode) => {
      if (nextMode === mode) return;
      stopFrameLoop();
      stopCameraTracks();
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute("src");
        videoRef.current.srcObject = null;
      }
      resetTrackingMetrics();
      setErrorMessage(null);
      setLifecycle("idle");
      setMode(nextMode);
      setStatusMessage(
        nextMode === "sample-video"
          ? "Sample Video Demo Mode selected — no webcam permission required. Press Start Session to run MediaPipe on the sample video."
          : "Live Camera Mode selected. Position your camera side-on and press Start Session."
      );
    },
    [mode, resetTrackingMetrics, stopCameraTracks, stopFrameLoop]
  );

  const handleLocalVideoUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      setSampleVideoUrl(url);
      setSampleVideoLabel(`Local Video File: ${file.name}`);

      // Reset current sample playback cleanly so user can run fresh inference
      stopFrameLoop();
      resetTrackingMetrics();
      setErrorMessage(null);
      setLifecycle("idle");
      setStatusMessage(
        `Loaded "${file.name}". Press Start Session to run local MediaPipe pose analysis.`
      );
      event.target.value = "";
    },
    [resetTrackingMetrics, stopFrameLoop]
  );

  const handleRestoreBundledSample = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setSampleVideoUrl(DEFAULT_SAMPLE_VIDEO_URL);
    setSampleVideoLabel("Bundled CDC Side-On Sit-to-Stand Sample (Public Domain)");
    stopFrameLoop();
    resetTrackingMetrics();
    setErrorMessage(null);
    setLifecycle("idle");
    setStatusMessage("Restored bundled side-on sample video. Press Start Session.");
  }, [resetTrackingMetrics, stopFrameLoop]);

  // Calibration handlers
  const handleCaptureSeated = useCallback(() => {
    if (!angles?.reliable || angles.kneeAngle === null) return;
    const captured = Math.round(angles.kneeAngle);
    setSeatedRefDeg(captured);
    if (standingRefDeg !== null && standingRefDeg > captured + 20) {
      const next = buildCalibratedThresholds(captured, standingRefDeg, thresholds);
      const applied = engineRef.current.updateThresholds(next);
      setThresholds(applied);
    } else {
      const applied = engineRef.current.updateThresholds({
        seatedKneeMaxDeg: Math.min(135, captured + 12),
        risingStartDeg: Math.min(142, captured + 19),
      });
      setThresholds(applied);
    }
  }, [angles, standingRefDeg, thresholds]);

  const handleCaptureStanding = useCallback(() => {
    if (!angles?.reliable || angles.kneeAngle === null) return;
    const captured = Math.round(angles.kneeAngle);
    setStandingRefDeg(captured);
    if (seatedRefDeg !== null && captured > seatedRefDeg + 20) {
      const next = buildCalibratedThresholds(seatedRefDeg, captured, thresholds);
      const applied = engineRef.current.updateThresholds(next);
      setThresholds(applied);
    } else {
      const applied = engineRef.current.updateThresholds({
        standingKneeMinDeg: Math.max(130, captured - 10),
        loweringStartDeg: Math.max(124, captured - 18),
      });
      setThresholds(applied);
    }
  }, [angles, seatedRefDeg, thresholds]);

  const handleSliderChange = useCallback(
    (key: "seatedKneeMaxDeg" | "standingKneeMinDeg", value: number) => {
      const updated = engineRef.current.updateThresholds(
        key === "seatedKneeMaxDeg"
          ? { seatedKneeMaxDeg: value, risingStartDeg: value + 7 }
          : { standingKneeMinDeg: value, loweringStartDeg: value - 10 }
      );
      setThresholds(updated);
    },
    []
  );

  const handleResetThresholds = useCallback(() => {
    setSeatedRefDeg(null);
    setStandingRefDeg(null);
    const applied = engineRef.current.updateThresholds(DEFAULT_SIT_TO_STAND_THRESHOLDS);
    setThresholds(applied);
  }, []);

  // Automatically finalize sample video when playback finishes
  const handleSampleVideoEnded = useCallback(() => {
    if (modeRef.current === "sample-video" && loopActiveRef.current) {
      finalizeSession("sample-video");
    }
  }, [finalizeSession]);

  // Keep canvas cleared/resized cleanly on window resize
  useEffect(() => {
    const onResize = () => {
      if (!loopActiveRef.current && canvasRef.current) {
        clearPoseCanvas(canvasRef.current);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      stopFrameLoop();
      stopCameraTracks();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      if (landmarkerRef.current) {
        try {
          landmarkerRef.current.close();
        } catch {
          // Ignore disposal errors on unmount
        }
        landmarkerRef.current = null;
      }
    };
  }, [stopCameraTracks, stopFrameLoop]);

  const handleLogToRecovery = useCallback(() => {
    if (!summary || loggedToRecovery) return;
    const isSample = summary.mode === "sample-video";
    if (!isSample && !canLogRealSession) return;
    const mins = Math.max(1, Math.round(summary.durationMs / 60000));
    const result = logExerciseSession({
      exerciseSlug: "sit-to-stand",
      exerciseName: isSample
        ? "Sit-to-Stand (Sample Video Demo)"
        : "Sit-to-Stand (Camera Analysis)",
      completed: true,
      durationMinutes: mins,
      repetitions: summary.totalRepetitions,
      comfort: "comfortable",
      clinicianPlanNote: `Browser MediaPipe session: ${summary.totalRepetitions} detected repetitions, ${summary.reliableFrames} reliable frames.`,
      targetSample: isSample,
    });
    if (result.ok) {
      setLoggedToRecovery(true);
    }
  }, [canLogRealSession, logExerciseSession, loggedToRecovery, summary]);

  const isRunning = lifecycle === "running";
  const isPaused = lifecycle === "paused";
  const isInitializing = lifecycle === "initializing";
  const liveCameraBlockedByUrgent = mode === "live-camera" && urgentLocked;

  return (
    <div className="space-y-6">
      {/* Prominent Experimental & Educational Notice (verbatim) */}
      <ClinicalCallout tone="caution" title={locale.movement.noticeTitle}>
        {locale.movement.noticeBody}
      </ClinicalCallout>

      {/* Safety Gate Status Bar */}
      <div className="neutral-strip flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <ShieldCheck className="h-4 w-4 text-slate-500" />
          <span className="font-medium text-slate-700">Pre-Session Safety Status:</span>
          <SafetyStatusBadge status={realSafetyStatus} />
        </div>
        <Link
          href="/safety-screen?exercise=sit-to-stand"
          className="text-xs font-semibold text-[#0F766E] hover:underline"
        >
          {realSafetyStatus === "CONTINUE"
            ? "Re-run Safety Screen"
            : "Complete Safety Screening Gate →"}
        </Link>
      </div>

      {/* Mode Switcher: LIVE CAMERA MODE / SAMPLE VIDEO DEMO MODE */}
      <section className="surface-section space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Movement analysis input mode"
            className="inline-flex w-full max-w-full gap-1 rounded-full bg-slate-200/80 p-1 sm:w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "live-camera"}
              onClick={() => handleSwitchMode("live-camera")}
              className={`inline-flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:w-fit sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                mode === "live-camera"
                  ? "bg-[#0F766E] text-white shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Camera className="h-4 w-4 shrink-0" />
              <span>{locale.movement.liveCameraMode}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "sample-video"}
              onClick={() => handleSwitchMode("sample-video")}
              className={`inline-flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:w-fit sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                mode === "sample-video"
                  ? "bg-[#0F766E] text-white shadow-sm"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Film className="h-4 w-4 shrink-0" />
              <span>{locale.movement.sampleVideoMode}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === "sample-video" && (
              <span
                data-testid="sample-video-demo-badge"
                className="font-mono text-xs font-semibold tracking-wide text-slate-700"
              >
                SAMPLE VIDEO DEMO
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Lock className="h-3.5 w-3.5 text-slate-500" />
              Local Browser Inference Only
            </span>
          </div>
        </div>

        {/* Positioning Instruction (verbatim) */}
        <div className="neutral-strip text-sm font-medium">
          {locale.movement.positioningInstruction}
        </div>

        {/* Sample Video Controls (Local File Picker + Bundled Asset indicator) */}
        {mode === "sample-video" && (
          <div className="neutral-strip flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs">
              <p className="font-semibold text-slate-900">
                Active Video: <span className="font-normal text-slate-700">{sampleVideoLabel}</span>
              </p>
              <p className="text-slate-600">
                Runs the exact same local MediaPipe Pose Landmarker, angle formulas, and state machine as Live Camera Mode — no webcam permission required.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm"
                onChange={handleLocalVideoUpload}
                className="hidden"
                aria-label="Load Local Video File"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="secondary-button min-h-[44px] text-xs"
              >
                <Upload className="h-3.5 w-3.5 text-slate-500" />
                Load Local Video File
              </button>
              {sampleVideoUrl !== DEFAULT_SAMPLE_VIDEO_URL && (
                <button
                  type="button"
                  onClick={handleRestoreBundledSample}
                  className="secondary-button min-h-[44px] text-xs"
                >
                  Use Bundled Sample
                </button>
              )}
            </div>
          </div>
        )}

        {/* Live Camera Options (Front/Rear switch, Device selector + Mirror toggle) */}
        {mode === "live-camera" && (
          <div className="neutral-strip flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              {cameras.length > 0 ? (
                <label className="inline-flex items-center gap-2 text-slate-700 font-medium">
                  <span>Camera:</span>
                  <select
                    value={selectedDeviceId}
                    onChange={(e) => setSelectedDeviceId(e.target.value)}
                    disabled={isRunning || isInitializing}
                    className="min-h-[44px] rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-800 disabled:opacity-60"
                  >
                    {cameras.map((cam, index) => (
                      <option key={cam.deviceId || index} value={cam.deviceId}>
                        {cam.label || `Camera ${index + 1}`}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <span className="text-slate-600">
                  Camera list populates automatically once browser permission is granted.
                </span>
              )}
            </div>
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
              <button
                type="button"
                disabled={isInitializing}
                onClick={handleToggleFacingMode}
                data-testid="switch-camera-facing"
                className="secondary-button inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 px-3 py-2 text-xs sm:flex-none"
              >
                <SwitchCamera className="h-4 w-4 text-[#0F766E]" />
                <span>
                  {facingMode === "user" ? "Camera: Front" : "Camera: Rear"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMirrored((prev) => !prev)}
                className={`secondary-button inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 px-3 py-2 text-xs sm:flex-none ${
                  mirrored
                    ? "border-[#0F766E] bg-[#F9FAFB] text-[#0F766E]"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                <FlipHorizontal2 className="h-4 w-4" />
                <span>Mirror: {mirrored ? "On" : "Off"}</span>
              </button>
            </div>
          </div>
        )}

        {/* Urgent Safety Lock warning for live exercise */}
        {liveCameraBlockedByUrgent && (
          <div className="flex items-start gap-3 rounded-md border border-red-300 bg-white p-4 text-sm text-slate-800">
            <ShieldAlert className="h-5 w-5 shrink-0 text-red-700 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">
                Live exercise is currently blocked by an Urgent Medical Assessment safety lock.
              </p>
              <p className="text-xs text-slate-600">
                Please seek prompt clinical evaluation rather than performing live knee exercises. You may still switch to <strong>SAMPLE VIDEO DEMO MODE</strong> to inspect the pose-estimation pipeline without exercising.
              </p>
            </div>
          </div>
        )}

        {/* Error banner */}
        {errorMessage && (
          <div
            role="alert"
            className="neutral-strip flex items-start gap-3 text-sm"
          >
            <CameraOff className="h-5 w-5 shrink-0 text-slate-500 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">Session Notice</p>
              <p className="text-xs text-slate-600 leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Main 2-Column Interactive Stage: Video + Canvas Overlay | Live Telemetry */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Video Preview + Synchronised Skeleton Canvas */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-300 bg-[#111827] sm:aspect-video">
              <video
                ref={videoRef}
                muted
                playsInline
                onEnded={handleSampleVideoEnded}
                className={`h-full w-full object-contain ${
                  mode === "live-camera" && mirrored ? "-scale-x-100" : ""
                }`}
              />
              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-label="Real-time MediaPipe pose skeleton overlay"
              />

              {/* Persistent Sample Demo Watermark inside viewport */}
              {mode === "sample-video" && (
                <div className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/40 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white">
                  SAMPLE VIDEO DEMO
                </div>
              )}

              {/* Live status chip */}
              <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-slate-900/80 px-2.5 py-1 font-mono tabular-nums text-[11px] text-slate-100 backdrop-blur-xs">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRunning
                      ? "bg-[#0F766E] animate-pulse"
                      : isInitializing
                        ? "bg-slate-400 animate-pulse"
                        : "bg-slate-400"
                  }`}
                />
                <span>
                  {isRunning
                    ? `${delegate ?? "MP"} · ${processingFps} fps`
                    : lifecycle.toUpperCase()}
                </span>
              </div>

              {/* Mobile Compact Live HUD Badge (Knee Angle + Reps) */}
              {lifecycle !== "idle" && (
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 md:hidden">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/85 px-3 py-1.5 font-mono tabular-nums text-xs text-white backdrop-blur-md">
                    <span className="text-slate-300">Knee</span>
                    <strong className="text-sm font-bold text-cyan-300">
                      {angles?.reliable && angles.kneeAngle !== null
                        ? `${angles.kneeAngle}°`
                        : "—"}
                    </strong>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/85 px-3 py-1.5 font-mono tabular-nums text-xs text-white backdrop-blur-md">
                    <span className="text-slate-300">Reps</span>
                    <strong className="text-sm font-bold text-emerald-300">
                      {snapshot.repetitions}
                    </strong>
                  </div>
                </div>
              )}

              {/* Idle Placeholder Overlay */}
              {lifecycle === "idle" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center text-white">
                  {mode === "sample-video" ? (
                    <Film className="h-10 w-10 text-white/80 mb-3" />
                  ) : (
                    <Camera className="h-10 w-10 text-white/80 mb-3" />
                  )}
                  <p className="font-heading text-base font-bold">
                    {mode === "sample-video"
                      ? "Sample Video Demo Ready"
                      : "Live Camera Preview Ready"}
                  </p>
                  <p className="mt-1 max-w-md text-xs text-slate-300 leading-relaxed">
                    {mode === "sample-video"
                      ? "Press Start Session to play the bundled side-on sit-to-stand video through MediaPipe Pose Landmarker in your browser."
                      : "Press Start Session to request camera permission and begin local browser-based Sit-to-Stand tracking."}
                  </p>
                </div>
              )}
            </div>

            {/* Session Control Buttons (44px+ mobile touch targets) */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
              <button
                type="button"
                disabled={isRunning || isInitializing || liveCameraBlockedByUrgent}
                onClick={handleStartOrResume}
                className="primary-button col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-2.5 text-sm disabled:opacity-50 sm:col-span-1 sm:min-h-[44px]"
              >
                <Play className="h-4 w-4" />
                <span>
                  {isInitializing
                    ? "Initializing..."
                    : isPaused
                      ? "Resume Session"
                      : "Start Session"}
                </span>
              </button>

              <button
                type="button"
                disabled={!isRunning}
                onClick={handlePause}
                className="secondary-button inline-flex min-h-[44px] items-center justify-center gap-2 px-3.5 py-2.5 text-sm disabled:opacity-50"
              >
                <Pause className="h-4 w-4" />
                <span>Pause</span>
              </button>

              <button
                type="button"
                disabled={lifecycle === "idle" || isInitializing}
                onClick={handleStop}
                className="secondary-button inline-flex min-h-[44px] items-center justify-center gap-2 px-3.5 py-2.5 text-sm disabled:opacity-50"
              >
                <Square className="h-4 w-4" />
                <span>Stop</span>
              </button>

              <button
                type="button"
                disabled={isInitializing}
                onClick={handleReset}
                className="secondary-button inline-flex min-h-[44px] items-center justify-center gap-2 px-3.5 py-2.5 text-sm disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>

              {mode === "sample-video" && (lifecycle === "completed" || isPaused || isRunning) && (
                <button
                  type="button"
                  disabled={isInitializing}
                  onClick={handleReplaySample}
                  className="secondary-button inline-flex min-h-[44px] items-center justify-center gap-2 px-3.5 py-2.5 text-sm disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay Sample</span>
                </button>
              )}
            </div>

            <p className="text-xs text-slate-500">{statusMessage}</p>
            {delegateNotice && (
              <p className="text-xs text-slate-500">{delegateNotice}</p>
            )}
          </div>

          {/* Right: Live Telemetry, State Machine, Joint Angles & Observable Feedback */}
          <div className="lg:col-span-5 space-y-4">
            {/* Rep Counter & Duration */}
            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center">
                  <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]"><Repeat2 className="h-4 w-4" /></span>
                  <p className="min-w-0 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Repetitions
                  </p>
                </div>
                <p
                  data-testid="rep-counter"
                  className="mt-3 font-mono tabular-nums text-4xl font-bold text-slate-900"
                >
                  {snapshot.repetitions}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  State-machine verified
                </p>
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center">
                  <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700"><Timer className="h-4 w-4" /></span>
                  <p className="min-w-0 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Session Duration
                  </p>
                </div>
                <p className="mt-3 font-mono tabular-nums text-3xl font-bold text-slate-900">
                  {formatClock(durationMs)}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Confidence:{" "}
                  <span className="font-mono tabular-nums font-semibold text-slate-700">
                    {angles ? `${Math.round(angles.confidence * 100)}%` : "—"}
                  </span>
                </p>
              </div>
            </div>

            {/* Current Movement State */}
            <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Activity className="h-4 w-4" /></span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Current Movement State
                  </span>
                </div>
                <span
                  data-testid="movement-state"
                  className="font-mono text-xs font-bold text-[#0F766E]"
                >
                  {snapshot.state}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {STATE_ORDER.map((item) => {
                  const active = snapshot.state === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-lg px-1.5 py-1.5 text-center text-[11px] font-semibold transition-colors ${
                        active
                          ? "bg-[#0F766E] text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detected Joint Angles */}
            <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700"><ScanLine className="h-4 w-4" /></span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Detected Joint Angles
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  {angles?.reliable
                    ? `Active side: ${angles.activeSide.toUpperCase()}`
                    : "Awaiting reliable landmarks"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="min-w-0 rounded-lg bg-slate-50 px-3 py-2">
                  <p className="text-[11px] text-slate-500">Knee (Hip-Knee-Ankle)</p>
                  <p
                    data-testid="knee-angle"
                    className="font-mono tabular-nums text-lg font-bold text-slate-900"
                  >
                    {angles?.reliable && angles.kneeAngle !== null
                      ? `${angles.kneeAngle}°`
                      : "—"}
                  </p>
                </div>

                <div className="min-w-0 rounded-lg bg-slate-50 px-3 py-2">
                  <p className="text-[11px] text-slate-500">Hip (Shoulder-Hip-Knee)</p>
                  <p className="font-mono tabular-nums text-lg font-bold text-slate-900">
                    {angles?.reliable && angles.hipAngle !== null
                      ? `${angles.hipAngle}°`
                      : "—"}
                  </p>
                </div>

                <div className="min-w-0 rounded-lg bg-slate-50 px-3 py-2">
                  <p className="text-[11px] text-slate-500">Ankle (Knee-Ankle-Foot)</p>
                  <p className="font-mono tabular-nums text-lg font-bold text-slate-900">
                    {angles?.reliable && angles.ankleAngle !== null
                      ? `${angles.ankleAngle}°`
                      : "—"}
                  </p>
                </div>

                <div className="min-w-0 rounded-lg bg-slate-50 px-3 py-2">
                  <p className="text-[11px] text-slate-500">Trunk Lean (vs. Vertical)</p>
                  <p className="font-mono tabular-nums text-lg font-bold text-slate-900">
                    {angles?.reliable && angles.trunkLeanAngle !== null
                      ? `${angles.trunkLeanAngle}°`
                      : "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Observable Movement Feedback */}
            <div
              className={`rounded-md border-l-2 border-slate-200 bg-[#F9FAFB] p-4 space-y-1.5 ${
                currentCue.severity === "attention"
                  ? "border-slate-400 bg-[#F9FAFB]"
                  : "border-slate-200 bg-[#F9FAFB]"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                {currentCue.severity === "attention" ? (
                  <AlertTriangle className="h-4 w-4 text-slate-600" />
                ) : (
                  <Activity className="h-4 w-4 text-slate-500" />
                )}
                <span>Observable Movement Feedback</span>
              </div>
              <p
                data-testid="observable-feedback"
                className="text-sm font-medium text-slate-900 leading-relaxed"
              >
                {currentCue.message}
              </p>
              {angles && !angles.reliable && angles.lowConfidenceReason && (
                <p className="text-[11px] text-slate-600">{angles.lowConfidenceReason}</p>
              )}
            </div>
          </div>
        </div>

        {/* Calibration & Adjustable Detection Thresholds */}
        <div className="border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={() => setShowCalibration((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>
              {showCalibration
                ? "Hide Calibration & Detection Thresholds"
                : "Calibrate Seated / Standing Thresholds"}
            </span>
          </button>

          {showCalibration && (
            <div className="mt-3 rounded-md border border-slate-200 bg-[#F9FAFB] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-600 max-w-2xl">
                  These angles are <strong>software event-detection defaults</strong> for camera angle and chair height — not medical targets or recommended exercise ranges.
                </p>
                <button
                  type="button"
                  onClick={handleResetThresholds}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                >
                  Reset Defaults
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled={!angles?.reliable || angles.kneeAngle === null}
                  onClick={handleCaptureSeated}
                  className="secondary-button text-xs disabled:opacity-50"
                >
                  Capture Seated Reference
                  {seatedRefDeg !== null ? ` (${seatedRefDeg}°)` : ""}
                </button>
                <button
                  type="button"
                  disabled={!angles?.reliable || angles.kneeAngle === null}
                  onClick={handleCaptureStanding}
                  className="secondary-button text-xs disabled:opacity-50"
                >
                  Capture Standing Reference
                  {standingRefDeg !== null ? ` (${standingRefDeg}°)` : ""}
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs">
                  <div className="flex justify-between font-medium text-slate-700">
                    <span>Seated Knee Threshold (≤)</span>
                    <span className="font-mono tabular-nums font-bold">
                      {thresholds.seatedKneeMaxDeg}°
                    </span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={135}
                    value={thresholds.seatedKneeMaxDeg}
                    onChange={(e) =>
                      handleSliderChange("seatedKneeMaxDeg", Number(e.target.value))
                    }
                    className="w-full accent-[#0F766E]"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <div className="flex justify-between font-medium text-slate-700">
                    <span>Standing Knee Threshold (≥)</span>
                    <span className="font-mono tabular-nums font-bold">
                      {thresholds.standingKneeMinDeg}°
                    </span>
                  </div>
                  <input
                    type="range"
                    min={140}
                    max={175}
                    value={thresholds.standingKneeMinDeg}
                    onChange={(e) =>
                      handleSliderChange("standingKneeMinDeg", Number(e.target.value))
                    }
                    className="w-full accent-[#0F766E]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Privacy Guarantee Footer */}
        <div className="neutral-strip flex items-start gap-2.5 text-xs">
          <Lock className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
          <p>
            <strong>Local-only privacy:</strong> All live camera and sample-video pose inference runs locally inside your browser using bundled MediaPipe WASM and model files. KNEURA does not upload video frames, record raw video, or transmit pose landmarks to any external server.
          </p>
        </div>
      </section>

      {/* Session Summary Card (rendered on stop or sample video completion) */}
      {summary && (
        <SessionSummaryCard
          summary={summary}
          canLogToRecovery={canLogRealSession}
          loggedToRecovery={loggedToRecovery}
          onLogToRecovery={handleLogToRecovery}
          onDismissAndReset={handleReset}
        />
      )}
    </div>
  );
}
