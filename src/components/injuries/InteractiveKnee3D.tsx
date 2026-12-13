"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ArrowRight,
  Compass,
  Hand,
  Info,
  MapPin,
  RotateCcw,
} from "lucide-react";
import type { InjurySlug } from "@/data/injuries";
import {
  CAMERA_PRESETS,
  KNEE_STRUCTURES,
  PAIN_PINPOINT_DISCLAIMER,
  getKneeStructureById,
  getStructureForInjurySlug,
  type CameraAngles,
  type CameraPresetId,
  type KneeStructureId,
} from "@/data/knee-anatomy";
import {
  applyStructureVisualStates,
  buildKneeAssembly,
  type KneeAssemblyHandle,
} from "@/components/injuries/kneeSceneBuilder";

interface InteractiveKnee3DProps {
  /** Automatically pre-select the matching anatomical structure on /injuries/[slug] */
  initialInjurySlug?: InjurySlug;
  /** Show direct links to related Injury Guides when viewing from /injuries index */
  showGuideLinks?: boolean;
}

const PRESET_ORDER: readonly CameraPresetId[] = ["front", "side", "back", "reset"];

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  Bone: "border-slate-200 bg-slate-100 text-slate-700",
  Ligament: "border-teal-200 bg-teal-50 text-teal-800",
  Cartilage: "border-sky-200 bg-sky-50 text-sky-800",
  Tendon: "border-indigo-200 bg-indigo-50 text-indigo-800",
};

