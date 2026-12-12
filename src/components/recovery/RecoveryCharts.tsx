"use client";

import React from "react";
import type { ExerciseSessionRecord, PainLogEntry } from "@/lib/storage/types";
import { useKneura } from "@/context/KneuraProvider";

interface RecoveryChartsProps {
  sessions: ExerciseSessionRecord[];
  painLogs: PainLogEntry[];
  isSample: boolean;
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "";
  }
}

export function RecoveryCharts({
  sessions,
  painLogs,
  isSample,
}: RecoveryChartsProps) {
  const { locale } = useKneura();
  const ui = locale.recovery;

  const recentSessions = [...sessions].slice(0, 7).reverse();
  const maxDuration = Math.max(
    ...recentSessions.map((s) => s.durationMinutes),
    15
  );

  const recentPain = [...painLogs].slice(0, 7).reverse();

  return (
    <div className="space-y-4">
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Chart 1: Sessions Over Time (Duration & Completion Status) */}
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold text-slate-900">
              {ui.chartSessionsTitle}
            </h3>
            {isSample && (
              <span className="rounded bg-amber-100 border border-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                SAMPLE
              </span>
            )}
          </div>

          {recentSessions.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              {ui.emptySessions}
            </p>
          ) : (
            <svg
              viewBox="0 0 420 175"
              className="w-full h-auto"
              role="img"
              aria-label={ui.chartSessionsTitle}
            >
              {[0, 0.5, 1].map((ratio) => {
                const y = 135 - ratio * 105;
                const val = Math.round(ratio * maxDuration);
                return (
                  <g key={ratio}>
                    <line
                      x1={38}
                      y1={y}
                      x2={406}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeDasharray={ratio === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={32}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {val}m
                    </text>
                  </g>
                );
              })}

              {recentSessions.map((session, idx) => {
                const slotWidth = 356 / recentSessions.length;
                const barWidth = Math.min(34, slotWidth * 0.56);
                const x = 44 + idx * slotWidth + (slotWidth - barWidth) / 2;
                const barHeight = Math.max(
                  8,
                  (session.durationMinutes / maxDuration) * 105
                );
                const y = 135 - barHeight;
                const fill = session.completed ? "#0F5C63" : "#D97706";

                return (
                  <g key={session.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx={5}
                      fill={fill}
                      opacity={0.9}
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      className="fill-slate-800 text-[10px] font-mono font-semibold"
                    >
                      {session.repetitions !== undefined
                        ? `${session.repetitions}r`
                        : `${session.durationMinutes}m`}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={152}
                      textAnchor="middle"
                      className="fill-slate-600 text-[10px]"
                    >
                      {formatShortDate(session.completedAt)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#0F5C63]" />
              {ui.completedOption}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-600" />
              {ui.notCompletedOption}
            </span>
          </div>
        </div>

        {/* Chart 2: Self-Reported Pain Over Time (0-10) */}
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold text-slate-900">
              {ui.chartPainTitle}
            </h3>
            {isSample && (
              <span className="rounded bg-amber-100 border border-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                SAMPLE
              </span>
            )}
          </div>

          {recentPain.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-500">
              {ui.emptyPain}
            </p>
          ) : (
            <svg
              viewBox="0 0 420 175"
              className="w-full h-auto"
              role="img"
              aria-label={ui.chartPainTitle}
            >
              {[0, 5, 10].map((val) => {
                const y = 135 - (val / 10) * 105;
                return (
                  <g key={val}>
                    <line
                      x1={38}
                      y1={y}
                      x2={406}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeDasharray={val === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={30}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Polyline */}
              {recentPain.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#26537C"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={recentPain
                    .map((entry, idx) => {
                      const x =
                        recentPain.length === 1
                          ? 220
                          : 56 + (idx * 332) / (recentPain.length - 1);
                      const y = 135 - (entry.score / 10) * 105;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                />
              )}

              {/* Data points */}
              {recentPain.map((entry, idx) => {
                const x =
                  recentPain.length === 1
                    ? 220
                    : 56 + (idx * 332) / (recentPain.length - 1);
                const y = 135 - (entry.score / 10) * 105;
                return (
                  <g key={entry.id}>
                    <circle
                      cx={x}
                      cy={y}
                      r={5}
                      fill="#FFFFFF"
                      stroke="#26537C"
                      strokeWidth={2.5}
                    />
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      className="fill-slate-800 text-[10px] font-mono font-bold"
                    >
                      {entry.score}/10
                    </text>
                    <text
                      x={x}
                      y={152}
                      textAnchor="middle"
                      className="fill-slate-600 text-[10px]"
                    >
                      {formatShortDate(entry.recordedAt)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
          <p className="text-[11px] text-slate-500">{ui.painDisclaimer}</p>
        </div>
      </div>

      {/* Mandatory non-clinical chart disclaimer */}
      <p className="text-xs text-slate-500">{ui.noMedicalScoreNotice}</p>
    </div>
  );
}
