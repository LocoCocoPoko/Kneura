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
      className="rounded-2xl border border-[#BDDDE0] bg-white p-6 space-y-5 shadow-xs"
      aria-label="Movement session summary"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4F5] px-2.5 py-0.5 text-xs font-semibold text-[#0F5C63]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Session Summary
            </span>
            {summary.mode === "sample-video" && (
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-800">
                SAMPLE VIDEO DEMO
              </span>
            )}
            {summary.delegateUsed && (
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                MediaPipe {summary.delegateUsed}
              </span>
            )}
          </div>
          <h3 className="font-heading text-xl font-bold text-slate-900">
            Sit-to-Stand Session Overview
          </h3>
        </div>
        <button
          type="button"
          onClick={onDismissAndReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Session
        </button>
      </div>

      {/* Primary non-scored metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3.5">
          <p className="text-xs font-medium text-slate-500">Total Repetitions</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
            {summary.totalRepetitions}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3.5">
          <p className="text-xs font-medium text-slate-500">Session Duration</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
            {formatDuration(summary.durationMs)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3.5">
          <p className="text-xs font-medium text-slate-500">Avg. Detected Knee Angle</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
            {summary.averageKneeAngle !== null ? `${summary.averageKneeAngle}°` : "—"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {summary.averageKneeAngle !== null
              ? `${summary.reliableFrames} reliable frames`
              : "Insufficient reliable frames"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3.5">
          <p className="text-xs font-medium text-slate-500">Low-Confidence Frames</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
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
          <Clock className="h-3.5 w-3.5 text-[#0F5C63]" />
          <span>Time Spent in Detected Movement States</span>
        </div>
        {summary.hasReliableStateDurations ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {statesOrder.map((st) => (
              <div
                key={st}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
              >
                <p className="text-[11px] font-medium text-slate-500 truncate">
                  {STATE_LABELS[st]}
                </p>
                <p className="font-mono text-sm font-bold text-slate-900">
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
          <Layers className="h-3.5 w-3.5 text-[#0F5C63]" />
          <span>Observable Movement Cues Triggered</span>
        </div>
        {summary.triggeredCues.length > 0 ? (
          <ul className="space-y-1.5">
            {summary.triggeredCues.map((cue) => (
              <li
                key={cue.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#F7F9FA] px-3 py-2 text-xs text-slate-700"
              >
                <span>{cue.message}</span>
                <span className="shrink-0 rounded-md bg-white border border-slate-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
          <p className="text-xs text-emerald-900">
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
              className="rounded-lg bg-[#0F5C63] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B474D] disabled:opacity-60 cursor-pointer"
            >
              {loggedToRecovery
                ? locale.movement.savedToRecoveryButton
                : locale.movement.saveToRecoveryButton}
            </button>
            {loggedToRecovery && (
              <Link
                href="/recovery"
                className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
              >
                {locale.nav.recovery} →
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Mandatory non-clinical notice */}
      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 leading-relaxed">
        <Info className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" />
        <p>
          <strong>Not a clinical assessment:</strong> These figures reflect experimental, browser-based landmark observations only. They do not represent a medical score, measure tissue healing, or imply that higher values indicate better recovery. Share questions with your physiotherapist or treating clinician.
        </p>
      </div>
    </section>
  );
}
