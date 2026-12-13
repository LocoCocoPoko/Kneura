export interface PreventionModule {
  id: string;
  category: string;
  title: string;
  summary: string;
  keyFocusPoints: string[];
  practicalNote: string;
  relatedExerciseSlug?: "sit-to-stand" | "heel-raises" | "mini-squats";
}

export const PREVENTION_MODULES: readonly PreventionModule[] = [
  {
    id: "knee-warmups",
    category: "Preparation",
    title: "Knee Warm-Ups",
    summary:
      "Gentle dynamic warm-ups lubricate knee joints and prime muscle coordination before activity.",
    keyFocusPoints: [
      "5-minute pulse raiser: Start with brisk walking or easy marching.",
      "Joint mobility: Add smooth ankle circles, hip swings, and shallow knee bends.",
      "Gradual ramp-up: Build speed slowly instead of starting with sudden sprints.",
    ],
    practicalNote:
      "Warm-ups should feel loose, never sharp. Stop if the knee catches or swells.",
    relatedExerciseSlug: "mini-squats",
  },
  {
    id: "strengthening-mobility",
    category: "Capacity",
    title: "Strengthening & Mobility",
    summary:
      "Balanced thigh, hip, and calf strength absorbs shock and protects everyday knee mechanics.",
    keyFocusPoints: [
      "Quads & glutes: Absorb daily impact during stairs, chairs, and running.",
      "Calf control: Stabilises the ankle and softens upward shock to the knee.",
      "Ankle & hip mobility: Prevents unwanted twisting forces at the knee joint.",
    ],
    practicalNote:
      "Educational guidance only — follow loads and repetitions set by your physiotherapist.",
    relatedExerciseSlug: "sit-to-stand",
  },
  {
    id: "stability-balance",
    category: "Control",
    title: "Stability & Balance",
    summary:
      "Steady balance trains your knee to track smoothly over your mid-foot during turns.",
    keyFocusPoints: [
      "Supported shifts: Practice slow weight transfers near a counter before single-leg holds.",
      "Watch alignment: Engage your hips so the kneecap does not collapse inward.",
      "Train fresh: Practice balance early while legs feel steady, not exhausted.",
    ],
    practicalNote:
      "Keep a sturdy wall, counter, or chair within easy reach during balance work.",
    relatedExerciseSlug: "heel-raises",
  },
  {
    id: "recreational-football",
    category: "Sport-Specific",
    title: "Recreational Football Preparation",
    summary:
      "Weekend five-a-side demands smart braking, hip-led turns, and soft landings on turf.",
    keyFocusPoints: [
      "Soft braking: Shorten strides and bend knees instead of stopping stiff-legged.",
      "Hip-led turns: Pivot through feet and hips rather than twisting planted studs.",
      "Quiet landings: Land evenly on both feet with knees aligned over toes.",
      "Surface & prep: Match cleats to turf or grass and never skip warm-ups.",
    ],
    practicalNote:
      "Consistent structured football warm-ups are linked with fewer non-contact knee injuries.",
  },
  {
    id: "injury-prevention-education",
    category: "Awareness",
    title: "Injury-Prevention Education",
    summary:
      "Most preventable knee setbacks stem from sudden workload spikes or ignoring late-game fatigue.",
    keyFocusPoints: [
      "Gradual progression: Increase weekly matches, running distance, or intensity slowly.",
      "Respect fatigue: Landing and cutting control drops sharply late in matches.",
      "Heed warning signs: Assess persistent swelling, locking, or giving-way with a clinician.",
    ],
    practicalNote:
      "Returning after a past knee injury? Ask a physiotherapist to tailor your progression.",
  },
] as const;
