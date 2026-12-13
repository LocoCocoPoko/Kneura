"use client";

import React from "react";
import type { ExerciseSessionRecord, PainLogEntry } from "@/lib/storage/types";
import { useKneura } from "@/context/KneuraProvider";

interface RecoveryChartsProps {
  sessions: ExerciseSessionRecord[];
  painLogs: PainLogEntry[];
  isSample: boolean;
}

function formatShortDate(iso: string, localeCode: string): string {
  try {
    return new Date(iso).toLocaleDateString(localeCode, {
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
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Chart 1: Sessions Over Time (Duration & Completion Status) */}
        <article className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="section-heading">{ui.chartSessionsTitle}</h3>
            {isSample && (
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#6B7280]">
                {ui.sampleBadge}
              </span>
            )}
          </div>

          {recentSessions.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#6B7280]">{ui.emptySessions}</p>
          ) : (
            <svg
              viewBox="0 0 420 175"
              className="h-auto w-full"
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
                      stroke="#E5E7EB"
                      strokeDasharray={ratio === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={32}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#6B7280] text-[10px] font-mono"
                    >
                      {val}{ui.minuteUnitShort}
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
                const fill = session.completed ? "#4B5563" : "#D1D5DB";

                return (
                  <g key={session.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx={3}
                      fill={fill}
                      stroke={session.completed ? "#374151" : "#6B7280"}
                      strokeWidth={session.completed ? 0.5 : 1.25}
                      strokeDasharray={session.completed ? undefined : "3 2"}
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 5}
                      textAnchor="middle"
                      className="fill-[#374151] text-[10px] font-mono font-semibold"
                    >
                      {session.repetitions !== undefined
                        ? `${session.repetitions}${ui.repetitionUnitShort}`
                        : `${session.durationMinutes}${ui.minuteUnitShort}`}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={152}
                      textAnchor="middle"
                      className="fill-[#6B7280] text-[10px]"
                    >
                      {formatShortDate(session.completedAt, locale.code)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#4B5563]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[2px] border border-[#374151] bg-[#4B5563]" aria-hidden="true" />
              {ui.completedOption}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[2px] border border-dashed border-[#6B7280] bg-[#D1D5DB]" aria-hidden="true" />
              {ui.notCompletedOption}
            </span>
          </div>
        </article>

        {/* Chart 2: Self-Reported Pain Over Time (0-10) */}
        <article className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="section-heading">{ui.chartPainTitle}</h3>
            {isSample && (
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#6B7280]">
                {ui.sampleBadge}
              </span>
            )}
          </div>

          {recentPain.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#6B7280]">{ui.emptyPain}</p>
          ) : (
            <svg
              viewBox="0 0 420 175"
              className="h-auto w-full"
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
                      stroke="#E5E7EB"
                      strokeDasharray={val === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={30}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#6B7280] text-[10px] font-mono"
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
                  stroke="#6B7280"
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
                      stroke="#4B5563"
                      strokeWidth={2.5}
                    />
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      className="fill-[#374151] text-[10px] font-mono font-bold"
                    >
                      {entry.score}/10
                    </text>
                    <text
                      x={x}
                      y={152}
                      textAnchor="middle"
                      className="fill-[#6B7280] text-[10px]"
                    >
                      {formatShortDate(entry.recordedAt, locale.code)}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
          <p className="text-[11px] leading-relaxed text-[#6B7280]">{ui.painDisclaimer}</p>
        </article>
      </div>

      {/* Mandatory non-clinical chart disclaimer */}
      <p className="border-t border-[#E5E7EB] pt-4 text-xs leading-relaxed text-[#6B7280]">{ui.noMedicalScoreNotice}</p>
    </div>
  );
}
