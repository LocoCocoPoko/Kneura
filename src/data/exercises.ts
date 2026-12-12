export type ExerciseSlug = "sit-to-stand" | "heel-raises" | "mini-squats";

export interface ExerciseGuide {
  slug: ExerciseSlug;
  name: string;
  shortPurpose: string;
  generalContext: string;
  rehabDistinction: string;
  phase2Supported: boolean;
  setupNotes: string;
  steps: string[];
  commonMistakes: {
    mistake: string;
    cue: string;
  }[];
  safetyReminders: string[];
}

export const EXERCISE_GUIDES: readonly ExerciseGuide[] = [
  {
    slug: "sit-to-stand",
    name: "Sit-to-Stand",
    shortPurpose: "Functional quadriceps, gluteal, and knee-control movement used in everyday standing.",
    generalContext:
      "Sit-to-Stand mirrors one of the most frequent movements in daily life: rising smoothly from a chair and lowering back down with control. In general knee-health and clinician-guided rehabilitation contexts, it builds coordinated thigh and hip strength while practicing symmetrical weight distribution.",
    rehabDistinction:
      "In general wellness, a standard sturdy chair is typically used. In clinician-prescribed rehabilitation (such as after injury or surgery), your physiotherapist may specify chair height, hand support, weight-bearing limits, and exact repetition counts.",
    phase2Supported: true,
    setupNotes:
      "Use a firm, stable chair placed against a wall or on a non-slip surface. Avoid rolling office chairs.",
    steps: [
      "Sit near the front half of a sturdy chair with both feet flat on the floor, roughly hip-width apart.",
      "Position your feet comfortably beneath or slightly behind your knees as permitted by your comfort and clinician guidance.",
      "Hinge gently forward from the hips ('nose over toes') while keeping your chest open and spine neutral.",
      "Press evenly through both feet to stand smoothly until your hips and knees are comfortably upright.",
      "Pause briefly at the top, then shift your hips back and lower slowly onto the chair rather than dropping down suddenly.",
    ],
    commonMistakes: [
      {
        mistake: "Knees collapsing inward toward each other while rising.",
        cue: "Aim to keep each kneecap tracking steadily in line with the middle of your foot.",
      },
      {
        mistake: "Dropping heavily back into the chair on the way down.",
        cue: "Control the lowering phase smoothly until seated.",
      },
      {
        mistake: "Shifting almost all weight onto the non-affected leg unintentionally.",
        cue: "Unless your clinician prescribed off-loading, notice balanced pressure through both feet.",
      },
      {
        mistake: "Using abrupt trunk momentum to throw yourself upward.",
        cue: "Use a steady forward lean and smooth leg push; use armrests if your clinician recommended support.",
      },
    ],
    safetyReminders: [
      "Complete the KNEURA Safety Screening Gate before starting an exercise session.",
      "Use armrests or a higher firm seat if your physiotherapist advised reducing knee bend angle.",
      "Stop immediately if you experience sharp joint pain, catching, dizziness, or a feeling of the knee giving way.",
      "Follow only the sets, repetitions, and rest intervals approved by your healthcare professional.",
    ],
  },
  {
    slug: "heel-raises",
    name: "Heel Raises",
    shortPurpose: "Calf and ankle stability exercise that supports lower-limb control and walking mechanics.",
    generalContext:
      "Heel Raises strengthen the calf muscles (gastrocnemius and soleus) and support smooth ankle push-off during walking, stairs, and sport. Strong lower-leg control helps absorb ground forces and contributes to steadier knee mechanics.",
    rehabDistinction:
      "As a general educational movement, Heel Raises are performed on flat ground with light hand support. In prescribed rehabilitation, your clinician determines whether double-leg or single-leg variations, knee straightness, and hold durations suit your stage of recovery.",
    phase2Supported: false,
    setupNotes:
      "Stand facing a sturdy kitchen counter, wall, or heavy chair back for light fingertip balance support.",
    steps: [
      "Stand upright with feet hip-width apart and toes pointing comfortably forward.",
      "Rest your fingertips lightly on a stable support surface in front of you without leaning heavily forward.",
      "Keeping your knees softly aligned (not forcefully hyperextended), slowly lift both heels off the floor.",
      "Rise smoothly onto the balls of your feet while keeping weight centred across the big and second toes.",
      "Lower both heels back to the floor slowly and with full control.",
    ],
    commonMistakes: [
      {
        mistake: "Rolling outward onto the outer edges of the ankles at the top.",
        cue: "Keep steady pressure through the base of the big toe and ball of the foot.",
      },
      {
        mistake: "Bouncing rapidly up and down using momentum.",
        cue: "Use a calm, controlled lift and an equally slow lowering phase.",
      },
      {
        mistake: "Locking the knees backward forcefully or leaning torso over the counter.",
        cue: "Stand tall and lift straight upward rather than pitching forward.",
      },
    ],
    safetyReminders: [
      "Complete the KNEURA Safety Screening Gate before starting an exercise session.",
      "Always keep a sturdy balance support within easy reach.",
      "Stop if you notice calf cramping, sharp pain, Achilles discomfort, or knee swelling.",
      "Do not progress to single-leg or step-edge variations unless cleared by your clinician.",
    ],
  },
  {
    slug: "mini-squats",
    name: "Mini Squats",
    shortPurpose: "Shallow, controlled knee-bend exercise reinforcing alignment and quadriceps engagement.",
    generalContext:
      "Mini Squats use a small, comfortable range of knee flexion to practice hip-knee-ankle alignment and build foundational thigh strength without requiring deep bending. They are widely used in both general knee conditioning and early clinician-supervised programmes.",
    rehabDistinction:
      "General demonstrations illustrate a shallow, pain-free bend. In clinical rehabilitation, your physiotherapist specifies safe depth limits, stance width, wall or chair support, and whether mini squats are appropriate for your specific knee condition.",
    phase2Supported: false,
    setupNotes:
      "Stand near a sturdy chair back, counter, or smooth wall so you can steady yourself if needed.",
    steps: [
      "Stand with feet shoulder-width apart and toes pointing forward or very slightly outward.",
      "Engage your trunk gently and keep your gaze forward.",
      "Initiate the movement by shifting your hips slightly backward while bending both knees a small, comfortable amount.",
      "Check that your knees remain aligned over the centre of your feet and your heels stay flat on the floor.",
      "Press evenly through your mid-foot and heels to return smoothly to standing upright.",
    ],
    commonMistakes: [
      {
        mistake: "Bending deeper than comfortable or beyond clinician-advised range.",
        cue: "Keep the movement shallow and controlled — quality alignment matters more than depth.",
      },
      {
        mistake: "Heels lifting off the ground as the knees bend forward.",
        cue: "Shift the hips slightly back first so full feet stay planted.",
      },
      {
        mistake: "Knees drifting inward (valgus) during the bend or return.",
        cue: "Gently guide the knees to track over the second and third toes.",
      },
    ],
    safetyReminders: [
      "Complete the KNEURA Safety Screening Gate before starting an exercise session.",
      "An exercise being listed in KNEURA does not mean it is suitable for every knee condition or post-operative stage.",
      "Stop immediately if you feel sharp front-of-knee pain, catching, locking, or instability.",
      "Follow only the depth, sets, and repetitions prescribed by your healthcare professional.",
    ],
  },
] as const;

export function getExerciseBySlug(slug: string): ExerciseGuide | undefined {
  return EXERCISE_GUIDES.find((exercise) => exercise.slug === slug);
}
