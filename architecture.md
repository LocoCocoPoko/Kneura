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

- **Design Movement:** Mobbin-inspired minimalist product design, with compact functional headers and an editorial clinical reading experience rather than a marketing dashboard.
- **Core Principles:** White canvas and generous whitespace; one consistent hairline hierarchy; equal four-pillar navigation; explicit safety and sample-data boundaries without decorative visual noise.
- **Color Philosophy:** `#FFFFFF` primary canvas, `#F9FAFB` / `#F3F4F6` neutral surfaces, `#111827` ink, `#6B7280` muted labels, `#E5E7EB` 1px dividers. Clinical teal `#0F766E` is reserved for primary actions and active states. Warning meaning remains explicit in text and icons; broad tinted panels and multicolored pillar badges are removed.
- **Layout Paradigm:** A 56px sticky single-row header with compact wordmark, single-line centered desktop navigation, segmented EN/Malayalam and Demo controls, and an optional compact demo-stage sub-bar. The homepage has a concise title, one subtitle, current safety status, one primary action, a uniform 2×2 interactive pillar grid, and divider-led guide lists. Sub-pages use left-aligned headings, responsive content grids, and open sections separated by hairlines.
- **Shared Presentation Layer:** `src/app/globals.css` owns surface and typography tokens and reusable page, section, neutral-strip, button, segmented-control, and metric classes. Components own their semantic layout and retain all state, actions, and localization calls. No blanket overrides of media geometry or hidden controls.
- **Signature Elements:** Small monochrome knee-joint wordmark, functional anatomy/exercise SVG illustrations, compact segmented controls, and tabular live/recovery numbers.
- **Interaction Philosophy:** Zero forced onboarding; quiet hover and clear keyboard focus. All camera, sample video, calibration, safety screening, Recovery logging, language, large-text, and voice/read-along controls remain available. Safety acknowledgement, clinician confirmation, and non-bypassable urgent locks are unchanged.
- **Animation:** Short color and border transitions only, with reduced-motion support. No decorative effects or artificial AI activity.
- **Typography System:** `Inter` for headings, navigation, and readable body text; restrained `JetBrains Mono` and tabular numerals for clocks, angles, repetitions, and charts. Malayalam labels wrap naturally in content but not in desktop navigation; large-text mode remains supported.
- **Brand Essence:** A calm, precise, human-centred knee-health workspace complementing professional clinical care.
- **Brand Voice:** Concise, plain-language, and honest. "Protect. Understand. Recover." and "Educational demonstrations only — follow your clinician-approved plan."
- **Wordmark & Logo:** Small outlined joint emblem paired with uppercase KNEURA in primary ink; existing platform branding metadata is retained.
- **Protected Functional Boundary:** This redesign does not modify `src/lib/pose/*`, `src/lib/safety.ts`, `src/lib/storage/*`, `src/lib/speech/*`, or `src/locales/*`. MediaPipe inference/rendering, safety rules, storage isolation, speech fallbacks, and locale data remain intact.
