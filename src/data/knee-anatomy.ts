import type { InjurySlug } from "@/data/injuries";

export type KneeStructureId =
  | "patella"
  | "acl"
  | "meniscus"
  | "collaterals"
  | "patellar-tendon"
  | "pcl"
  | "femur"
  | "tibia"
  | "fibula";

export type KneeStructureCategory = "Bone" | "Ligament" | "Cartilage" | "Tendon";

export type CameraPresetId = "front" | "side" | "back" | "reset";

export interface CameraAngles {
  /** Horizontal orbit angle in radians (0 = directly anterior/+Z) */
  theta: number;
  /** Polar tilt angle from +Y in radians (Math.PI / 2 = level horizon) */
  phi: number;
  /** Camera distance from joint center */
  radius: number;
}

export interface KneeStructureInfo {
  id: KneeStructureId;
  name: string;
  shortLabel: string;
  anatomicalSubtitle: string;
  category: KneeStructureCategory;
  role: string;
  typicalPainFeel: string;
  symptomCues: readonly string[];
  relatedInjurySlug?: InjurySlug;
  /** Optimal camera angle to inspect this structure */
  focusView: CameraAngles;
  /** True when the structure sits deep inside the joint and benefits from translucent front tissues */
  isInternal?: boolean;
}

export const PAIN_PINPOINT_DISCLAIMER =
  "Educational pain-localization guide only — not a self-diagnosis. Pain felt in one area of the knee can involve or be referred from nearby structures. Use this explorer to help describe where your symptoms feel strongest to a doctor or physiotherapist.";

export const CAMERA_PRESETS: Record<CameraPresetId, { label: string; angles: CameraAngles }> = {
  front: {
    label: "Front",
    angles: { theta: 0.22, phi: 1.44, radius: 6.3 },
  },
  side: {
    label: "Side",
    angles: { theta: 1.48, phi: 1.48, radius: 6.4 },
  },
  back: {
    label: "Back / Cruciate",
    angles: { theta: Math.PI - 0.16, phi: 1.44, radius: 6.2 },
  },
  reset: {
    label: "Reset View",
    angles: { theta: 0.34, phi: 1.42, radius: 6.4 },
  },
};

