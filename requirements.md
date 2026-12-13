# KNEURA — Prompt 1 Requirements

## 1. Product Identity
- **Name:** KNEURA (Knee Neural Understanding & Rehabilitation Assistant)
- **Tagline:** Protect. Understand. Recover.
- **Four Equal Pillars:** Prevention, Movement Analysis (Intelligence), Recovery, Accessibility.
- **Positioning:** Practical, human-centred assistive knee-health platform complementing professional clinical care. Must not be framed solely as physiotherapy or financial accessibility.
- **Homepage Label:** Use “Unified Care Platform” (with a Malayalam equivalent) beside the four-pillar heading, not an implementation-phase completion label.
- **Laptop Navigation:** At 1280px–1366px viewport widths, keep all desktop navigation links, including Accessibility, fully visible without clipping or a horizontal navigation scrollbar; retain existing language and safety controls.

### Visual Presentation
- Use an immersive atmospheric sports-health interface. The global body and AppShell canvas is sky-mist blue #DCE7F8, superseding the earlier pure-white outer canvas. Retain precise #111827 ink, readable muted labels, 1px borders, and clinical teal #0F766E for interior primary actions and active states.
- Keep a 56px sticky single-row header with compact wordmark, single-line desktop navigation, segmented language and Demo controls. On the homepage it is translucent white glass over the blue hero, with white brand and links; interior routes retain clear light-surface navigation. Preserve the compact demo-stage sub-bar and reset action when sample mode is enabled.
- On mobile (< 768px), keep the top header compact on one non-overflowing row (KNEURA logo, EN | മലയാളം pill, Demo toggle, menu button) and provide a sticky thumb-friendly bottom navigation bar (`md:hidden`) for Home, 3D Injuries, Safety, Movement, and Recovery with bottom spacing (`pb-20 md:pb-0`) so page content and footer never hide beneath it.
- Homepage: full-width sky gradient (#0A56C2 → #2B7DE9 → #7FB3F5) extending behind navigation, warm golden-amber horizon glow, bold white “Protect. Understand. Recover.” editorial headline, soft-white subtitle, frosted safety/movement CTA, and a high-craft inline geometric knee-joint diagram: circular protractor rings, two smooth anatomical femur/tibia segments, a glowing cyan/amber joint target, and a crisp illustrative 92° → 168° arc indicator. No full-body robot/runner silhouette. Keep the “MOVEMENT, ILLUSTRATED · NOT LIVE ANALYSIS” caption and its Malayalam equivalent intact.
- Show two frosted telemetry cards: “Knee Angle Range” with 92° → 168° clearly labeled illustrative, not live or a recommended range; “Session Adherence” with the actual logged count and a pill chart derived from the currently selected real or demo session records. Never mix real and sample records or invent adherence targets.
- Below the hero keep the #DCE7F8 canvas and present the Four Connected Pillars, Knee Injury Guides, and Exercise Guidance Library as elevated white/95 cards with subtle blue borders and shadows, colorful icon badges, and compact existing InjuryDiagram / ExerciseDiagram previews. Retain every educational and exercise link, current safety status, and latest-session summary.
- Throughout prevention, movement analysis, injury guides, exercises, safety screening, recovery, and accessibility keep readable typography, tabular numerals for metrics, and legible neutral disclaimer/sample-data strips. Retain urgent warning prominence and all locks.
- Separate desktop navigation items by gap-2 (8px) so active pill backgrounds cannot merge with adjacent links. Use a 24px header-row gap at laptop widths to clearly separate KNEURA from navigation, and 11px desktop nav text with px-2 only in Malayalam mode. Retain laptop fit, single-line labels, and all language, safety, and Demo controls.
- Pair all five Prevention sections with real athletic and knee-mobility photos stored locally under `public/images/prevention/` so Preview, static export, and offline use do not depend on external image hosts. Use `warmup.jpg` for an athlete stretching or doing dynamic warm-ups; `strength.jpg` for bodyweight squats or lower-body strength; `balance.jpg` for single-leg balance or lunges; `football.jpg` for football cleats on turf or warm-up drills; and `recovery-pacing.jpg` for an athlete resting/hydrating after training. Frame each right-side desktop / above-content mobile photo in a rounded-xl, overflow-hidden, border, shadow-sm panel with `w-full h-44 object-cover`. Preserve all existing educational text, practical notes, and related exercise links.
- Source Prevention photography from Wikimedia Commons or Unsplash, retain license and photographer credits, and bundle the photos in the project. During build validate the local images, using `curl` only to restore any missing files so intact bundled-image builds remain offline-capable. Verify all five JPEGs are present and load cleanly in `out/`.
- Give the shared footer a distinct deep slate-navy #0F172A surface with muted slate text, a subtle existing KNEURA brand mark, a responsive two-column brand/quick-link layout, and a separately divided muted disclaimer line. Reuse the existing translated labels, tagline, and translation disclaimer.
- In Movement Analysis, use a rounded-full inline-flex segmented input-mode control with a slate-200/80 track, p-1, gap-1, a teal/white shadow-sm active pill, and clean slate inactive pill. Preserve existing tab semantics, mode handlers, and English/Malayalam label references.
- Give Repetitions, Session Duration, Current Movement State, and Live Joint Angles separate elevated white cards with slate-200/90 borders, rounded-2xl, p-5, shadow-sm, and subtle tinted icon badges. Preserve all real live values, state labels, MediaPipe overlays, session controls, and safety locks.
- On mobile (< 768px) in Movement Analysis, stack the camera/sample video canvas, floating mobile knee-angle/rep HUD badge, and telemetry cards cleanly with 44px+ touch buttons and a Front/Rear (`facingMode`) camera switch button.
- This is presentation-only. Do not alter src/lib/pose/*, src/lib/safety.ts, src/lib/storage/*, src/lib/speech/*, or src/locales/*. Preserve every route, MediaPipe video/canvas overlay, camera/sample/calibration control, safety action, Recovery chart/log, and English/Malayalam voice/read-along fallback.
- Validate with pnpm typecheck, pnpm lint, and pnpm build with zero errors before delivery.

## 2. Core Functional Requirements

### A. Unified Four-Pillar Dashboard (`/`)
- Four clearly distinguishable, cohesive sections with meaningful descriptions and working navigation:
  1. **Prevention (`/prevention`):** Knee warm-ups, strengthening & mobility, stability & balance, sport-specific preparation (especially recreational football), injury-prevention education.
  2. **Movement Analysis (`/movement-analysis`):** Introduces camera-based movement analysis, provides clear entry point to upcoming Sit-to-Stand analysis (Prompt 2), states explicitly that automated analysis is limited to supported movements. No fake AI or pose estimation in Prompt 1.
  3. **Recovery (`/recovery`):** Entry points to injury education, exercise guidance, rehabilitation session tracking, and progress history.
  4. **Accessibility (`/accessibility`):** Language selection placeholder, plain-language medical information, voice guidance entry point (upcoming Prompt 3), and affordable rehabilitation resource information.

### B. Injury Education (`/injuries`, `/injuries/[slug]`)
- Dedicated pages for:
  1. Patellar Dislocation (`patellar-dislocation`)
  2. ACL Injuries (`acl-injuries`)
  3. Meniscus Tears (`meniscus-tears`)
- Each page includes: a properly licensed Wikimedia Commons medical anatomy illustration, what the injury generally means, basic anatomy & explanation, commonly reported symptoms, why professional assessment matters, general treatment & rehabilitation pathways, and questions to ask a healthcare professional.
- Replace the three custom injury SVGs consistently on the injury index, every injury detail page, and homepage injury previews with locally bundled originals in `public/images/injuries/`: `patellar-dislocation.png` (anterior knee/patella), `acl-injury.png` (ACL/PCL), and `meniscus-tear.png` (superior tibial plateau with both menisci).
- On `/injuries` and `/injuries/[slug]`, use responsive white image frames sized `h-72 sm:h-80 max-w-2xl mx-auto w-full` and render each image with `h-full w-full object-contain p-3` so labels remain uncropped and easy to read. Keep homepage injury previews compact at `h-44` with `p-2`. Show visible creator, Wikimedia Commons source link, exact license/public-domain status, and change status in each caption; also bundle a plain-text source record for offline attribution.
- Build preparation validates bundled originals and downloads only missing files using `curl`; existing bundled images must not require network access. Run typecheck, lint, and static build; confirm all three images decode and render from `out/`. Captions must accurately describe normal anatomy rather than implying the images show a tear or dislocation.
- Clearly labelled as educational. Concise, plain language.
- Present Injury Detail (`/injuries/[slug]`) and Prevention (`/prevention`) sections inside crisp elevated white cards (`bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm`) with short, punchy bold-lead-in 1-line bullet takeaways and pathway micro-cards in both English and Malayalam.
- Streamline `/accessibility` by removing the redundant Active Language Selection card (covered by the permanent top-header EN | മലയാളം toggle) and spotlighting Readable Text Comfort (Large reading text mode), Device & Cost Accessibility (₹0 on-device architecture), and the Plain-Language Knee Glossary.
- Include an Interactive 3D Knee Joint & Pain-Pinpointing Explorer (`InteractiveKnee3D`) on `/injuries` and `/injuries/[slug]` built with plain Three.js (`three`) in a client-side React `<canvas>` wrapper: 360° mouse and mobile touch-drag rotation, Front / Side / Back-Cruciate / Reset View camera presets, clickable/tappable 3D raycasting + quick-select pills for all nine structures (Femur, Tibia, Fibula, Patella, Quadriceps & Patellar Tendon, ACL, PCL, MCL & LCL, and Medial & Lateral Meniscus), warm amber/coral highlight (`#F59E0B` / `#EF4444`), scannable Pain Pinpoint Card with plain-language role, typical pain feel, explicit non-diagnostic disclaimer, and automatic pre-selection of Patella, ACL, or Meniscus on `/injuries/patellar-dislocation`, `/injuries/acl-injuries`, and `/injuries/meniscus-tears`.
- **Strict Prohibitions:** Never diagnose, never infer an injury from symptoms, never recommend individual treatment, never tell users to avoid MRI/surgery/care, never present material as an individual medical prescription.

### C. Exercise Guidance Library (`/exercises`, `/exercises/[slug]`)
- Dedicated pages for:
  1. Sit-to-Stand (`sit-to-stand`)
  2. Heel Raises (`heel-raises`)
  3. Mini Squats (`mini-squats`)
- Each page includes: name, general knee-health/rehabilitation purpose, custom inline SVG demonstration area, step-by-step instructions, common observable technique mistakes, basic safety reminders, and clear distinction between general educational exercises and clinician-prescribed rehabilitation.
- **Mandatory Verbatim Disclaimer:**
  > "These demonstrations are educational. Follow exercises and repetitions prescribed or approved by your healthcare professional. An exercise being available in KNEURA does not mean it is appropriate for every knee condition."
- **Strict Prohibition:** Do not independently prescribe sets, repetitions, progression, or recovery timelines.

### D. Three-Outcome Safety Screening Gate (`/safety-screen` + pre-session flow)
- Appears before starting any exercise session.
- **Strict Priority Order:** `URGENT MEDICAL ASSESSMENT` > `PAUSE` > `CONTINUE`.
- **1. CONTINUE** (no urgent or pause symptoms selected):
  - Verbatim message: `"No concerning symptoms were selected. You may continue with your clinician-approved exercise plan. This screening cannot confirm that exercising is medically safe."`
  - Permits starting the clinician-approved exercise session and logging completion.
- **2. PAUSE** (no urgent symptoms, >=1 pause-level symptom selected):
  - Verbatim message: `"Stop for today. Please contact your physiotherapist before your next session."`
  - Blocks the exercise session; requires explicit acknowledgement of the warning AND explicit confirmation of contacting the treating clinician before accessing the next session.
- **3. URGENT MEDICAL ASSESSMENT** (>=1 urgent warning sign selected):
  - Must include all six warning signs:
    1. Inability to bear weight
    2. Locked knee
    3. Rapid or significant knee swelling
    4. Calf pain accompanied by swelling or warmth
    5. Fever with a hot, swollen knee
    6. New numbness or loss of sensation
  - Verbatim prominent instruction: `"Stop exercising and seek urgent medical assessment."`
  - Immediately prevents session start, lists selected warning signs, provides **no exercise override**, and preserves urgent status for the current user session across refreshes.
- Precautionary disclaimer clearly notes this is not a diagnosis, validated triage system, or substitute for professional medical advice and requires qualified clinical review before real-world clinical use.

### E. Quick Demo Mode
- Subtle toggle in the application header; zero forced onboarding; no accounts.
- Enables instant pitch navigation to Dashboard, Injury Education, Exercise Library, Movement Analysis, Recovery, and Accessibility (plus Prevention).
- Provides clearly labelled, isolated sample demonstration data with an obvious reset control.
- **Safety Isolation Invariant:** Must NOT override an urgent safety warning on a real user session or bypass the safety gate when starting an actual exercise session. Includes a separate clearly labelled sample scenario sandbox for demonstrating screening outcomes.

### F. Persistence & Storage Abstraction
- Typed, versioned `localStorage` persistence (`kneura.state.v1`) via reusable `StorageAdapter` interface (`read`, `write`, `update`, `reset`).
- Persists Quick Demo Mode setting, safety-screen state, selected navigation section, exercise session records, and basic user preferences.
- Safe during SSR (never touches `localStorage` on server), recovers gracefully from missing or corrupted values, avoids storing unnecessary sensitive medical data, and isolates demo data from real user data.
