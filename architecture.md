# KNEURA — Architecture & Design

## 1. System Overview

**KNEURA** (*Knee Neural Understanding & Rehabilitation Assistant* — *Protect. Understand. Recover.*) is built as a Next.js App Router web application using TypeScript and Tailwind CSS. Phase 1 establishes the clinical-minimal foundation across all four equal pillars — **Prevention**, **Movement Analysis**, **Recovery**, and **Accessibility** — with strict clinical safety guardrails and clean extensibility for Phase 2 (browser-based sit-to-stand pose analysis) and Phase 3 (multilingual voice guidance).

## 2. Technical Stack & Runtime

- **Framework:** Next.js 15 (App Router) with static export (`output: "export"`, `trailingSlash: true`) so every page pre-renders cleanly to `out/` with `out/index.html` while running live on port 3000 via `next dev` in Preview. Development uses `.next-dev` and production builds use `.next`, preventing concurrent Preview and build processes from overwriting each other's artifacts.
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss`.
- **Icons & Visuals:** `lucide-react` for crisp clinical UI iconography; the shared `InjuryDiagram` component renders three locally bundled Wikimedia Commons medical PNGs with visible creator, source, exact license/public-domain status, and change credit. Exercise demonstrations, the biomechanical hero, and progress visualizations retain their existing SVGs. No external runtime image URLs.
- **Interactive 3D Anatomy:** Plain `three` (Three.js, avoiding React 19 `@react-three/fiber` peer conflicts) powers `src/components/injuries/InteractiveKnee3D.tsx` and `src/components/injuries/kneeSceneBuilder.ts`, driven by structured anatomy & pain-localization metadata in `src/data/knee-anatomy.ts`. Renders a 360° rotatable procedural 3D knee joint assembly on a `#0F172A` clinical viewport with unified Pointer Events (touch/mouse drag + tap raycasting), four camera presets, warm amber/coral selection highlighting, soft translucency for anterior tissues when inspecting deep cruciates/meniscus, and clean WebGL fallback & disposal.
- **Injury Image Pipeline:** `src/data/injury-images.json` is the single source of image paths, attribution, dimensions, download URLs, and SHA-256 hashes. `scripts/prepare-injury-images.mjs` runs during `pnpm build`, validates bundled PNGs, restores only missing originals with `curl`, and writes offline attribution to `public/images/injuries/SOURCES.txt`. `next/image` is unoptimized for static export. The `/injuries` index and detail pages use a responsive white, rounded `h-72 sm:h-80 max-w-2xl mx-auto w-full` frame with a `h-full w-full object-contain p-3` image; homepage injury previews retain compact `h-44`/`p-2` frames. Originals are not cropped, edited, or relicensed; the ACL illustration retains CC BY-SA 4.0, the anterior knee illustration CC BY 3.0, and Gray's Anatomy plate 349 is public domain.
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
    │   ├── diagrams/              # Attributed local injury images & inline SVG exercise diagrams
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

