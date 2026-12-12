import type { ExerciseSessionRecord } from "@/lib/storage/types";

export function createDemoSeedSessions(): ExerciseSessionRecord[] {
  return [
    {
      id: "demo-session-1",
      exerciseSlug: "sit-to-stand",
      exerciseName: "Sit-to-Stand",
      completedAt: "2026-12-11T09:15:00.000Z",
      durationMinutes: 10,
      comfort: "comfortable",
      clinicianPlanNote: "Sample demo entry — followed physiotherapist-approved chair height and slow tempo.",
      isSample: true,
    },
    {
      id: "demo-session-2",
      exerciseSlug: "heel-raises",
      exerciseName: "Heel Raises",
      completedAt: "2026-12-09T17:40:00.000Z",
      durationMinutes: 8,
      comfort: "mild-effort",
      clinicianPlanNote: "Sample demo entry — used kitchen counter for light balance support.",
      isSample: true,
    },
    {
      id: "demo-session-3",
      exerciseSlug: "mini-squats",
      exerciseName: "Mini Squats",
      completedAt: "2026-12-07T08:30:00.000Z",
      durationMinutes: 12,
      comfort: "comfortable",
      clinicianPlanNote: "Sample demo entry — focused on steady knee tracking over mid-foot.",
      isSample: true,
    },
    {
      id: "demo-session-4",
      exerciseSlug: "sit-to-stand",
      exerciseName: "Sit-to-Stand",
      completedAt: "2026-12-05T10:00:00.000Z",
      durationMinutes: 9,
      comfort: "noticed-fatigue",
      clinicianPlanNote: "Sample demo entry — paused early when quadriceps felt tired, as advised by clinician.",
      isSample: true,
    },
  ];
}
