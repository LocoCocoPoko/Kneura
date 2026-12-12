"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Presentation,
  ShieldCheck,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { EXERCISE_GUIDES, type ExerciseSlug } from "@/data/exercises";
import {
  CONTINUE_MESSAGE,
  EXERCISE_DISCLAIMER,
  PAUSE_MESSAGE,
  PAUSE_SYMPTOMS,
  PRECAUTIONARY_NOTICE,
  URGENT_MESSAGE,
  URGENT_WARNING_SIGNS,
  evaluateSafetyScreen,
  getPauseLabels,
  getUrgentLabels,
  type SafetyEvaluationResult,
} from "@/lib/safety";
import type { SessionComfortRating } from "@/lib/storage/types";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { SafetyStatusBadge } from "./SafetyStatusBadge";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

export function SafetyScreenFlow({
  initialExerciseSlug = "sit-to-stand",
}: {
  initialExerciseSlug?: ExerciseSlug;
}) {
  const {
    state,
    locale,
    hydrated,
    submitRealSafetyScreen,
    acknowledgeRealPause,
    confirmRealClinicianContact,
    logExerciseSession,
  } = useKneura();
  const s = locale.safety;
  const safetyVoiceItems = [
    s.pageSubtitle,
    s.urgentSectionSubtitle,
    s.pauseSectionSubtitle,
    s.precautionaryNotice,
  ];

  // Form selections for a real safety screen
  const [selectedUrgent, setSelectedUrgent] = useState<string[]>([]);
  const [selectedPause, setSelectedPause] = useState<string[]>([]);

  // Explicit checkboxes required for PAUSE two-step clearance
  const [ackChecked, setAckChecked] = useState(false);
  const [clinicianChecked, setClinicianChecked] = useState(false);

  // Clinician-approved session logging state (available ONLY when realSafety === CONTINUE)
  const [chosenExercise, setChosenExercise] = useState<ExerciseSlug>(initialExerciseSlug);
  const [durationMinutes, setDurationMinutes] = useState<number>(10);
  const [comfort, setComfort] = useState<SessionComfortRating>("comfortable");
  const [planNote, setPlanNote] = useState<string>("");
  const [loggedSuccess, setLoggedSuccess] = useState<string | null>(null);

  // Separate, clearly labelled Demo Safety Sandbox state (NEVER touches realSafety)
  const [demoResult, setDemoResult] = useState<SafetyEvaluationResult | null>(null);

  const safety = state.realSafety;

  const toggleSelection = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  };

  const handleEvaluateReal = (e: React.FormEvent) => {
    e.preventDefault();
    submitRealSafetyScreen(selectedUrgent, selectedPause);
    setAckChecked(false);
    setClinicianChecked(false);
  };

  const handleLogSession = (e: React.FormEvent) => {
    e.preventDefault();
    const exerciseObj =
      EXERCISE_GUIDES.find((ex) => ex.slug === chosenExercise) ?? EXERCISE_GUIDES[0];
    const res = logExerciseSession({
      exerciseSlug: exerciseObj.slug,
      exerciseName: exerciseObj.name,
      durationMinutes,
      comfort,
      clinicianPlanNote: planNote,
    });
    if (res.ok) {
      setLoggedSuccess(
        `Saved ${exerciseObj.name} (${durationMinutes} min) to your personal Recovery history.`
      );
      setPlanNote("");
    }
  };

  const runDemoScenario = (scenario: "CONTINUE" | "PAUSE" | "URGENT") => {
    if (scenario === "URGENT") {
      setDemoResult(
        evaluateSafetyScreen(
          ["locked-knee", "rapid-significant-swelling"],
          ["new-or-worsening-pain"]
        )
      );
    } else if (scenario === "PAUSE") {
      setDemoResult(evaluateSafetyScreen([], ["new-or-worsening-pain", "instability-giving-way"]));
    } else {
      setDemoResult(evaluateSafetyScreen([], []));
    }
  };

  if (!hydrated) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
        Loading safety screening state...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header status summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Real User Session Status
          </p>
          <div className="mt-1.5">
            <SafetyStatusBadge status={safety.status} />
          </div>
        </div>
        {safety.evaluatedAt && (
          <p className="font-mono text-xs text-slate-500">
            Last screened:{" "}
            {new Date(safety.evaluatedAt).toLocaleString("en-GB", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        )}
      </div>

      {/* Bilingual Voice & Read-Along Safety Instructions */}
      <VoiceGuidancePanel title={s.voiceTitle} items={safetyVoiceItems} compact />

      {/* OUTCOME 3: URGENT MEDICAL ASSESSMENT — Strict non-bypassable lock */}
      {safety.status === "URGENT_MEDICAL_ASSESSMENT" && (
        <section
          aria-live="assertive"
          className="rounded-2xl border-2 border-red-400 bg-red-50 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-red-700 p-2.5 text-white shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block rounded-md bg-red-100 border border-red-300 px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-red-900">
                {s.urgentHeading}
              </span>
              <h2 className="font-heading text-2xl font-bold text-red-950">
                {locale.code === "ml-IN" ? s.urgentMessage : URGENT_MESSAGE}
              </h2>
              <p className="text-sm text-red-900 leading-relaxed">
                Exercise sessions are immediately blocked for this user session. Because one or more urgent warning signs were reported, KNEURA does not provide an exercise override.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-red-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-800 mb-2">
              Selected Warning Signs
            </p>
            <ul className="space-y-1.5 text-sm text-slate-900">
              {getUrgentLabels(safety.selectedUrgentIds).map((label) => (
                <li key={label} className="flex items-center gap-2 font-medium">
                  <span className="h-2 w-2 rounded-full bg-red-700 shrink-0" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-100/70 px-4 py-3 text-sm text-red-950">
            <Lock className="h-4 w-4 text-red-800 shrink-0" />
            <span>
              Exercise access remains locked for this session. Contact an urgent medical service, emergency department, or orthopaedic clinician for prompt evaluation.
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/injuries"
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-100"
            >
              Read Educational Injury Guides
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Return to Dashboard
            </Link>
          </div>
        </section>
      )}

      {/* OUTCOME 2: PAUSE — Blocked until warning acknowledged AND clinician contact confirmed */}
      {safety.status === "PAUSE" && (
        <section
          aria-live="polite"
          className="rounded-2xl border-2 border-amber-300 bg-amber-50/90 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-amber-700 p-2.5 text-white shrink-0">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-900">
                {s.pauseHeading}
              </span>
              <h2 className="font-heading text-2xl font-bold text-amber-950">
                {locale.code === "ml-IN" ? s.pauseMessage : PAUSE_MESSAGE}
              </h2>
              <p className="text-sm text-amber-900 leading-relaxed">
                Exercise access is paused. Before starting your next session, acknowledge this warning and confirm that you have contacted your treating physiotherapist or clinician.
              </p>
            </div>
          </div>

          {safety.selectedPauseIds.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 mb-2">
                Reported Symptoms Triggering Pause
              </p>
              <ul className="space-y-1.5 text-sm text-slate-900">
                {getPauseLabels(safety.selectedPauseIds).map((label) => (
                  <li key={label} className="flex items-center gap-2 font-medium">
                    <span className="h-2 w-2 rounded-full bg-amber-600 shrink-0" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Step 1: Acknowledge warning */}
          <div className="rounded-xl border border-amber-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-base font-semibold text-slate-900">
                Step 1: Acknowledge Pause Warning
              </h3>
              {safety.pauseAcknowledged && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Acknowledged
                </span>
              )}
            </div>

            {!safety.pauseAcknowledged ? (
              <div className="space-y-3">
                <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ackChecked}
                    onChange={(e) => setAckChecked(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0F5C63]"
                  />
                  <span>
                    I acknowledge that I should stop exercising today because of the symptoms selected above.
                  </span>
                </label>
                <button
                  type="button"
                  disabled={!ackChecked}
                  onClick={acknowledgeRealPause}
                  className="rounded-lg bg-amber-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-amber-900 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  Acknowledge Warning
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-600">
                Warning acknowledged. Exercise remains blocked until you confirm clinician contact below.
              </p>
            )}
          </div>

          {/* Step 2: Confirm clinician contacted before next session */}
          <div
            className={`rounded-xl border p-5 space-y-4 ${
              safety.pauseAcknowledged
                ? "border-amber-200 bg-white"
                : "border-slate-200 bg-slate-50 opacity-70"
            }`}
          >
            <h3 className="font-heading text-base font-semibold text-slate-900">
              Step 2: Confirm Clinician Contact Before Your Next Session
            </h3>
            <p className="text-sm text-slate-600">
              Once you have spoken with your physiotherapist or healthcare professional and are ready for a fresh pre-session screen on another day, confirm below.
            </p>
            <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                disabled={!safety.pauseAcknowledged}
                checked={clinicianChecked}
                onChange={(e) => setClinicianChecked(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0F5C63]"
              />
              <span>
                I confirm that I have contacted my treating physiotherapist or healthcare professional regarding these symptoms before attempting my next session.
              </span>
            </label>
            <button
              type="button"
              disabled={!safety.pauseAcknowledged || !clinicianChecked}
              onClick={() => {
                confirmRealClinicianContact();
                setSelectedUrgent([]);
                setSelectedPause([]);
                setAckChecked(false);
                setClinicianChecked(false);
              }}
              className="rounded-lg bg-[#0F5C63] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B474D] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              Confirm Clinician Contact &amp; Unlock Fresh Screening
            </button>
          </div>
        </section>
      )}

      {/* OUTCOME 1: CONTINUE — Unlocks Clinician-Approved Exercise Session & Logging */}
      {safety.status === "CONTINUE" && (
        <section
          aria-live="polite"
          className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/70 p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-emerald-700 p-2.5 text-white shrink-0">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block rounded-md bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
                {s.continueHeading}
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-emerald-950">
                {locale.code === "ml-IN" ? s.continueMessage : CONTINUE_MESSAGE}
              </h2>
            </div>
          </div>

          <ClinicalCallout tone="neutral" title="Clinician-Approved Plan Only">
            {EXERCISE_DISCLAIMER}
          </ClinicalCallout>

          {/* Log a completed clinician-approved session */}
          <form
            onSubmit={handleLogSession}
            className="rounded-xl border border-emerald-200 bg-white p-5 space-y-4"
          >
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-[#0F5C63]" />
              <h3 className="font-heading text-base font-semibold text-slate-900">
                Record Your Clinician-Approved Exercise Session
              </h3>
            </div>
            <p className="text-sm text-slate-600">
              KNEURA does not prescribe sets or repetitions. Use the fields below to log completion of the routine approved by your physiotherapist.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="exercise-select"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  Exercise Practiced
                </label>
                <select
                  id="exercise-select"
                  value={chosenExercise}
                  onChange={(e) => setChosenExercise(e.target.value as ExerciseSlug)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5C63] focus:outline-none"
                >
                  {EXERCISE_GUIDES.map((ex) => (
                    <option key={ex.slug} value={ex.slug}>
                      {ex.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="duration-input"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  Duration (minutes)
                </label>
                <input
                  id="duration-input"
                  type="number"
                  min={1}
                  max={120}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 1)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5C63] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="comfort-select"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
                >
                  Session Comfort
                </label>
                <select
                  id="comfort-select"
                  value={comfort}
                  onChange={(e) => setComfort(e.target.value as SessionComfortRating)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5C63] focus:outline-none"
                >
                  <option value="comfortable">Comfortable &amp; controlled</option>
                  <option value="mild-effort">Mild muscular effort</option>
                  <option value="noticed-fatigue">Noticed fatigue — stopped as advised</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="clinician-note"
                className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5"
              >
                Optional Note for Your Next Physiotherapy Check-in (avoid sensitive medical IDs)
              </label>
              <input
                id="clinician-note"
                type="text"
                maxLength={240}
                placeholder="e.g., Used sturdy dining chair; slow controlled tempo."
                value={planNote}
                onChange={(e) => setPlanNote(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F5C63] focus:outline-none"
              />
            </div>

            {loggedSuccess && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900">
                {loggedSuccess}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B474D] cursor-pointer"
                >
                  Save Completed Session
                </button>
                <Link
                  href={`/exercises/${chosenExercise}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Review Exercise Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <Link
                href="/recovery"
                className="text-sm font-medium text-[#0F5C63] hover:underline"
              >
                View Progress History
              </Link>
            </div>
          </form>

          {/* Allow re-screening if new symptoms appear during the day */}
          <div className="border-t border-emerald-200 pt-4">
            <p className="text-xs text-slate-600 mb-2">
              Stopped or noticed a new symptom? Re-run the safety screen immediately below.
            </p>
          </div>
        </section>
      )}

      {/* Screening Form — Shown when UNSCREENED or when CONTINUE (to allow reporting new symptoms) */}
      {(safety.status === "UNSCREENED" || safety.status === "CONTINUE") && (
        <form
          onSubmit={handleEvaluateReal}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-7"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#0F5C63]">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {s.pageTitle}
              </span>
            </div>
            <h2 className="font-heading text-xl font-bold text-slate-900">
              {safety.status === "CONTINUE"
                ? "Report Any New Symptoms Before Continuing"
                : s.pageTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {s.pageSubtitle}
            </p>
          </div>

          {/* Section 1: Urgent Warning Signs */}
          <fieldset className="space-y-3">
            <legend className="flex items-center gap-2 text-sm font-bold text-red-900">
              <AlertTriangle className="h-4 w-4 text-red-700" />
              <span>{s.urgentSectionTitle}</span>
            </legend>
            <p className="text-xs text-slate-600">
              {s.urgentSectionSubtitle}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {URGENT_WARNING_SIGNS.map((sign) => {
                const checked = selectedUrgent.includes(sign.id);
                const localized = s.urgentItems[sign.id];
                return (
                  <label
                    key={sign.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      checked
                        ? "border-red-400 bg-red-50/90"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleSelection(sign.id, selectedUrgent, setSelectedUrgent)
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-red-700"
                    />
                    <span className="text-sm">
                      <span className="block font-semibold text-slate-900">
                        {localized?.label ?? sign.label}
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        {localized?.detail ?? sign.detail}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Section 2: Pause-Level Symptoms */}
          <fieldset className="space-y-3 pt-2 border-t border-slate-100">
            <legend className="flex items-center gap-2 text-sm font-bold text-amber-900">
              <AlertCircle className="h-4 w-4 text-amber-700" />
              <span>{s.pauseSectionTitle}</span>
            </legend>
            <p className="text-xs text-slate-600">
              {s.pauseSectionSubtitle}
            </p>
            <div className="space-y-2.5">
              {PAUSE_SYMPTOMS.map((symptom) => {
                const checked = selectedPause.includes(symptom.id);
                const localized = s.pauseItems[symptom.id];
                return (
                  <label
                    key={symptom.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      checked
                        ? "border-amber-400 bg-amber-50/80"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleSelection(symptom.id, selectedPause, setSelectedPause)
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-amber-700"
                    />
                    <span className="text-sm">
                      <span className="block font-semibold text-slate-900">
                        {localized?.label ?? symptom.label}
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        {localized?.detail ?? symptom.detail}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-600">
              Selected: <strong>{selectedUrgent.length}</strong> urgent sign(s),{" "}
              <strong>{selectedPause.length}</strong> pause-level symptom(s).
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B474D] cursor-pointer"
            >
              {s.evaluateButton}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}

      {/* Precautionary Interface Disclaimer */}
      <ClinicalCallout tone="neutral" title="Precautionary Interface — Not Medical Triage">
        {locale.code === "ml-IN" ? s.precautionaryNotice : PRECAUTIONARY_NOTICE}
      </ClinicalCallout>

      {/* Isolated Quick Demo Mode Safety Sandbox — Clearly Labelled, Never Overrides Real Session */}
      {state.demoMode && (
        <section className="rounded-2xl border border-[#BDDDE0] bg-[#F3F9FA] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Presentation className="h-4 w-4 text-[#0F5C63]" />
              <h3 className="font-heading text-base font-bold text-[#0F5C63]">
                Quick Demo Mode — Sample Safety Scenario Preview
              </h3>
            </div>
            <span className="rounded-md bg-white border border-[#BDDDE0] px-2 py-0.5 text-[11px] font-semibold text-[#0F5C63]">
              Sample Scenario Only
            </span>
          </div>
          <p className="text-sm text-slate-700">
            Preview all three screening outcomes during a pitch without altering, bypassing, or clearing the real user session safety status above.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => runDemoScenario("CONTINUE")}
              className="rounded-lg border border-emerald-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer"
            >
              Preview CONTINUE
            </button>
            <button
              type="button"
              onClick={() => runDemoScenario("PAUSE")}
              className="rounded-lg border border-amber-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer"
            >
              Preview PAUSE
            </button>
            <button
              type="button"
              onClick={() => runDemoScenario("URGENT")}
              className="rounded-lg border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-50 cursor-pointer"
            >
              Preview URGENT (Priority Override)
            </button>
          </div>
          {demoResult && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase text-slate-600">
                Sample Outcome: {demoResult.outcome}
              </p>
              <p className="font-semibold text-slate-900">{demoResult.message}</p>
              {demoResult.selectedUrgentIds.length > 0 && (
                <p className="text-xs text-red-800">
                  Sample urgent flags (overrode pause flags):{" "}
                  {getUrgentLabels(demoResult.selectedUrgentIds).join(", ")}
                </p>
              )}
              {demoResult.outcome === "PAUSE" && (
                <p className="text-xs text-amber-900">
                  Sample pause symptoms: {getPauseLabels(demoResult.selectedPauseIds).join(", ")}
                </p>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
