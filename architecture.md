# KNEURA — Architecture & Design

## 1. System Overview

**KNEURA** (*Knee Neural Understanding & Rehabilitation Assistant* — *Protect. Understand. Recover.*) is built as a Next.js App Router web application using TypeScript and Tailwind CSS. Phase 1 establishes the clinical-minimal foundation across all four equal pillars — **Prevention**, **Movement Analysis**, **Recovery**, and **Accessibility** — with strict clinical safety guardrails and clean extensibility for Phase 2 (browser-based sit-to-stand pose analysis) and Phase 3 (multilingual voice guidance).

## 2. Technical Stack & Runtime

- **Framework:** Next.js 15 (App Router) with static export (`output: "export"`, `trailingSlash: true`) so every page pre-renders cleanly to `out/` with `out/index.html` while running live on port 3000 via `next dev` in Preview.
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss`.
- **Icons & Visuals:** `lucide-react` for crisp clinical UI iconography; custom inline SVG components for all knee anatomy diagrams, exercise demonstrations, and progress visualizations (zero external placeholder image URLs).
- **Persistence:** Typed, versioned storage abstraction (`StorageAdapter` -> `LocalStorageAdapter` + `MemoryStorageAdapter`) storing isolated real-user and demo-mode namespaces under `kneura.state.v1`. Designed so an optional SQLite or IndexedDB adapter can implement `StorageAdapter` in later phases without touching UI code.
- **Testing:** Vitest for automated unit & state-machine tests covering safety screening priority rules, non-bypassable urgent locks, pause clinician-contact workflows, storage corruption recovery, and demo/real isolation.
- **Constraints:** No authentication, no payments, no backend microservices, no external clinical APIs, no fake AI or pose estimation claims in Phase 1.

## 3. Project Structure

```text
/home/ubuntu/kneura/
├── app.config.ts                  # Platform branding logoUrl
├── architecture.md                # System & visual design specification
├── requirements.md                # Persistent product requirements
├── next.config.ts                 # Static export configuration
├── package.json                   # Pinned pnpm@11.25.0 & scripts
├── pnpm-workspace.yaml            # Reviewed pnpm 11 allowBuilds policy
├── public/
│   └── manus-routes.json          # Platform route manifest
├── assets/images/
│   └── icon.png                   # KNEURA brand icon (PNG)
└── src/
    ├── app/
    │   ├── layout.tsx             # Root layout with KneuraProvider & AppShell
    │   ├── globals.css            # Clinical-minimal theme tokens & typography
    │   ├── page.tsx               # Unified Four-Pillar Dashboard
    │   ├── prevention/page.tsx    # Prevention Hub (5 core modules)
    │   ├── movement-analysis/page.tsx # Camera-based analysis intro & Phase 2 entry
    │   ├── injuries/
    │   │   ├── page.tsx           # Injury Education index
    │   │   └── [slug]/page.tsx    # Patellar Dislocation, ACL, Meniscus pages
    │   ├── exercises/
    │   │   ├── page.tsx           # Exercise Guidance Library index
    │   │   └── [slug]/page.tsx    # Sit-to-Stand, Heel Raises, Mini Squats pages
    │   ├── safety-screen/page.tsx # Three-Outcome Safety Screening Gate & Session Flow
    │   ├── recovery/page.tsx      # Recovery Hub, tracking & progress history
    │   └── accessibility/page.tsx # Language placeholder, glossary, voice entry, resources
    ├── components/
    │   ├── layout/                # AppShell, TopHeader, DemoPitchBar, MobileNav, BrandMark
    │   ├── safety/                # SafetyScreenFlow, SafetyStatusBanner, DemoSafetySandbox
    │   ├── diagrams/              # Custom inline SVG injury anatomy & exercise diagrams
    │   └── ui/                    # ClinicalCard, DisclaimerBanner, PillarBadge, ProgressChart
    ├── context/
    │   └── KneuraProvider.tsx     # Client-side state hydration & isolated real/demo actions
    ├── data/
    │   ├── pillars.ts             # Unified four-pillar definitions
    │   ├── prevention.ts          # Prevention modules (warm-ups, football prep, etc.)
    │   ├── injuries.ts            # Patellar dislocation, ACL, meniscus structured content
    │   ├── exercises.ts           # Sit-to-Stand, Heel Raises, Mini Squats structured content
    │   ├── accessibility.ts       # Plain-language glossary, language options, affordable resources
    │   └── demo-seed.ts           # Clearly labelled sample demonstration data
    └── lib/
        ├── safety.ts              # Pure 3-outcome safety screening engine & state transitions
        └── storage/
            ├── types.ts           # Versioned persisted schema & StorageAdapter interface
            ├── adapters.ts        # Safe SSR LocalStorageAdapter & MemoryStorageAdapter
            └── store.ts           # Validation, corruption recovery, read/write/update/reset
