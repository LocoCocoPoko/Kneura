export interface PillarDefinition {
  id: "prevention" | "movement-analysis" | "recovery" | "accessibility";
  title: string;
  subtitle: string;
  href: string;
  ctaLabel: string;
  accentClass: string;
  badgeBgClass: string;
  description: string;
  highlights: string[];
  secondaryLinks: { label: string; href: string }[];
}

export const KNEURA_PILLARS: readonly PillarDefinition[] = [
  {
    id: "prevention",
    title: "Prevention",
    subtitle: "Protect joint resilience",
    href: "/prevention",
    ctaLabel: "Explore Prevention Hub",
    accentClass: "text-[#1E6F5C]",
    badgeBgClass: "bg-[#ECF7F3] text-[#1E6F5C] border-[#C5E5D9]",
    description:
      "Structured knee warm-ups, strengthening and mobility concepts, balance control, and recreational football preparation designed to support safer everyday and sport movement.",
    highlights: [
      "Dynamic knee warm-ups & movement readiness",
      "Strengthening, mobility, stability & balance",
      "Recreational football deceleration & landing mechanics",
      "Practical injury-prevention education",
    ],
    secondaryLinks: [
      { label: "Exercise Library", href: "/exercises" },
      { label: "Safety Screen", href: "/safety-screen" },
    ],
  },
  {
    id: "movement-analysis",
    title: "Movement Analysis",
    subtitle: "Transparent visual intelligence",
    href: "/movement-analysis",
    ctaLabel: "View Analysis Readiness",
    accentClass: "text-[#0F5C63]",
    badgeBgClass: "bg-[#EAF4F5] text-[#0F5C63] border-[#BDDDE0]",
    description:
      "Introduces browser-based camera movement feedback for supported exercises. Automated analysis is intentionally scoped to validated movements starting with Sit-to-Stand in Phase 2.",
    highlights: [
      "Upcoming Sit-to-Stand camera analysis entry point",
      "Clear scope limited to supported movements",
      "Observable alignment cues — never a medical diagnosis",
      "Privacy-conscious, assistive feedback design",
    ],
    secondaryLinks: [
      { label: "Sit-to-Stand Guide", href: "/exercises/sit-to-stand" },
      { label: "Pre-Session Safety Gate", href: "/safety-screen" },
    ],
  },
  {
    id: "recovery",
    title: "Recovery",
    subtitle: "Understand & track alongside care",
    href: "/recovery",
    ctaLabel: "Open Recovery Workspace",
    accentClass: "text-[#26537C]",
    badgeBgClass: "bg-[#EDF3F9] text-[#26537C] border-[#C6D9EC]",
    description:
      "Connects plain-language knee injury education, clinician-aligned exercise demonstrations, safety-screened session logging, and a clear personal progress history.",
    highlights: [
      "Patellar dislocation, ACL & meniscus injury guides",
      "Educational exercise demonstrations",
      "Clinician-approved session tracking",
      "Progress history with local persistence",
    ],
    secondaryLinks: [
      { label: "Injury Education", href: "/injuries" },
      { label: "Exercise Guidance", href: "/exercises" },
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility",
    subtitle: "Clear, inclusive knee-health support",
    href: "/accessibility",
    ctaLabel: "Open Accessibility Hub",
    accentClass: "text-[#8A5A2B]",
    badgeBgClass: "bg-[#FBF4EC] text-[#8A5A2B] border-[#EAD5BE]",
    description:
      "Lowers barriers to understanding knee health through plain-language explanations, upcoming multilingual & voice guidance options, readable display controls, and affordable home resources.",
    highlights: [
      "Language selection roadmap (English active; regional planned)",
      "Plain-language medical glossary without jargon",
      "Voice guidance entry point & large-text reading mode",
      "Affordable home & community rehabilitation resources",
    ],
    secondaryLinks: [
      { label: "Plain-Language Injury Guides", href: "/injuries" },
    ],
  },
] as const;
