import type {
  ExerciseSessionRecord,
  MobilityLogEntry,
  PainLogEntry,
} from "@/lib/storage/types";

/**
 * Fictional, illustrative sample recovery scenario:
 * A recreational footballer logging everyday clinician-approved recovery habits
 * following a patellar dislocation. Strictly illustrative — not a real patient record
 * or recommended medical recovery timeline.
 */
export function createDemoSeedSessions(): ExerciseSessionRecord[] {
  return [
    {
      id: "demo-session-1",
      exerciseSlug: "sit-to-stand",
      exerciseName: "Sit-to-Stand",
      completedAt: "2026-12-11T09:15:00.000Z",
      completed: true,
      durationMinutes: 10,
      repetitions: 12,
      comfort: "comfortable",
      clinicianPlanNote:
        "Illustrative sample — followed physiotherapist-approved chair height and slow controlled tempo.",
      isSample: true,
    },
    {
      id: "demo-session-2",
      exerciseSlug: "heel-raises",
      exerciseName: "Heel Raises",
      completedAt: "2026-12-10T17:40:00.000Z",
      completed: true,
      durationMinutes: 8,
      comfort: "mild-effort",
      clinicianPlanNote:
        "Illustrative sample — light fingertip balance at kitchen counter.",
      isSample: true,
    },
    {
      id: "demo-session-3",
      exerciseSlug: "mini-squats",
      exerciseName: "Mini Squats",
      completedAt: "2026-12-08T08:30:00.000Z",
      completed: true,
      durationMinutes: 11,
      comfort: "comfortable",
      clinicianPlanNote:
        "Illustrative sample — shallow clinician-approved range, knees aligned over mid-foot.",
      isSample: true,
    },
    {
      id: "demo-session-4",
      exerciseSlug: "sit-to-stand",
      exerciseName: "Sit-to-Stand",
      completedAt: "2026-12-06T10:00:00.000Z",
      completed: false,
      durationMinutes: 4,
      repetitions: 5,
      comfort: "noticed-fatigue",
      clinicianPlanNote:
        "Illustrative sample — paused early due to thigh fatigue after a long workday.",
      isSample: true,
    },
    {
      id: "demo-session-5",
      exerciseSlug: "sit-to-stand",
      exerciseName: "Sit-to-Stand",
      completedAt: "2026-12-04T09:10:00.000Z",
      completed: true,
      durationMinutes: 9,
      repetitions: 10,
      comfort: "mild-effort",
      clinicianPlanNote:
        "Illustrative sample — steady chair transfers during early home routine.",
      isSample: true,
    },
  ];
}

export function createDemoSeedPainLogs(): PainLogEntry[] {
  return [
    {
      id: "demo-pain-1",
      recordedAt: "2026-12-11T19:00:00.000Z",
      score: 2,
      notes: "Illustrative sample — mild stiffness in the evening after walking to the shops.",
      isSample: true,
    },
    {
      id: "demo-pain-2",
      recordedAt: "2026-12-09T18:30:00.000Z",
      score: 3,
      notes: "Illustrative sample — noticed light ache around inner kneecap on stairs.",
      isSample: true,
    },
    {
      id: "demo-pain-3",
      recordedAt: "2026-12-06T12:00:00.000Z",
      score: 4,
      notes: "Illustrative sample — felt tired after standing for long periods; rested as advised.",
      isSample: true,
    },
    {
      id: "demo-pain-4",
      recordedAt: "2026-12-04T20:15:00.000Z",
      score: 4,
      notes: "Illustrative sample — baseline evening check-in after starting home mobility log.",
      isSample: true,
    },
  ];
}

export function createDemoSeedMobilityLogs(): MobilityLogEntry[] {
  return [
    {
      id: "demo-mob-1",
      recordedAt: "2026-12-11T09:45:00.000Z",
      note: "Stepped up one flight of stairs comfortably using the handrail.",
      observations: "Illustrative sample — felt steadier rising from a dining chair.",
      isSample: true,
    },
    {
      id: "demo-mob-2",
      recordedAt: "2026-12-08T18:10:00.000Z",
      note: "15-minute flat neighbourhood walk at an easy pace.",
      observations: "Illustrative sample — kept stride relaxed and avoided sudden turns.",
      isSample: true,
    },
    {
      id: "demo-mob-3",
      recordedAt: "2026-12-05T11:20:00.000Z",
      note: "Gentle seated knee bending felt smoother after morning warm-up.",
      observations: "Illustrative sample — still cautious on uneven ground.",
      isSample: true,
    },
  ];
}