```

## 4. Visual Design System

- **Design Movement:** Swiss-influenced **Clinical Minimalism** — inspired by modern digital therapeutics and evidence-based orthopaedic patient portals where clarity, emotional calm, and unmistakable safety hierarchy take precedence over visual ornament.
- **Core Principles:**
  1. **Calm Authority:** Generous breathing room, crisp hairline borders, and high-contrast ink replace dark neon dashboards or decorative gradients.
  2. **Equal Four-Pillar Clarity:** Prevention, Movement Analysis, Recovery, and Accessibility share a cohesive architectural cadence rather than feeling like four disjoint apps.
  3. **Safety Without Ambiguity:** Precautionary screening states use unmistakable semantic surfaces (forest green, clinical amber, high-visibility crimson) paired with explicit iconography and copy.
  4. **Functional Visuals Only:** Every inline SVG directly illustrates knee anatomy, joint alignment cues, or logged rehabilitation sessions.
- **Color Philosophy:** Built on warm clinical alabaster (`#F7F9FA`) and pure white cards (`#FFFFFF`) to reduce eye fatigue for patients reading health guidance. Deep Clinical Teal (`#0F5C63`) anchors primary navigation and clinical trust, while restrained muted pillar hues (Sage `#1E6F5C`, Teal `#0F5C63`, Slate Cobalt `#26537C`, Warm Ochre `#8A5A2B`) differentiate the four areas gently.
- **Layout Paradigm:** Editorial clinical workspace — asymmetric top summary band (status + primary action) paired with a structured 2x2 four-pillar navigation system, persistent top bar with unobtrusive Demo Mode toggle, and single-column readable measure (`max-w-3xl` / `max-w-5xl`) on educational and safety-gate views so patients never scan dense walls of text.
- **Signature Elements:**
  1. **Precision Joint-Arc Brand Mark:** Minimal geometric emblem depicting the femur-patella-tibia articulation inside a calm clinical ring.
  2. **Technical Linework SVG Diagrams:** Uniform 1.75px stroke weight clinical illustrations with teal alignment vectors and soft neutral bone/cartilage fills.
  3. **Left-Accent Clinical Callout Rails:** 3px semantic left borders for educational disclaimers, clinician-prescribed boundaries, and safety outcomes.
- **Interaction Philosophy:** Deliberate, low-friction, zero forced onboarding. Every card and control gives clear immediate feedback; high-stakes safety actions (Pause acknowledgement, Clinician contact confirmation, Urgent lock) require explicit intentional steps and never allow accidental bypass.
- **Animation:** Subtle, utilitarian transitions (`150ms ease-out` color and border shifts only); no decorative bounce, parallax, or pulsing AI effects. Respects `prefers-reduced-motion`.
- **Typography System:** `Plus Jakarta Sans` for crisp, approachable headings and navigation; `Inter` for clean high-legibility body paragraphs and checklists; `JetBrains Mono` for safety-outcome codes, timestamps, and step indices. Supports an Accessibility "Large Reading Text" toggle.
- **Brand Essence:** KNEURA is a human-centred knee-health companion that unites injury prevention, transparent movement intelligence, structured recovery education, and accessible care guidance without replacing clinicians. Adjectives: *Calm, Credible, Human-Centred*.
- **Brand Voice:** Plain, reassuring, evidence-respecting, and honest about boundaries.
  - Example 1: *"Protect. Understand. Recover. Four connected ways to support knee health alongside professional care."*
  - Example 2: *"Educational demonstrations only — always follow the plan approved by your physiotherapist."*
- **Wordmark & Logo:** Geometric knee-joint articulation emblem paired with uppercase `KNEURA` tracked at `0.08em` in Deep Clinical Teal (`#0F5C63`).
- **Signature Brand Color:** **Deep Clinical Teal** (`#0F5C63`).