export const KNEE_STRUCTURES: readonly KneeStructureInfo[] = [
  {
    id: "patella",
    name: "Patella (Kneecap)",
    shortLabel: "Patella",
    anatomicalSubtitle: "Anterior sesamoid bone gliding in the femoral groove",
    category: "Bone",
    role: "Protects the front of the knee joint and increases leverage for the quadriceps muscle when straightening your leg, climbing stairs, or standing up.",
    typicalPainFeel:
      "Sharp catching, aching, or a slipping sensation behind or along the inner edge of the kneecap — often more noticeable on stairs, kneeling, or rising after sitting.",
    symptomCues: [
      "Front-of-knee ache during stairs or deep sitting",
      "Tenderness along the inner kneecap border",
      "Sensation of slipping, grinding, or tracking unevenly",
    ],
    relatedInjurySlug: "patellar-dislocation",
    focusView: { theta: 0.24, phi: 1.44, radius: 6.0 },
  },
  {
    id: "acl",
    name: "ACL (Anterior Cruciate Ligament)",
    shortLabel: "ACL",
    anatomicalSubtitle: "Central diagonal stabiliser inside the intercondylar notch",
    category: "Ligament",
    role: "Limits excessive forward sliding of the shin bone and controls rotational stability during pivoting, sudden stops, cutting, and jump landings.",
    typicalPainFeel:
      "Deep central ache inside the knee or an unstable 'giving way' and buckling feeling during pivots, quick turns, or uneven steps.",
    symptomCues: [
      "Deep internal soreness rather than surface tenderness",
      "Feeling that the knee shifts or buckles when turning",
      "Early swelling or stiffness after a twisting incident",
    ],
    relatedInjurySlug: "acl-injuries",
    focusView: { theta: 0.42, phi: 1.38, radius: 5.7 },
    isInternal: true,
  },
  {
    id: "meniscus",
    name: "Medial & Lateral Meniscus",
    shortLabel: "Meniscus",
    anatomicalSubtitle: "C-shaped inner and outer fibrocartilage shock absorbers",
    category: "Cartilage",
    role: "Cushions weight-bearing impact between the thigh bone and shin bone, spreads joint load smoothly, and deepens joint congruency as you bend and straighten.",
    typicalPainFeel:
      "Focused inner or outer joint-line tenderness, sharp pinching, or intermittent clicking and catching when squatting, kneeling, or twisting on a planted foot.",
    symptomCues: [
      "Pinpoint tenderness along the inner or outer joint crease",
      "Clicking, snagging, or discomfort in deep squats",
      "Delayed stiffness or swelling hours after activity",
    ],
    relatedInjurySlug: "meniscus-tears",
    focusView: { theta: -0.46, phi: 1.24, radius: 5.7 },
    isInternal: true,
  },
  {
    id: "collaterals",
    name: "MCL & LCL (Collateral Ligaments)",
    shortLabel: "MCL / LCL",
    anatomicalSubtitle: "Inner (medial) ribbon and outer (lateral) cord stabilisers",
    category: "Ligament",
    role: "Brace the inner and outer sides of the knee against sideways (valgus and varus) forces when stepping laterally, changing direction, or absorbing side contact.",
    typicalPainFeel:
      "Localized aching, tightness, or tenderness directly along the inner (MCL) or outer (LCL) side of the knee, often felt during sideways steps or mild side-to-side stress.",
    symptomCues: [
      "Clear side-of-knee tenderness to light touch",
      "Pulling sensation when pushing off sideways",
      "Feeling of side-to-side looseness after an impact",
    ],
    focusView: { theta: -1.28, phi: 1.48, radius: 6.2 },
  },
  {
    id: "patellar-tendon",
    name: "Quadriceps & Patellar Tendon",
    shortLabel: "Patellar Tendon",
    anatomicalSubtitle: "Extensor mechanism linking thigh muscles, kneecap, and tibia",
    category: "Tendon",
    role: "Transmits force from the quadriceps muscle across the kneecap down to the shin bone so you can jump, sprint, climb stairs, and control squats.",
    typicalPainFeel:
      "Focal soreness, stiffness, or sharp pulling right below the bottom tip of the kneecap (patellar tendon) or just above it (quadriceps tendon), especially when jumping or squatting.",
    symptomCues: [
      "Localized tender spot directly beneath the kneecap",
      "Morning stiffness that warms up then aches afterward",
      "Pulling discomfort during sit-to-stand, stairs, or hops",
    ],
    focusView: { theta: 0.48, phi: 1.5, radius: 6.0 },
  },
  {
    id: "pcl",
    name: "PCL (Posterior Cruciate Ligament)",
    shortLabel: "PCL",
    anatomicalSubtitle: "Thick posterior central stabiliser crossing behind the ACL",
    category: "Ligament",
    role: "Prevents the shin bone from sliding too far backward beneath the thigh bone, especially when the knee is bent during deceleration, stairs, or kneeling.",
    typicalPainFeel:
      "Dull ache deep toward the back of the knee, sometimes noticed when kneeling, walking downhill, or slowing down suddenly from a run.",
    symptomCues: [
      "Deep posterior knee ache rather than front soreness",
      "Discomfort after falling onto a bent knee",
      "Subtle heaviness or instability going down stairs",
    ],
    focusView: { theta: Math.PI - 0.22, phi: 1.44, radius: 5.8 },
    isInternal: true,
  },
  {
    id: "femur",
    name: "Femur (Thigh Bone)",
    shortLabel: "Femur",
    anatomicalSubtitle: "Distal thigh bone forming the rounded medial & lateral condyles",
    category: "Bone",
    role: "Carries upper-body weight down into the knee joint via two smooth rounded condyles and forms the anterior trochlear groove that guides the kneecap.",
    typicalPainFeel:
      "Deeper structural aching just above the joint line or under the kneecap groove — sometimes felt with bone bruising, impact, or sudden spikes in running and jumping load.",
    symptomCues: [
      "Deep ache just above the main knee crease",
      "Discomfort increasing with sustained weight-bearing",
      "Soreness after direct impact or sudden workload jumps",
    ],
    focusView: { theta: 0.36, phi: 1.32, radius: 6.5 },
  },
  {
    id: "tibia",
    name: "Tibia (Shin Bone)",
    shortLabel: "Tibia",
    anatomicalSubtitle: "Primary weight-bearing lower-leg bone & tibial plateau",
    category: "Bone",
    role: "Forms the flat, supportive tibial plateau beneath the menisci and anchors the cruciate ligaments and patellar tendon at the front tibial tuberosity.",
    typicalPainFeel:
      "Dull weight-bearing ache just below the joint line or localized bony tenderness at the front upper shin bump where the patellar tendon attaches.",
    symptomCues: [
      "Aching directly below the knee crease during standing",
      "Bony tenderness at the front upper shin prominence",
      "Soreness after repetitive impact on hard surfaces",
    ],
    focusView: { theta: 0.34, phi: 1.56, radius: 6.5 },
  },
  {
    id: "fibula",
    name: "Fibula (Outer Lower-Leg Bone)",
    shortLabel: "Fibula",
    anatomicalSubtitle: "Slender posterolateral bone anchoring the LCL",
    category: "Bone",
    role: "Runs alongside the outer shin bone and provides the lower attachment anchor for the lateral collateral ligament (LCL) and outer hamstring tendon.",
    typicalPainFeel:
      "Focused soreness or bony tenderness on the outer-back corner just below the knee joint, occasionally accompanied by tightness along the outer calf or lateral knee.",
    symptomCues: [
      "Tender bony prominence on the outer lower knee",
      "Outer-knee discomfort with side-stepping or twisting",
      "Note: Tell a clinician promptly about any new foot numbness or tingling",
    ],
    focusView: { theta: 1.62, phi: 1.52, radius: 6.2 },
  },
] as const;

export const INJURY_SLUG_TO_STRUCTURE: Record<InjurySlug, KneeStructureId> = {
  "patellar-dislocation": "patella",
  "acl-injuries": "acl",
  "meniscus-tears": "meniscus",
};

export function getStructureForInjurySlug(slug?: InjurySlug): KneeStructureId {
  if (!slug) {
    return "patella";
  }
  return INJURY_SLUG_TO_STRUCTURE[slug];
}

export function getKneeStructureById(id: KneeStructureId): KneeStructureInfo {
  return (
    KNEE_STRUCTURES.find((item) => item.id === id) ?? KNEE_STRUCTURES[0]
  );
}
