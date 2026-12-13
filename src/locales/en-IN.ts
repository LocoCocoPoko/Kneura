import {
  CONTINUE_MESSAGE,
  EXERCISE_DISCLAIMER,
  PAUSE_MESSAGE,
  URGENT_MESSAGE,
} from "@/lib/safety";
import type { LocaleDictionary } from "./types";

export const enIN: LocaleDictionary = {
  code: "en-IN",
  nativeName: "English (India)",
  shortLabel: "EN",
  translationDisclaimer:
    "English and Malayalam text resources are curated for plain-language educational clarity and have not undergone formal clinical or medical translation review.",
  nav: {
    dashboard: "Dashboard",
    prevention: "Prevention",
    movementAnalysis: "Movement Analysis",
    injuryEducation: "Injury Education",
    exercises: "Exercises",
    recovery: "Recovery",
    accessibility: "Accessibility",
    safetyGate: "Safety Gate",
    urgentNotice: "Urgent Notice",
    demo: "Demo",
    resetDemoData: "Reset Demo Data",
    demoDataReset: "Demo data reset",
    quickDemoBadge: "Quick Demo Mode",
    isolatedSampleActive: "Isolated sample data active:",
    urgentBannerText:
      "Real session safety lock active: Stop exercising and seek urgent medical assessment.",
    urgentBannerDemoNote: " Quick Demo Mode does not override this restriction.",
    viewWarningDetails: "View Warning Details",
  },
  dashboard: {
    badge: "Knee Neural Understanding & Rehabilitation Assistant",
    tagline: "Protect. Understand. Recover.",
    intro:
      "KNEURA brings together knee injury prevention, local browser movement analysis, plain-language recovery education, and accessible guidance in one calm workspace built to complement professional clinical care.",
    ctaSafety: "Start Safety-Screened Session",
    ctaInjuries: "Injury Education",
    ctaExercises: "Exercise Library",
    safetyStatusLabel: "Pre-Session Safety Status",
    loggedSessionsLabel: "Logged Sessions",
    sampleDemoBadge: "Sample Demo Data",
    sessionsSingular: "session",
    sessionsPlural: "sessions",
    latestPrefix: "Latest:",
    emptySessionsHint: "Complete a safety screen to log your clinician-approved session.",
    fourPillarsHeading: "Four Connected Pillars of Knee Health",
    fourPillarsSub:
      "Every area of KNEURA connects directly to your safety screen, education guides, and clinician-aligned recovery routine.",
    phaseTag: "Unified Care Platform",
    injuryGuidesKicker: "Educational Resource",
    injuryGuidesTitle: "Knee Injury Guides",
    viewAllGuides: "View all guides",
    exerciseLibraryKicker: "Educational Demonstrations",
    exerciseLibraryTitle: "Exercise Guidance Library",
    viewAllExercises: "View all exercises",
    cvBadge: "Live CV Analysis",
    pillars: {
      prevention: {
        title: "Prevention",
        subtitle: "Warm-ups, Strength & Sport Prep",
        description:
          "Build protective knee habits through structured warm-up readiness, controlled landing mechanics, and practical load-awareness guidance.",
        highlights: [
          "Warm-up and neuromuscular readiness checklists",
          "Knee-over-toe alignment awareness for everyday sport",
          "Load pacing reminders to avoid sudden volume spikes",
        ],
        ctaLabel: "Explore Prevention",
      },
      "movement-analysis": {
        title: "Movement Analysis",
        subtitle: "Browser MediaPipe Intelligence",
        description:
          "Transparent, 100% browser-based MediaPipe Sit-to-Stand pose tracking with live skeleton overlay, joint-angle observation, and a stage-safe sample video demo.",
        highlights: [
          "Real-time MediaPipe Pose Landmarker (no video upload)",
          "5-state Sit-to-Stand repetition counter & angle cues",
          "Stage-safe Sample Video Demo Mode for instant testing",
        ],
        ctaLabel: "Open Movement Analysis",
      },
      recovery: {
        title: "Recovery",
        subtitle: "Education, Safety & Tracking",
        description:
          "Plain-language injury guides, safety-gated exercise logging, self-reported pain & mobility notes, and responsive progress charts.",
        highlights: [
          "Patellar dislocation, ACL, and meniscus education guides",
          "Exercise completion, subjective pain (0–10), and mobility logs",
          "Illustrative recreational footballer recovery scenario",
        ],
        ctaLabel: "Open Recovery Hub",
      },
      accessibility: {
        title: "Accessibility",
        subtitle: "English, Malayalam & Voice",
        description:
          "Bilingual English and Malayalam guidance, Web Speech voice playback, Visual Read-Along fallback, and affordable home resources.",
        highlights: [
          "Global English (en-IN) / Malayalam (ml-IN) language toggle",
          "Web Speech API voice cues + Visual Read-Along Mode",
          "Plain-language knee glossary & low-cost home tips",
        ],
        ctaLabel: "Open Accessibility Hub",
      },
    },
  },
  safety: {
    pageTitle: "Pre-Session Safety Screening Gate",
    pageSubtitle:
      "Check for urgent or pause-level symptoms before beginning any clinician-approved knee exercise.",
    precautionaryNotice:
      "This screening is a precautionary educational check, not a medical diagnosis. When in doubt, consult a qualified doctor or physiotherapist.",
    urgentSectionTitle: "Step 1 — Urgent Medical Warning Signs",
    urgentSectionSubtitle:
      "Select any symptom that applies right now. Any single selection requires stopping exercise immediately.",
    pauseSectionTitle: "Step 2 — Pause & Check-In Symptoms",
    pauseSectionSubtitle:
      "Select any symptom that suggests pausing today and checking in with your physiotherapist.",
    evaluateButton: "Evaluate Safety Status",
    urgentHeading: "URGENT MEDICAL ASSESSMENT",
    urgentMessage: URGENT_MESSAGE,
    pauseHeading: "PAUSE EXERCISE",
    pauseMessage: PAUSE_MESSAGE,
    continueHeading: "CONTINUE WITH APPROVED PLAN",
    continueMessage: CONTINUE_MESSAGE,
    acknowledgePauseButton: "I Acknowledge This Pause Warning",
    confirmClinicianButton: "Confirm I Have Contacted My Physiotherapist / Doctor",
    urgentItems: {
      "patella-dislocated": {
        label: "Suspected kneecap dislocation or visible joint deformity",
        detail: "The kneecap appears out of place or the knee looks visibly misshapen.",
      },
      "cannot-bear-weight": {
        label: "Inability to bear weight on the leg",
        detail: "You cannot stand or put weight through the affected leg.",
      },
      "acute-swelling": {
        label: "Rapid or severe knee swelling",
        detail: "Marked swelling appearing quickly after an injury or sudden flare-up.",
      },
      "mechanical-locking": {
        label: "Knee locking or stuck in one position",
        detail: "The joint physically catches or cannot straighten/bend normally.",
      },
      "severe-pain": {
        label: "Severe, sharp, or rapidly worsening knee pain",
        detail: "Intense pain at rest or with minimal movement.",
      },
      "numbness-circulation": {
        label: "Numbness, tingling, cold foot, or colour change below the knee",
        detail: "Possible nerve or circulation warning sign requiring urgent medical review.",
      },
    },
    pauseItems: {
      "mild-swelling": {
        label: "Mild new swelling or warmth around the knee",
        detail: "Noticeable puffiness or extra warmth compared to your usual baseline.",
      },
      "increasing-pain": {
        label: "Pain that increased after your last exercise session",
        detail: "Soreness or ache that lingered or worsened after recent activity.",
      },
      "instability-feeling": {
        label: "Mild feeling of knee unsteadiness or apprehension",
        detail: "Feeling unsure about trusting the knee during everyday steps.",
      },
      "unusual-fatigue": {
        label: "Unusual muscle fatigue or stiffness today",
        detail: "Feeling too tired to control movement smoothly.",
      },
    },
    voiceTitle: "Listen to Safety Guidance",
  },
  movement: {
    pillarBadge: "Pillar 02 — Intelligence & Movement Analysis",
    pageTitle: "Live Sit-to-Stand Movement Analysis",
    pageSubtitle:
      "Real-time, local browser pose estimation powered by MediaPipe Pose Landmarker. Observe side-on hip, knee, and ankle angles, track Sit-to-Stand repetitions through a calibrated state machine, or verify the exact same pipeline using Sample Video Demo Mode without webcam permission.",
    noticeTitle: "Experimental & Educational Movement Notice",
    noticeBody:
      "Movement feedback is experimental and educational. It does not diagnose injuries, assess ligament stability or replace professional supervision. Only perform exercises that have been approved for you.",
    positioningInstruction:
      "Position your camera side-on. Ensure your entire body, including your hip, knee and ankle, is visible.",
    liveCameraMode: "LIVE CAMERA MODE",
    sampleVideoMode: "SAMPLE VIDEO DEMO MODE",
    startSession: "Start Session",
    resumeSession: "Resume Session",
    pauseSession: "Pause Session",
    stopSession: "Stop Session",
    resetSession: "Reset Session",
    replaySample: "Replay Sample",
    loadLocalVideo: "Load Local Video File",
    repetitionsLabel: "Repetitions",
    durationLabel: "Session Duration",
    stateLabel: "Current Movement State",
    jointAnglesLabel: "Detected Joint Angles",
    feedbackLabel: "Observable Movement Feedback",
    saveToRecoveryButton: "Save Session to Recovery Log",
    savedToRecoveryButton: "Saved to Recovery Log",
    localPrivacyNotice:
      "All live camera and sample-video pose inference runs locally inside your browser using bundled MediaPipe WASM and model files. KNEURA does not upload video frames, record raw video, or transmit pose landmarks to any external server.",
  },
  exercisesUi: {
    backToLibrary: "Back to Exercise Library",
    educationalBadge: "Educational Demonstration",
    disclaimerTitle: "Educational Demonstration Disclaimer",
    disclaimerBody: EXERCISE_DISCLAIMER,
    demonstrationHeading: "Movement Demonstration",
    distinctionHeading:
      "General Educational Exercise vs. Clinician-Prescribed Rehabilitation",
    noPrescriptionNote:
      "Note: KNEURA intentionally does not prescribe sets, repetitions, load progression, or recovery timelines.",
    stepsHeading: "Step-by-Step Instructions",
    mistakesHeading: "Common Observable Technique Mistakes",
    safetyRemindersHeading: "Basic Safety Reminders",
    cuePrefix: "Cue:",
    readyHeadingPrefix: "Ready to perform your clinician-approved",
    proceedSafetyGate: "Proceed to Safety Screening Gate",
    notSuitableAllNote:
      "Not every exercise is suitable for every knee condition or stage of recovery. Confirm suitability with your physiotherapist or doctor before starting.",
    voiceSectionTitle: "Voice & Read-Along Exercise Guidance",
  },
  injuriesUi: {
    backToInjuries: "Back to Injury Education",
    educationalBadge: "Educational Resource",
    overviewCalloutTitle: "Educational Overview — Not Individual Medical Advice",
    overviewCalloutBody:
      "This page provides general background information to help you understand medical terms and prepare for clinical discussions. It cannot diagnose your knee or recommend a personal treatment plan.",
    whatItMeansHeading: "What This Injury Generally Means",
    anatomyHeading: "Basic Anatomy & Explanation",
    symptomsHeading: "Commonly Reported Symptoms",
    symptomsNote:
      "Informational overview only — many knee conditions share overlapping symptoms.",
    whyAssessmentHeading: "Why Professional Assessment Matters",
    pathwaysHeading: "General Treatment & Rehabilitation Pathways",
    voiceSectionTitle: "Listen to Injury Education Summary",
    goToRecovery: "Go to Recovery Workspace",
  },
  recovery: {
    pillarBadge: "Pillar 03 — Recovery",
    pageTitle: "Recovery Dashboard & Progress Tracking",
    pageSubtitle:
      "Record clinician-approved exercise completion, subjective pain levels, and everyday mobility observations locally in your browser.",
    personalDataTab: "My Recovery Log",
    sampleDataTab: "Sample Footballer Scenario",
    sampleBannerTitle: "SAMPLE RECOVERY DATA — ILLUSTRATIVE ONLY",
    sampleBannerBody:
      "Illustrative fictional scenario: a recreational footballer logging everyday recovery habits after a patellar dislocation. This demonstrates how the dashboard works — it is not a real patient record or a recommended medical recovery timeline. Your personal log remains strictly separate.",
    resetSampleButton: "Reset Sample Data",
    savedToast: "Saved locally to browser storage",
    adherenceCardTitle: "Exercise Adherence",
    completedSessionsLabel: "completed",
    totalDurationLabel: "Total Logged Time",
    latestPainLabel: "Latest Self-Reported Pain",
    chartSessionsTitle: "Logged Sessions Over Time (Duration / Reps)",
    chartPainTitle: "Self-Reported Pain Trend (0–10)",
    noMedicalScoreNotice:
      "Charts visualise your logged entries over time. KNEURA does not calculate a medical recovery score or claim that charts prove clinical improvement.",
    logExerciseTitle: "Log Exercise Entry",
    exerciseFieldLabel: "Exercise",
    statusFieldLabel: "Status",
    completedOption: "Completed",
    notCompletedOption: "Not Completed",
    durationFieldLabel: "Duration (min)",
    repsFieldLabel: "Repetitions (optional)",
    notesFieldLabel: "Optional notes",
    saveExerciseButton: "Save Exercise Entry",
    exerciseHistoryTitle: "Exercise Completion History",
    emptySessions: "No exercise sessions logged yet.",
    painLogTitle: "Self-Reported Pain Log (0–10)",
    painDisclaimer:
      "Subjective user-reported information only — not a clinical pain assessment.",
    painScoreLabel: "Pain Level (0–10)",
    savePainButton: "Save Pain Entry",
    emptyPain: "No self-reported pain entries yet.",
    mobilityLogTitle: "Mobility & Movement Notes",
    mobilityDisclaimer:
      "Self-entered everyday mobility observations only — not objectively measured clinical range of motion.",
    mobilityNoteLabel: "Mobility observation",
    mobilityPlaceholder: "e.g., Walked 15 min on flat ground comfortably",
    mobilityObservationsLabel: "Additional observations (optional)",
    saveMobilityButton: "Save Mobility Note",
    emptyMobility: "No mobility notes logged yet.",
  },
  accessibility: {
    pillarBadge: "Pillar 04 — Accessibility",
    pageTitle: "Accessible Knee Health, Bilingual Guidance & Voice Support",
    pageSubtitle:
      "Medical terms, language barriers, and cost should not stand in the way of understanding your knee. Switch seamlessly between English and Malayalam with browser voice guidance and Visual Read-Along support.",
    languageCardTitle: "Active Language Selection",
    languageCardDesc:
      "English (en-IN) and Malayalam (ml-IN) are active across KNEURA. Your language preference is saved locally in your browser and persists across page refreshes.",
    activeStatusLabel: "Active",
    plannedStatusLabel: "Planned",
    readableTextTitle: "Readable Text Comfort",
    readableTextDesc:
      "Increase base reading size across KNEURA for easier scanning on mobile or desktop displays.",
    largeTextToggleLabel: "Large reading text mode",
    voiceDemoTitle: "Test Voice & Read-Along Guidance",
    glossaryHeading: "Plain-Language Knee Glossary",
    glossarySub: "Common clinical words translated into clear everyday language.",
    glossaryPlaceholder: "Filter terms...",
    affordableHeading: "Affordable Rehabilitation Resources",
  },
  voice: {
    heading: "Voice & Visual Read-Along Guidance",
    play: "Play",
    pause: "Pause",
    resume: "Resume",
    replay: "Replay",
    stop: "Stop",
    malayalamUnavailableNotice:
      "Malayalam voice guidance is unavailable on this device.",
    englishUnavailableNotice:
      "English voice guidance is unavailable on this device.",
    unsupportedNotice:
      "Browser speech synthesis is unavailable on this device. Use the visual read-along mode below.",
    readAlongModeTitle: "Visual Read-Along Mode",
    readAlongHint:
      "Step through short, readable phrases below while the full text stays visible.",
    previousPhrase: "Previous",
    nextPhrase: "Next",
    restartReadAlong: "Restart",
    phraseCounterLabel: "Phrase",
    voiceMatchedLabel: "Active browser voice:",
    fullTextVisibleLabel: "Complete guidance text (always visible):",
  },
  exercises: {
    "sit-to-stand": {
      name: "Sit-to-Stand",
      shortPurpose:
        "A foundational everyday movement that builds controlled thigh and hip strength using a sturdy chair.",
      setupNotes: "Sturdy, non-rolling chair at a comfortable height on a flat surface.",
      generalContext:
        "Sit-to-Stand mirrors everyday transfers from chairs and benches and is KNEURA's supported movement for live browser-based MediaPipe camera analysis.",
      rehabDistinction:
        "As a general educational demonstration, Sit-to-Stand illustrates basic hip-knee-ankle alignment. In clinician-prescribed rehabilitation, your physiotherapist chooses chair height, hand support, and pacing specific to your knee.",
      steps: [
        "Sit near the front half of a sturdy chair with both feet flat on the floor, roughly hip-width apart.",
        "Keep your chest upright and place your hands across your chest or lightly on your thighs as advised.",
        "Lean your torso gently forward from the hips so your weight shifts over your feet.",
        "Press evenly through both feet to stand smoothly to a comfortable upright position.",
        "Pause briefly at the top, then bend your hips and knees slowly to lower back onto the chair with control.",
      ],
      commonMistakes: [
        {
          mistake: "Dropping quickly onto the chair",
          cue: "Control the lowering phase slowly rather than plopping back onto the seat.",
        },
        {
          mistake: "Knees collapsing inward while rising",
          cue: "Keep your kneecaps tracking smoothly in line with your middle toes.",
        },
        {
          mistake: "Excessive forward torso lunge",
          cue: "Lean gently from the hips while keeping your back long and chest open.",
        },
      ],
      safetyReminders: [
        "Use a stable, non-rolling chair against a wall if needed.",
        "Stop if you feel sharp knee pain, sudden catching, or joint unsteadiness.",
        "Only perform movements approved for your current recovery stage.",
      ],
    },
    "heel-raises": {
      name: "Heel Raises",
      shortPurpose:
        "A gentle calf and ankle-control movement supporting lower-limb stability during walking and standing.",
      setupNotes: "Stand facing a sturdy kitchen counter, table, or chair back for light balance support.",
      generalContext:
        "Strong calf and ankle muscles help absorb everyday ground forces and support steady knee alignment during walking and stairs.",
      rehabDistinction:
        "In general education, Heel Raises demonstrate slow vertical control. In clinician-prescribed rehabilitation, your physiotherapist decides whether double-leg or single-leg support is appropriate for you.",
      steps: [
        "Stand upright with feet hip-width apart and fingertips resting lightly on a sturdy support.",
        "Keep your knees softly straight without forcefully locking them backward.",
        "Slowly lift both heels off the floor, shifting weight evenly across the balls of your feet.",
        "Pause briefly at a comfortable height with ankles steady.",
        "Lower both heels slowly and smoothly back to the floor.",
      ],
      commonMistakes: [
        {
          mistake: "Bouncing rapidly up and down",
          cue: "Use a calm, unhurried pace for both lifting and lowering.",
        },
        {
          mistake: "Rolling outward onto the little toes",
          cue: "Press evenly through the big-toe and second-toe ball of each foot.",
        },
      ],
      safetyReminders: [
        "Keep a sturdy hand support within reach to prevent losing balance.",
        "Stop if you notice sharp pain around the knee, calf, or Achilles tendon.",
        "Follow your clinician's guidance on whether this exercise suits your knee.",
      ],
    },
    "mini-squats": {
      name: "Mini Squats",
      shortPurpose:
        "A shallow, controlled knee-bend movement illustrating smooth tracking and balanced lower-limb loading.",
      setupNotes: "Stand on a flat, non-slip floor near a sturdy counter or chair back for light support.",
      generalContext:
        "Shallow Mini Squats introduce controlled knee bending in a comfortable range without deep joint compression.",
      rehabDistinction:
        "This demonstration is educational only. After patellar dislocation, ACL injury, or meniscus tear, your physiotherapist determines safe bend depth and when squats are appropriate.",
      steps: [
        "Stand tall with feet roughly shoulder-width apart and toes pointing comfortably forward.",
        "Hold lightly onto a sturdy counter or chair back if you prefer extra balance support.",
        "Gently send your hips back and bend your knees a small, comfortable distance.",
        "Keep your heels flat on the floor and kneecaps aligned over your mid-foot.",
        "Press evenly through both feet to return smoothly to standing.",
      ],
      commonMistakes: [
        {
          mistake: "Bending deeper than feels comfortable",
          cue: "Keep the movement shallow and within your clinician-approved comfortable range.",
        },
        {
          mistake: "Heels lifting off the floor",
          cue: "Keep weight evenly spread across your whole foot, including your heels.",
        },
      ],
      safetyReminders: [
        "Never force knee bend depth through sharp pain or grinding.",
        "Stop immediately if the knee feels unstable or gives way.",
        "Confirm with your physiotherapist before adding squats after any knee injury.",
      ],
    },
  },
  injuries: {
    "patellar-dislocation": {
      title: "Patellar Dislocation",
      tagline:
        "When the kneecap slips out of its front groove — and why clinical review matters.",
      overview:
        "The kneecap (patella) shifts completely out of its shallow front thigh-bone groove, usually outward, during sudden twists or sports impacts.",
      anatomyExplanation:
        "Normally the kneecap glides smoothly inside the trochlear groove, guided by the inner MPFL ligament and thigh muscles.",
      commonlyReportedSymptoms: [
        "Sideways slip: Kneecap pops or shifts visibly to the outer side.",
        "Rapid swelling: Joint puffs up quickly right after twisting or impact.",
        "Inner-edge tenderness: Sharp soreness along the inner kneecap border.",
        "Twisting apprehension: Feeling unsure trusting the knee during quick turns.",
      ],
      whyAssessmentMatters:
        "Even after self-relocation, clinical evaluation checks cartilage, ligament support, and safe bracing.",
      assessmentTakeaways: [
        "Cartilage check: Rules out hidden bone or cartilage chips after relocation.",
        "Ligament stability: Evaluates stretched inner stabilising tissues like the MPFL.",
        "Safe early plan: Guides bracing, weight-bearing, and X-ray or MRI decisions.",
      ],
      pathways: [
        {
          heading: "Early Protection",
          description:
            "Confirm alignment, calm swelling, and follow clinician bracing or weight-bearing advice.",
        },
        {
          heading: "Supervised Physiotherapy",
          description:
            "Rebuild comfortable bend, thigh and hip strength, and steady kneecap tracking.",
        },
        {
          heading: "Specialist Review",
          description:
            "Discuss stabilisation options if cartilage fragments or repeated slips occur.",
        },
      ],
    },
    "acl-injuries": {
      title: "ACL Injuries",
      tagline:
        "Plain-language guide to the central stabilising ligament, pivoting control, and care pathways.",
      overview:
        "The Anterior Cruciate Ligament (ACL) stabilises forward shift and twisting inside the knee; tears often follow sudden stops, cuts, or landings.",
      anatomyExplanation:
        "Running diagonally between the femur and tibia, the ACL controls rotational stability whenever you pivot or land.",
      commonlyReportedSymptoms: [
        "Distinct pop: Audible pop or internal snap at the moment of injury.",
        "Fast swelling: Noticeable joint swelling developing within the first few hours.",
        "Giving way: Knee buckles or shifts during pivots, cuts, or uneven steps.",
        "Restricted bend: Temporary stiffness or difficulty fully straightening the knee.",
      ],
      whyAssessmentMatters:
        "Clinical stability checks and doctor-recommended MRI clarify ACL and nearby meniscus involvement.",
      assessmentTakeaways: [
        "Stability testing: Clinicians check ligament laxity and overall joint control.",
        "Nearby structures: Checks for accompanying meniscus or collateral ligament injuries.",
        "Imaging clarity: Decides whether an MRI helps map your long-term plan.",
      ],
      pathways: [
        {
          heading: "Calm & Straighten",
          description:
            "Reduce early swelling, restore full knee extension, and reactivate thigh muscles.",
        },
        {
          heading: "Structured Rehab",
          description:
            "Build neuromuscular control and leg strength through dedicated physiotherapy.",
        },
        {
          heading: "Surgical Discussion",
          description:
            "Evaluate reconstruction with an orthopaedic specialist for pivoting sports or instability.",
        },
      ],
    },
    "meniscus-tears": {
      title: "Meniscus Tears",
      tagline:
        "How C-shaped shock-absorbing cartilage protects the knee — and why locking needs prompt review.",
      overview:
        "Two C-shaped cartilage cushions sit between the thigh and shin bones; tears can follow a forceful twist or gradual wear.",
      anatomyExplanation:
        "The inner and outer menisci spread joint load evenly; outer-rim tears have better blood supply than inner edges.",
      commonlyReportedSymptoms: [
        "Joint-line pain: Focused soreness along the inner or outer knee crease.",
        "Delayed stiffness: Mild-to-moderate swelling appearing hours after activity.",
        "Catching or clicking: Sensation that the knee snags, clicks, or locks.",
        "Deep-bend ache: Sharp discomfort during deep squats, kneeling, or twisting.",
      ],
      whyAssessmentMatters:
        "Clinical review identifies urgent mechanical locking and matches tear pattern to safe care.",
      assessmentTakeaways: [
        "Urgent locking check: Identifies stuck knees needing timely orthopaedic specialist review.",
        "Tear location: Clarifies blood supply and whether tissue responds well to rehab.",
        "Accurate distinction: Separates meniscus pain from ligament or kneecap causes.",
      ],
      pathways: [
        {
          heading: "Load Modification",
          description:
            "Adjust deep twists and squats while strengthening supporting hip and thigh muscles.",
        },
        {
          heading: "Mechanical Evaluation",
          description:
            "Orthopaedic review when true joint locking or persistent catching restricts movement.",
        },
        {
          heading: "Tissue Preservation",
          description:
            "Focus on preserving healthy meniscus cushion and joint-friendly movement habits.",
        },
      ],
    },
  },
};