- **Design Movement:** Atmospheric sports-health product design: an immersive sky-and-horizon hero balanced by the precision and legibility of a minimalist clinical interface.
- **Core Principles:** Full-bleed blue canvas above sky-mist content; light glass telemetry and elevated educational surfaces; equal four-pillar navigation; honest safety, illustrative-angle, and real/sample-data boundaries.
- **Color Philosophy:** `#DCE7F8` global canvas supersedes the earlier pure white outer page. Hero sky transitions from `#0A56C2` through `#2B7DE9` to `#7FB3F5`, with golden-amber horizon glow. White/cyan illustration and soft-white typography float above the sky. Content cards are white/95 with subtle blue borders and shadows; `#111827` ink and readable muted labels remain. Clinical teal `#0F766E` continues to identify interior primary actions and active states. Colorful pillar badges distinguish the four equal entry points without encoding clinical status.
- **Layout Paradigm:** A 56px sticky single-row header with compact wordmark, single-line centered desktop navigation, segmented EN/Malayalam and Demo controls, and an optional compact demo-stage sub-bar. Homepage navigation is white translucent glass over a seamless full-width hero. The hero uses editorial copy at left, a geometric knee-joint diagram centrally, and two frosted HUD cards at right; narrow screens stack naturally. The existing “MOVEMENT, ILLUSTRATED · NOT LIVE ANALYSIS” caption and Malayalam equivalent remain unchanged. A safety/latest-session strip and elevated pillar and diagram-preview cards remain on sky-mist below. Interior routes retain left-aligned readable content and clear light navigation.
- **Mobile-First Navigation & Scannability:** On viewports below `768px`, the top header stays on a single compact row without horizontal overflow while a fixed `md:hidden` bottom navigation bar (`bg-white/95 backdrop-blur-md border-t border-slate-200 z-40`) gives thumb-friendly access to Home, 3D Injuries, Safety, Movement, and Recovery (with `pb-20 md:pb-0` on `<main>` and `<footer>`). Injury Detail (`/injuries/[slug]`) and Prevention (`/prevention`) wrap sections in elevated white cards with bold-lead-in 1-line takeaways and pathway micro-cards across English and Malayalam (`assessmentTakeaways` and `pathways` on `InjuryLocaleEntry`). `/accessibility` omits the redundant Active Language Selection block (served by the global header switcher) and spotlights Readable Text Comfort, `₹0` On-Device Device & Cost Accessibility, and Plain-Language Knee Glossary cards. `/movement-analysis` provides 44px+ touch buttons, a mobile video HUD for live knee angle & reps, and Front/Rear (`facingMode`) camera switching.
- **Shared Presentation Layer:** `src/app/globals.css` owns surface and typography tokens and reusable page, section, neutral-strip, button, segmented-control, and metric classes. Components own their semantic layout and retain all state, actions, and localization calls. No blanket overrides of media geometry or hidden controls.
- **Targeted Interior Surfaces:** Desktop navigation pills use an 8px gap with 24px separation between header groups at laptop widths. Malayalam desktop labels use 11px type and compact px-2 padding; English keeps its existing text-xs styling. All five Prevention modules retain their educational content and use locally stored JPEG photos in `public/images/prevention/`; responsive cards place rounded-xl, bordered, shadowed `object-cover` photo frames to the right on desktop and above text on narrow screens. Static export references only those bundled local assets, not remote runtime images. Movement Analysis retains its slate rounded-full mode track with teal active/clean inactive pills, and white rounded-2xl live metric cards. Only presentation changes: callbacks, inference, media geometry, safety conditions, and locale references are unchanged.
- **Prevention Photo Assets:** All five JPEGs are committed locally. `scripts/prevention-photo-sources.json` records stable original download URLs; a linked `public/images/prevention/ATTRIBUTION.md` records source pages, photographers, and licenses. `pnpm build` first runs `scripts/prepare-prevention-images.mjs`, which validates the existing bundled JPEGs without a network request and uses `curl` only if a required photo is missing. Every photo is copied into `out/images/prevention/` by static export, with no remote runtime image URLs.
- **Footer:** Deep slate-navy #0F172A with slate-300/400 typography, the existing light KNEURA mark, responsive two-column brand/quick-link spacing, and a thin-divider muted translation disclaimer line. All footer destinations and translated copy remain unchanged.
- **Signature Elements:** Light/dark knee-joint wordmark; smooth white/cyan anatomical femur and tibia vectors meeting at a glowing cyan/amber target node, framed by clean circular protractor rings and an illustrative 92° → 168° arc; frosted telemetry cards; miniature existing anatomy/exercise SVG previews; compact segmented controls and tabular live/recovery numbers. No full-body robot silhouette. The angle is illustrative, not a measurement or prescription. Adherence count and completed/partial pill bars derive only from the selected real or demo records, with explicit source labeling and no invented target or percentage.
- **Interaction Philosophy:** Zero forced onboarding; quiet hover and clear keyboard focus. All camera, sample video, calibration, safety screening, Recovery logging, language, large-text, and voice/read-along controls remain available. Safety acknowledgement, clinician confirmation, and non-bypassable urgent locks are unchanged.
- **Animation:** Short color, border, and gentle hover transitions only, with reduced-motion support. SVG joint glows are static and never imply live AI activity.
- **Typography System:** `Inter` for headings, navigation, and readable body text; restrained `JetBrains Mono` and tabular numerals for clocks, angles, repetitions, and charts. Malayalam labels wrap naturally in content but not in desktop navigation; large-text mode remains supported.
- **Brand Essence:** A calm, precise, human-centred knee-health workspace complementing professional clinical care.
- **Brand Voice:** Concise, plain-language, and honest. "Protect. Understand. Recover." and "Educational demonstrations only — follow your clinician-approved plan."
- **Wordmark & Logo:** Small outlined joint emblem paired with uppercase KNEURA, white on the blue hero and primary ink on interior navigation; existing platform branding metadata is retained. Ownable sky blue `#0A56C2` is the signature homepage brand color.
- **Protected Functional Boundary:** MediaPipe pose inference (`src/lib/pose/*`), Safety Gate rules (`src/lib/safety.ts`), storage isolation (`src/lib/storage/*`), and voice/read-along fallbacks (`src/lib/speech/*`) remain untouched. Locale copy updates in `src/locales/en-IN.ts` and `src/locales/ml-IN.ts` strictly condense injury readability while preserving English and Malayalam parity.
