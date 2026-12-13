"use client";

import React from "react";
import { CheckCircle2, Clock, Info, Layers, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useKneura } from "@/context/KneuraProvider";
import type { MovementSessionSummary, SitToStandState } from "@/lib/pose/types";

function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatSeconds(ms: number, secondsAbbreviation: string): string {
  return `${(ms / 1000).toFixed(1)} ${secondsAbbreviation}`;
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
      className="surface-section space-y-5"
      aria-label={locale.movement.summaryAriaLabel}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {locale.movement.summaryTitle}
            </span>
            {summary.mode === "sample-video" && (
              <span className="font-mono text-[11px] font-semibold text-slate-600">
                {locale.movement.sampleVideoDemoBadge}
              </span>
            )}
            {summary.delegateUsed && (
              <span className="font-mono text-[11px] text-slate-500">
                MediaPipe {summary.delegateUsed}
              </span>
            )}
          </div>
          <h3 className="section-heading">{locale.movement.sessionOverviewHeading}</h3>
        </div>
        <button
          type="button"
          onClick={onDismissAndReset}
          className="secondary-button text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {locale.movement.newSessionButton}
        </button>
      </div>

      {/* Primary non-scored metrics */}
      <div className="metric-grid grid-cols-2 sm:grid-cols-4">
        <div className="metric-cell p-3.5">
          <p className="text-xs font-medium text-slate-500">{locale.movement.repetitionsLabel}</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.totalRepetitions}
          </p>
        </div>

        <div className="metric-cell p-3.5">
          <p className="text-xs font-medium text-slate-500">{locale.movement.durationLabel}</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {formatDuration(summary.durationMs)}
          </p>
        </div>

        <div className="metric-cell p-3.5">
          <p className="text-xs font-medium text-slate-500">{locale.movement.averageKneeAngleLabel}</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.averageKneeAngle !== null ? `${summary.averageKneeAngle}°` : "—"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {summary.averageKneeAngle !== null
              ? `${summary.reliableFrames} ${locale.movement.reliableFramesLabel}`
              : locale.movement.insufficientReliableFrames}
          </p>
        </div>

        <div className="metric-cell p-3.5">
          <p className="text-xs font-medium text-slate-500">{locale.movement.lowConfidenceFramesLabel}</p>
          <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
            {summary.lowConfidenceFrames}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {locale.movement.excludedFromCounting}
          </p>
        </div>
      </div>

      {/* Time in each detected movement state */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-500" />
          <span>{locale.movement.timeInMovementStatesHeading}</span>
        </div>
        {summary.hasReliableStateDurations ? (
          <div className="metric-grid grid-cols-2 sm:grid-cols-5">
            {statesOrder.map((st) => (
              <div
                key={st}
                className="metric-cell px-3 py-2"
              >
                <p className="text-[11px] font-medium text-slate-500 truncate">
                  {locale.movement.states[st]}
                </p>
                <p className="font-mono tabular-nums text-sm font-bold text-slate-900">
                  {formatSeconds(summary.stateDurationsMs[st], locale.movement.secondsAbbreviation)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            {locale.movement.insufficientStateFrames}
          </p>
        )}
      </div>

      {/* Observable movement cues triggered */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Layers className="h-3.5 w-3.5 text-slate-500" />
          <span>{locale.movement.movementCuesHeading}</span>
        </div>
        {summary.triggeredCues.length > 0 ? (
          <ul className="space-y-1.5">
            {summary.triggeredCues.map((cue) => (
              <li
                key={cue.id}
                className="flex items-center justify-between gap-3 border-b border-slate-200 px-1 py-2 text-xs text-slate-700"
              >
                <span>{locale.movement.cues[cue.id] ?? cue.message}</span>
                <span className="shrink-0 font-mono tabular-nums text-[11px] font-semibold text-slate-600">
                  {cue.count}×
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500">{locale.movement.noCuesTriggered}</p>
        )}
      </div>

      {/* Optional Recovery log action for live camera sessions when Safety Gate is CONTINUE */}
      {(summary.mode === "sample-video" || canLogToRecovery) && (
        <div className="neutral-strip flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            {summary.mode === "sample-video"
              ? locale.movement.sampleVideoRecoveryNotice
              : locale.movement.safetyGateRecoveryNotice}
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
          <strong>{locale.movement.nonClinicalAssessmentTitle}</strong> {locale.movement.nonClinicalAssessmentBody}
        </p>
      </div>
    </section>
  );
}
