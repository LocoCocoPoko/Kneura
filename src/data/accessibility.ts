import type { SupportedLanguageCode } from "@/lib/storage/types";

export interface LanguageOption {
  code: SupportedLanguageCode;
  name: string;
  nativeLabel: string;
  status: "active" | "planned";
  note: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeLabel: "English",
    status: "active",
    note: "Currently active across all KNEURA educational guides and safety screens.",
  },
  {
    code: "ml",
    name: "Malayalam",
    nativeLabel: "മലയാളം",
    status: "planned",
    note: "Planned for Phase 3 bilingual text & voice guidance — preference can be saved now.",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeLabel: "हिन्दी",
    status: "planned",
    note: "Planned for future multilingual expansion — preference can be saved now.",
  },
  {
    code: "ta",
    name: "Tamil",
    nativeLabel: "தமிழ்",
    status: "planned",
    note: "Planned for future multilingual expansion — preference can be saved now.",
  },
] as const;

export interface GlossaryTerm {
  term: string;
  plainMeaning: string;
  everydayExample: string;
}

export const PLAIN_LANGUAGE_GLOSSARY: readonly GlossaryTerm[] = [
  {
    term: "Ligament (e.g., ACL, MPFL)",
    plainMeaning: "A strong band of fibrous tissue that connects one bone to another and keeps a joint stable.",
    everydayExample: "Acts like a firm seatbelt inside the knee during turns and stops.",
  },
  {
    term: "Meniscus",
    plainMeaning: "Two C-shaped cartilage cushions sitting between the thigh bone and shin bone.",
    everydayExample: "Works like built-in shock absorbers that spread weight evenly when walking.",
  },
  {
    term: "Patella",
    plainMeaning: "The medical name for the kneecap at the front of the knee.",
    everydayExample: "Glides in a track to help thigh muscles straighten the leg efficiently.",
  },
  {
    term: "Joint Effusion (Swelling)",
    plainMeaning: "Extra fluid collecting inside the knee capsule after irritation or injury.",
    everydayExample: "Often makes the knee look puffy or feel tight when bending.",
  },
  {
    term: "Range of Motion (ROM)",
    plainMeaning: "How far a joint can comfortably straighten and bend.",
    everydayExample: "Clinicians measure both full straightening (extension) and bending (flexion).",
  },
  {
    term: "Weight-Bearing",
    plainMeaning: "How much body weight your healthcare professional advises you to place through the leg.",
    everydayExample: "Ranges from non-weight-bearing with crutches to full comfortable standing.",
  },
  {
    term: "Proprioception",
    plainMeaning: "Your body's internal sense of where your joint is positioned without looking at it.",
    everydayExample: "Helps you land steadily on uneven ground or step down stairs safely.",
  },
] as const;

export interface AffordableResourceItem {
  title: string;
  category: string;
  description: string;
  practicalTips: string[];
}

export const AFFORDABLE_RESOURCES: readonly AffordableResourceItem[] = [
  {
    title: "Low-Cost Everyday Home Supports",
    category: "Home Setup",
    description:
      "Clinician-approved foundational knee exercises rarely require expensive gym machines.",
    practicalTips: [
      "Sturdy dining chair against a wall for Sit-to-Stand practice.",
      "Kitchen counter or wall for safe fingertip balance during Heel Raises.",
      "Rolled bath towel for gentle clinician-prescribed comfort or support props.",
      "Firm non-slip footwear or barefoot on a flat mat depending on clinician guidance.",
    ],
  },
  {
    title: "Public & Community Physiotherapy Pathways",
    category: "Care Access",
    description:
      "Affordable professional assessment is often available through public healthcare systems and teaching hospitals.",
    practicalTips: [
      "Government district hospitals, medical college physiotherapy departments, and community health centres commonly offer subsidised rehabilitation.",
      "Ask about group rehabilitation classes or periodic check-in schedules if weekly private sessions are costly.",
      "Bring your KNEURA session history and prepared question checklist to make every clinic visit count.",
    ],
  },
  {
    title: "Preparing for Short Appointments",
    category: "Self-Advocacy",
    description:
      "Clear notes help clinicians give tailored advice faster during busy outpatient visits.",
    practicalTips: [
      "Write down when symptoms occur (stairs, standing, twisting) rather than relying on memory.",
      "Ask your physiotherapist to write down exact sets, repetitions, and red-flag instructions.",
      "Use the Injury Education question checklists to clarify imaging, bracing, and safe milestones.",
    ],
  },
] as const;
