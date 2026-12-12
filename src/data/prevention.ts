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
      "Gradual dynamic preparation raises muscle temperature, lubricates joint surfaces, and prepares neuromuscular coordination before walking, training, or sport.",
    keyFocusPoints: [
      "Start with 5 minutes of light low-impact movement such as brisk walking or easy marching.",
      "Include controlled ankle circles, gentle hip swings, and smooth partial knee bends.",
      "Build movement speed gradually rather than jumping directly into high-effort bursts.",
    ],
    practicalNote:
      "Warm-ups should feel loose and controlled, never sharp or painful. Stop if a joint catches, swells, or feels unstable.",
    relatedExerciseSlug: "mini-squats",
  },
  {
    id: "strengthening-mobility",
    category: "Capacity",
    title: "Strengthening & Mobility",
    summary:
      "Healthy knee mechanics rely on balanced strength across the quadriceps, hamstrings, calves, and hips alongside comfortable ankle and hip mobility.",
    keyFocusPoints: [
      "Quadriceps and gluteal muscles absorb impact during stairs, sitting, and running.",
      "Calf strength supports ankle control and reduces sudden force transfer to the knee.",
      "Maintaining comfortable ankle dorsiflexion and hip mobility prevents compensatory twisting at the knee.",
    ],
    practicalNote:
      "KNEURA provides educational demonstrations only. Follow load, repetitions, and progression advised by a physiotherapist or qualified coach.",
    relatedExerciseSlug: "sit-to-stand",
  },
  {
    id: "stability-balance",
    category: "Control",
    title: "Stability & Balance",
    summary:
      "Neuromuscular control helps the knee track smoothly over the mid-foot during everyday turns, uneven ground, and single-leg loading.",
    keyFocusPoints: [
      "Practice slow, steady weight shifts before advancing to single-leg balance near a stable support.",
      "Notice whether the knee drifts inward (valgus) when bending — controlled hip engagement helps maintain alignment.",
      "Train balance when fresh rather than at the end of an exhausting session.",
    ],
    practicalNote:
      "Use a counter, wall, or sturdy chair nearby whenever practicing balance drills.",
    relatedExerciseSlug: "heel-raises",
  },
  {
    id: "recreational-football",
    category: "Sport-Specific",
    title: "Recreational Football Preparation",
    summary:
      "Casual five-a-side and weekend football places high demands on knee ligaments during sudden stops, turf changes, side-cutting, and contested landings.",
    keyFocusPoints: [
      "Deceleration mechanics: shorten strides and bend hips and knees softly rather than braking on a stiff straight leg.",
      "Cutting & pivoting: turn through the hips and feet instead of planting studs firmly and twisting through the knee.",
      "Landing control: aim for quiet, balanced two-foot landings with knees aligned over toes.",
      "Match footwear to the pitch surface (turf vs. natural grass) and avoid skipping warm-up even for casual games.",
    ],
    practicalNote:
      "Structured neuromuscular warm-up programmes (such as evidence-based football warm-up frameworks) are widely associated with lower non-contact knee injury rates when practiced consistently.",
  },
  {
    id: "injury-prevention-education",
    category: "Awareness",
    title: "Injury-Prevention Education",
    summary:
      "Many preventable knee setbacks arise from sudden spikes in activity volume, playing through heavy fatigue, or ignoring early joint warning signs.",
    keyFocusPoints: [
      "Increase weekly running, match frequency, or training intensity gradually rather than abruptly.",
      "Respect fatigue — landing and cutting mechanics typically deteriorate late in matches.",
      "Treat persistent swelling, locking, or repeated giving-way as reasons for clinical assessment, not something to 'run off'.",
    ],
    practicalNote:
      "Prevention complements clinical care. If you have a previous knee injury, ask a physiotherapist how to tailor sport return safely.",
  },
] as const;