function shortestAngleDelta(current: number, target: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function InteractiveKnee3D({
  initialInjurySlug,
  showGuideLinks = false,
}: InteractiveKnee3DProps) {
  const initialStructureId = useMemo(
    () => getStructureForInjurySlug(initialInjurySlug),
    [initialInjurySlug]
  );

  const [selectedId, setSelectedId] = useState<KneeStructureId>(initialStructureId);
  const [hoveredId, setHoveredId] = useState<KneeStructureId | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId | null>(
    initialInjurySlug ? null : "front"
  );
  const [webglError, setWebglError] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const selectedStructure = useMemo(
    () => getKneeStructureById(selectedId),
    [selectedId]
  );
  const hoveredStructure = useMemo(
    () => (hoveredId ? getKneeStructureById(hoveredId) : null),
    [hoveredId]
  );

  // Refs shared with the animation loop to avoid re-initializing WebGL on selection changes
  const selectedIdRef = useRef<KneeStructureId>(selectedId);
  const hoveredIdRef = useRef<KneeStructureId | null>(hoveredId);
  selectedIdRef.current = selectedId;
  hoveredIdRef.current = hoveredId;

  const initialCamera = useMemo<CameraAngles>(() => {
    if (initialInjurySlug) {
      return getKneeStructureById(getStructureForInjurySlug(initialInjurySlug))
        .focusView;
    }
    return CAMERA_PRESETS.front.angles;
  }, [initialInjurySlug]);

  const currentCamRef = useRef<CameraAngles>({ ...initialCamera });
  const targetCamRef = useRef<CameraAngles>({ ...initialCamera });
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const assemblyRef = useRef<KneeAssemblyHandle | null>(null);

  // Sync pre-selected structure if route slug changes
  useEffect(() => {
    const nextId = getStructureForInjurySlug(initialInjurySlug);
    setSelectedId(nextId);
    const nextView = initialInjurySlug
      ? getKneeStructureById(nextId).focusView
      : CAMERA_PRESETS.front.angles;
    targetCamRef.current = { ...nextView };
    setActivePreset(initialInjurySlug ? null : "front");
  }, [initialInjurySlug]);

  const selectStructure = useCallback(
    (id: KneeStructureId, moveCamera = true) => {
      setSelectedId(id);
      if (moveCamera) {
        const info = getKneeStructureById(id);
        targetCamRef.current = { ...info.focusView };
        setActivePreset(null);
      }
    },
    []
  );

  const handlePresetClick = useCallback((preset: CameraPresetId) => {
    const presetConfig = CAMERA_PRESETS[preset];
    targetCamRef.current = { ...presetConfig.angles };
    setActivePreset(preset);
  }, []);

  // Initialize Three.js WebGL scene once on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    cameraRef.current = camera;
    renderer.setSize(width, height, false);

    // Clinical 3-point lighting setup
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(4.5, 6.0, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.8);
    rimLight.position.set(-4.5, 2.8, -5.2);
    scene.add(rimLight);

    const anteriorFill = new THREE.PointLight(0xfef3c7, 0.5, 18);
    anteriorFill.position.set(0.2, 0.6, 4.6);
    scene.add(anteriorFill);

    const assembly = buildKneeAssembly();
    assemblyRef.current = assembly;
    scene.add(assembly.root);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 240);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderLoop = (now: number) => {
      rafId = window.requestAnimationFrame(renderLoop);

      const cur = currentCamRef.current;
      const tgt = targetCamRef.current;

      const damping = prefersReducedMotion ? 0.35 : 0.12;
      cur.theta += shortestAngleDelta(cur.theta, tgt.theta) * damping;
      cur.phi += (tgt.phi - cur.phi) * damping;
      cur.radius += (tgt.radius - cur.radius) * damping;

      const sinPhi = Math.sin(cur.phi);
      camera.position.set(
        cur.radius * sinPhi * Math.sin(cur.theta),
        cur.radius * Math.cos(cur.phi) + 0.08,
        cur.radius * sinPhi * Math.cos(cur.theta)
      );
      camera.lookAt(0, 0.06, 0);

      const elapsed = (now - startTime) * 0.001;
      const pulse = prefersReducedMotion
        ? 0.55
        : 0.5 + 0.5 * Math.sin(elapsed * 3.2);

      const currentSelection = getKneeStructureById(selectedIdRef.current);
      applyStructureVisualStates(
        assembly.structures,
        selectedIdRef.current,
        hoveredIdRef.current,
        pulse,
        Boolean(currentSelection.isInternal)
      );

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      assembly.dispose();
      renderer.dispose();
      assemblyRef.current = null;
      cameraRef.current = null;
    };
  }, []);

  // Pointer drag rotation + click/tap raycasting state
  const pointerStateRef = useRef<{
    activePointerId: number | null;
    lastX: number;
    lastY: number;
    totalDrag: number;
  }>({
    activePointerId: null,
    lastX: 0,
    lastY: 0,
    totalDrag: 0,
  });

  const raycastAtClientPoint = useCallback(
    (clientX: number, clientY: number): KneeStructureId | null => {
      const canvas = canvasRef.current;
      const camera = cameraRef.current;
      const assembly = assemblyRef.current;
      if (!canvas || !camera || !assembly) return null;

      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;

      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
      const hits = raycaster.intersectObjects(assembly.pickableMeshes, false);

      if (hits.length === 0) return null;

      // If anterior tissues are dimmed while inspecting an internal structure,
      // prefer an internal hit along the ray if the user clicked straight through them.
      const selectedIsInternal = Boolean(
        getKneeStructureById(selectedIdRef.current).isInternal
      );
      if (selectedIsInternal) {
        const internalHit = hits.find((hit) => {
          const hitId = hit.object.userData.structureId as
            | KneeStructureId
            | undefined;
          return hitId === "acl" || hitId === "pcl" || hitId === "meniscus";
        });
        if (internalHit) {
          return (internalHit.object.userData.structureId as KneeStructureId) ?? null;
        }
      }

      const firstId = hits[0].object.userData.structureId as
        | KneeStructureId
        | undefined;
      return firstId ?? null;
    },
    []
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStateRef.current = {
      activePointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
      totalDrag: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pState = pointerStateRef.current;
    if (pState.activePointerId === e.pointerId) {
      const dx = e.clientX - pState.lastX;
      const dy = e.clientY - pState.lastY;
      pState.lastX = e.clientX;
      pState.lastY = e.clientY;
      pState.totalDrag += Math.hypot(dx, dy);

      targetCamRef.current.theta -= dx * 0.011;
      targetCamRef.current.phi = THREE.MathUtils.clamp(
        targetCamRef.current.phi - dy * 0.009,
        0.34,
        Math.PI - 0.34
      );
      if (pState.totalDrag > 6) {
        setActivePreset(null);
      }
      return;
    }

    if (e.pointerType === "mouse") {
      const hitId = raycastAtClientPoint(e.clientX, e.clientY);
      if (hitId !== hoveredIdRef.current) {
        setHoveredId(hitId);
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pState = pointerStateRef.current;
    if (pState.activePointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasTap = pState.totalDrag < 7;
    pState.activePointerId = null;

    if (wasTap) {
      const hitId = raycastAtClientPoint(e.clientX, e.clientY);
      if (hitId) {
        // Keep the user's current camera orbit angle when tapping directly on the 3D mesh
        selectStructure(hitId, false);
      }
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointerStateRef.current.activePointerId === e.pointerId) {
      pointerStateRef.current.activePointerId = null;
    }
  };

  const handlePointerLeave = () => {
    if (hoveredIdRef.current !== null) {
      setHoveredId(null);
    }
  };

  const showRelatedGuideLink =
    showGuideLinks &&
    Boolean(selectedStructure.relatedInjurySlug) &&
    selectedStructure.relatedInjurySlug !== initialInjurySlug;

  return (
    <section
      aria-label="Interactive 3D Knee Joint and Pain-Pinpointing Explorer"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm"
    >
      {/* Top Clinical Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-6">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E]">
              <Compass className="h-4 w-4" />
            </span>
            <h2 className="font-heading text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
              Interactive 3D Knee Joint &amp; Pain-Pinpointing Explorer
            </h2>
          </div>
          <p className="text-xs leading-5 text-slate-500 sm:text-sm">
            Drag to rotate 360° and tap any bone, ligament, tendon, or meniscus pad to inspect typical pain patterns.
          </p>
        </div>

        {/* Camera Preset Controls */}
        <div
          role="group"
          aria-label="3D knee camera view presets"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-slate-200/80 p-1"
        >
          {PRESET_ORDER.map((preset) => {
            const isActive = activePreset === preset;
            const isReset = preset === "reset";
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#0F766E] text-white shadow-sm"
                    : "text-slate-700 hover:bg-white/80 hover:text-slate-900"
                }`}
              >
                {isReset && <RotateCcw className="h-3 w-3" />}
                <span>{CAMERA_PRESETS[preset].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace: 3D Viewport + Pain Pinpoint Card */}
      <div className="grid lg:grid-cols-12">
        {/* Left Column: 3D Clinical Slate Viewport + Quick-Select Structure Pills */}
        <div className="flex flex-col border-b border-slate-200/80 lg:col-span-7 lg:border-r lg:border-b-0">
          <div
            ref={containerRef}
            className="relative h-[360px] w-full select-none overflow-hidden bg-[#0F172A] sm:h-[420px]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.16) 0%, rgba(15, 23, 42, 0.96) 68%), linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 28px 28px, 28px 28px",
            }}
          >
            {webglError ? (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-300">
                <p className="text-sm font-medium text-white">
                  3D WebGL preview is unavailable on this browser.
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-5 text-slate-400">
                  You can still select any knee structure using the quick-select pills below to read its pain-localization guide.
                </p>
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Interactive 3D knee joint model. Currently highlighted: ${selectedStructure.name}.`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onPointerLeave={handlePointerLeave}
                className={`block h-full w-full touch-none ${
                  hoveredId ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"
                }`}
              />
            )}

            {/* Top-left Active Structure HUD Badge */}
            <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-slate-900/80 px-3 py-1 text-xs font-medium text-amber-200 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B]" />
                <span>{selectedStructure.name}</span>
              </div>
              {selectedStructure.isInternal && (
                <span className="rounded-full border border-sky-400/30 bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-md">
                  Deep view · front tissues softened
                </span>
              )}
            </div>

            {/* Bottom HUD Bar: Hover label + Drag/Tap Hint */}
            <div className="pointer-events-none absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/75 px-3 py-1 text-[11px] text-slate-300 backdrop-blur-md">
                <Hand className="h-3.5 w-3.5 text-sky-300" />
                <span>Drag to rotate · Tap structure to pinpoint</span>
              </div>
              {hoveredStructure && hoveredStructure.id !== selectedId && (
                <div className="hidden rounded-full border border-sky-300/40 bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-md sm:inline-flex">
                  Click to inspect: {hoveredStructure.shortLabel}
                </div>
              )}
            </div>
          </div>

          {/* Quick-Select Anatomical Structure Pills */}
          <div className="space-y-2.5 bg-white px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Quick-Select Anatomical Structures
              </span>
              <span className="text-[11px] text-slate-400">
                Right knee · 9 interactive parts
              </span>
            </div>
            <div
              role="radiogroup"
              aria-label="Select a knee joint structure to inspect"
              className="flex flex-wrap gap-1.5"
            >
              {KNEE_STRUCTURES.map((structure) => {
                const isSelected = structure.id === selectedId;
                return (
                  <button
                    key={structure.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => selectStructure(structure.id, true)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? "border-amber-500 bg-amber-500 text-white shadow-sm"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-white" : "bg-slate-400"
                      }`}
                    />
                    <span>{structure.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Pain Pinpoint Inspector Card */}
        <div className="flex flex-col justify-between gap-5 bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-4">
            {/* Structure Title & Category */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  <MapPin className="h-3 w-3 text-amber-600" />
                  <span>Pain Pinpoint Inspector</span>
                </span>
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    CATEGORY_BADGE_STYLES[selectedStructure.category] ??
                    CATEGORY_BADGE_STYLES.Bone
                  }`}
                >
                  {selectedStructure.category}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-lg font-semibold tracking-tight text-slate-900">
                  {selectedStructure.name}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {selectedStructure.anatomicalSubtitle}
                </p>
              </div>
            </div>

            {/* Plain-Language Role */}
            <div className="space-y-1.5 border-t border-slate-100 pt-3.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Plain-Language Role
              </h4>
              <p className="text-sm leading-6 text-slate-700">
                {selectedStructure.role}
              </p>
            </div>

            {/* Where & How Pain Typically Feels */}
            <div className="space-y-2.5 rounded-xl border border-amber-200/90 bg-amber-50/70 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                Where &amp; How Pain Typically Feels
              </h4>
              <p className="text-sm leading-6 text-slate-800">
                {selectedStructure.typicalPainFeel}
              </p>
              <ul className="space-y-1.5 pt-1 text-xs leading-5 text-slate-700">
                {selectedStructure.symptomCues.map((cue) => (
                  <li key={cue} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{cue}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contextual Link to Detailed Injury Guide */}
            {showRelatedGuideLink && selectedStructure.relatedInjurySlug && (
              <Link
                href={`/injuries/${selectedStructure.relatedInjurySlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] underline-offset-4 hover:text-[#115E59] hover:underline"
              >
                <span>Open related injury guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* Mandatory Educational Non-Diagnostic Disclaimer */}
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            <p>{PAIN_PINPOINT_DISCLAIMER}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
