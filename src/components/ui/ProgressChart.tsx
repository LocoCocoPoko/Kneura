import React from "react";
import type { ExerciseSessionRecord } from "@/lib/storage/types";

export function ProgressChart({
  sessions,
  isSampleData,
}: {
  sessions: readonly ExerciseSessionRecord[];
  isSampleData: boolean;
}) {
  const recent = [...sessions].slice(0, 7).reverse();

  if (recent.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-6 text-center text-sm text-slate-600">
        No real sessions logged yet. Complete the Safety Screening Gate before an exercise session to begin building your personal history.
      </div>
    );
  }

  const maxMinutes = Math.max(15, ...recent.map((s) => s.durationMinutes));
  const chartHeight = 140;
  const barWidth = 38;
  const gap = 22;
  const paddingX = 28;
  const width = Math.max(340, paddingX * 2 + recent.length * barWidth + (recent.length - 1) * gap);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} 195`}
        className="w-full max-w-xl h-auto"
        role="img"
        aria-label={
          isSampleData
            ? "Sample demonstration chart showing session durations in minutes"
            : "Chart showing recent logged exercise session durations in minutes"
        }
      >
        {/* Baseline */}
        <line
          x1="16"
          y1={chartHeight + 16}
          x2={width - 16}
          y2={chartHeight + 16}
          stroke="#CBD5E1"
          strokeWidth="1.25"
        />
        {recent.map((session, idx) => {
          const barHeight = Math.max(12, Math.round((session.durationMinutes / maxMinutes) * 110));
          const x = paddingX + idx * (barWidth + gap);
          const y = chartHeight + 16 - barHeight;
          const date = new Date(session.completedAt);
          const label = Number.isNaN(date.getTime())
            ? `S${idx + 1}`
            : date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
          const shortExercise =
            session.exerciseSlug === "sit-to-stand"
              ? "STS"
              : session.exerciseSlug === "heel-raises"
                ? "HR"
                : "MS";

          return (
            <g key={session.id}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="6"
                fill={isSampleData ? "#3B7A82" : "#0F5C63"}
                fillOpacity={isSampleData ? "0.78" : "0.92"}
              />
              <text
                x={x + barWidth / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#1E293B"
              >
                {session.durationMinutes}m
              </text>
              <text
                x={x + barWidth / 2}
                y={chartHeight + 33}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill="#0F5C63"
              >
                {shortExercise}
              </text>
              <text
                x={x + barWidth / 2}
                y={chartHeight + 47}
                textAnchor="middle"
                fontSize="9.5"
                fill="#64748B"
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
