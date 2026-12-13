"use client";

import React from "react";
import { CheckCircle2, Clock, Info, Layers, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useKneura } from "@/context/KneuraProvider";
import type { MovementSessionSummary, SitToStandState } from "@/lib/pose/types";

const STATE_LABELS: Record<SitToStandState, string> = {
  WAITING_FOR_SEATED: "Waiting for Seated",
  SEATED: "Seated",
  RISING: "Rising",
  STANDING: "Standing",
  LOWERING: "Lowering",
};

function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(1)}s`;
}

interface SessionSummaryCardProps {
  summary: MovementSessionSummary;
  canLogToRecovery: boolean;
  loggedToRecovery: boolean;
  onLogToRecovery: () => void;
  onDismissAndReset: () => void;
}

export function SessionSummaryCard({
  summary,
  canLogToRecovery,
  loggedToRecovery,
  onLogToRecovery,
  onDismissAndReset,
}: SessionSummaryCardProps) {
  const { locale } = useKneura();
  const statesOrder: SitToStandState[] = [
    "WAITING_FOR_SEATED",
    "SEATED",
    "RISING",
    "STANDING",
    "LOWERING",
  ];

  return (
    <section
      className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm"
      aria-label="Movement session summary"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Session Summary
            </span>
            {summary.mode === "sample-video" && (
              <span className="font-mono text-[11px] font-semibold text-slate-600">
                SAMPLE VIDEO DEMO
              </span>
            )}
            {summary.delegateUsed && (
              <span className="font-mono text-[11px] text-slate-500">
                MediaPipe {summary.delegateUsed}
              </span>
            )}
          </div>
          <h3 className="section-heading">
            Sit-to-Stand Session Overview
          </h3>
        </div>
        <button
          type="button"
          onClick={onDismissAndReset}
          className="secondary-button text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Session
        </button>
      </div>

      {/* Primary non-scored metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4">
          <p className="text-xs font-medium text-slate-500">Total Repetitions</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.totalRepetitions}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4">
          <p className="text-xs font-medium text-slate-500">Session Duration</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {formatDuration(summary.durationMs)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4">
          <p className="text-xs font-medium text-slate-500">Avg. Detected Knee Angle</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.averageKneeAngle !== null ? `${summary.averageKneeAngle}°` : "—"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {summary.averageKneeAngle !== null
              ? `${summary.reliableFrames} reliable frames`
              : "Insufficient reliable frames"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4">
          <p className="text-xs font-medium text-slate-500">Low-Confidence Frames</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.lowConfidenceFrames}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Excluded from counting
          </p>
        </div>
      </div>

      {/* Time in each detected movement state */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-500" />
          <span>Time Spent in Detected Movement States</span>
        </div>
        {summary.hasReliableStateDurations ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {statesOrder.map((st) => (
              <div
                key={st}
                className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2.5"
              >
                <p className="text-[11px] font-medium text-slate-500 truncate">
                  {STATE_LABELS[st]}
                </p>
                <p className="font-mono tabular-nums text-sm font-bold text-slate-900">
                  {formatSeconds(summary.stateDurationsMs[st])}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            Not enough reliable pose frames were detected to summarize time per movement state.
          </p>
        )}
      </div>

      {/* Observable movement cues triggered */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Layers className="h-3.5 w-3.5 text-slate-500" />
          <span>Observable Movement Cues Triggered</span>
        </div>
        {summary.triggeredCues.length > 0 ? (
          <ul className="space-y-1.5">
            {summary.triggeredCues.map((cue) => (
              <li
                key={cue.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-sky-200/70 bg-sky-50/70 px-4 py-2.5 text-xs text-slate-800"
              >
                <span>{cue.message}</span>
                <span className="shrink-0 font-mono tabular-nums text-[11px] font-bold text-slate-800">
                  {cue.count}x
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500">No observable cues were triggered during this session.</p>
        )}
      </div>

      {/* Optional Recovery log action for live camera sessions when Safety Gate is CONTINUE */}
      {(summary.mode === "sample-video" || canLogToRecovery) && (
        <div className="neutral-strip flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            {summary.mode === "sample-video"
              ? "Sample Video Demo session: saving adds this entry to your isolated Sample Recovery Data without affecting personal records."
              : "Your pre-session safety screening is active (CONTINUE). Save this completed session with its detected repetition count to your Recovery Log."}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="save-session-recovery-btn"
              disabled={loggedToRecovery}
              onClick={onLogToRecovery}
              className="primary-button text-xs disabled:opacity-60"
            >
              {loggedToRecovery
                ? locale.movement.savedToRecoveryButton
                : locale.movement.saveToRecoveryButton}
            </button>
            {loggedToRecovery && (
              <Link
                href="/recovery"
                className="secondary-button text-xs"
              >
                {locale.nav.recovery} →
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Mandatory non-clinical notice */}
      <div className="neutral-strip flex items-start gap-2.5 text-xs leading-relaxed">
        <Info className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
        <p>
          <strong>Not a clinical assessment:</strong> These figures reflect experimental, browser-based landmark observations only. They do not represent a medical score, measure tissue healing, or imply that higher values indicate better recovery. Share questions with your physiotherapist or treating clinician.
        </p>
      </div>
    </section>
  );
}
