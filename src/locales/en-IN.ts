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
  
    scopeTitle: "Supported Movement Scope",
    sitToStandGuide: "Sit-to-Stand Guide",
    safetyScreenLink: "Pre-Session Safety Screen",
    scopeDescription: "Automated browser pose analysis is strictly limited to supported movements (currently Sit-to-Stand) and does not evaluate arbitrary exercises, measure ligament stability, or diagnose knee injuries.",
    movementColumn: "Movement",
    guideColumn: "Educational Guide",
    analysisColumn: "Automated Camera Analysis",
    availableNow: "Available now",
    liveInBrowser: "Live in browser (MediaPipe)",
    educationalOnly: "Not automated — educational guide only",
    rerunSafety: "Re-run Safety Screen",
    completeSafety: "Complete Safety Screening Gate →",
    inputModeLabel: "Movement analysis input mode",
    sampleBadge: "SAMPLE VIDEO DEMO",
    localInferenceLabel: "Local Browser Inference Only",
    activeVideoLabel: "Active Video:",
    samplePipelineNotice: "Runs the exact same local MediaPipe Pose Landmarker, angle formulas, and state machine as Live Camera Mode — no webcam permission required.",
    useBundledSample: "Use Bundled Sample",
    bundledSampleLabel: "Bundled CDC Side-On Sit-to-Stand Sample (Public Domain)",
    localVideoLabel: "Local Video File: {file}",
    cameraLabel: "Camera",
    cameraListHint: "Camera list populates automatically once browser permission is granted.",
    mirrorPreview: "Mirror Preview:",
    onLabel: "On",
    offLabel: "Off",
    urgentLockTitle: "Live exercise is currently blocked by an Urgent Medical Assessment safety lock.",
    urgentLockBody: "Please seek prompt clinical evaluation rather than performing live knee exercises. You may still switch to Sample Video Demo Mode to inspect the pose-estimation pipeline without exercising.",
    sessionNotice: "Session Notice",
    overlayLabel: "Real-time MediaPipe pose skeleton overlay",
    sampleReadyTitle: "Sample Video Demo Ready",
    cameraReadyTitle: "Live Camera Preview Ready",
    sampleReadyBody: "Press Start Session to play the bundled side-on sit-to-stand video through MediaPipe Pose Landmarker in your browser.",
    cameraReadyBody: "Press Start Session to request camera permission and begin local browser-based Sit-to-Stand tracking.",
    initializingLabel: "Initializing...",
    verifiedCountHint: "State-machine verified",
    confidenceLabel: "Confidence:",
    activeSideLabel: "Active side:",
    awaitingLandmarks: "Awaiting reliable landmarks",
    leftLabel: "LEFT",
    rightLabel: "RIGHT",
    kneeAngleLabel: "Knee (Hip-Knee-Ankle)",
    hipAngleLabel: "Hip (Shoulder-Hip-Knee)",
    ankleAngleLabel: "Ankle (Knee-Ankle-Foot)",
    trunkLeanLabel: "Trunk Lean (vs. Vertical)",
    hideCalibration: "Hide Calibration & Detection Thresholds",
    showCalibration: "Calibrate Seated / Standing Thresholds",
    calibrationNotice: "These angles are software event-detection defaults for camera angle and chair height — not medical targets or recommended exercise ranges.",
    resetDefaults: "Reset Defaults",
    captureSeated: "Capture Seated Reference",
    captureStanding: "Capture Standing Reference",
    seatedThreshold: "Seated Knee Threshold (≤)",
    standingThreshold: "Standing Knee Threshold (≥)",
    privacyLabel: "Local-only privacy:",
    loadedVideoMessage: "Loaded \"{file}\". Press Start Session to run local MediaPipe pose analysis.",
    sampleLoadError: "Could not load sample video ({url}). Try loading a local .mp4 or .webm file using the picker.",
    cameraSetupError: "Camera setup failed",
    gpuFallbackMessage: "GPU delegate fallback ({reason}). Running locally on SIMD CPU.",
    lowVisibilityMessage: "Low visibility on {side} {joints}.",
    jointNames: {
      "hip": "hip",
      "knee": "knee",
      "ankle": "ankle"
    },
    states: {
      "WAITING_FOR_SEATED": "Waiting for Seated",
      "SEATED": "Seated",
      "RISING": "Rising",
      "STANDING": "Standing",
      "LOWERING": "Lowering"
    },
    shortStates: {
      "WAITING_FOR_SEATED": "Wait",
      "SEATED": "Seated",
      "RISING": "Rising",
      "STANDING": "Standing",
      "LOWERING": "Lowering"
    },
    lifecycles: {
      "idle": "IDLE",
      "initializing": "INITIALIZING",
      "running": "RUNNING",
      "paused": "PAUSED",
      "completed": "COMPLETED",
      "error": "ERROR"
    },
    cues: {
      "idle": "Position your camera side-on. Ensure your entire body, including your hip, knee and ankle, is visible.",
      "low-confidence": "Your body landmarks are difficult to detect. Adjust your camera position.",
      "torso-lean-forward": "Your torso is leaning forward.",
      "return-upright": "Try to return to a comfortable upright standing position.",
      "waiting-seated": "Sit comfortably on the chair side-on to the camera with hip, knee, and ankle visible.",
      "controlled-pace": "Movement detected. Continue at a controlled pace."
    },
    runtimeMessages: {
      "Ready. Select Live Camera or Sample Video Demo Mode, then press Start Session.": "Ready. Select Live Camera or Sample Video Demo Mode, then press Start Session.",
      "Initializing local MediaPipe Pose Landmarker...": "Initializing local MediaPipe Pose Landmarker...",
      "Session finished. Review the non-clinical summary below.": "Session finished. Review the non-clinical summary below.",
      "Requesting camera permission...": "Requesting camera permission...",
      "Live camera pose tracking active (100% in-browser).": "Live camera pose tracking active (100% in-browser).",
      "Loading sample sit-to-stand video...": "Loading sample sit-to-stand video...",
      "Sample Video Demo active — running live MediaPipe inference.": "Sample Video Demo active — running live MediaPipe inference.",
      "Sample Video Demo resumed.": "Sample Video Demo resumed.",
      "Live camera pose tracking resumed.": "Live camera pose tracking resumed.",
      "Session paused. Press Start Session to resume.": "Session paused. Press Start Session to resume.",
      "Session reset. Press Start Session to begin.": "Session reset. Press Start Session to begin.",
      "Sample Video Demo Mode selected — no webcam permission required. Press Start Session to run MediaPipe on the sample video.": "Sample Video Demo Mode selected — no webcam permission required. Press Start Session to run MediaPipe on the sample video.",
      "Live Camera Mode selected. Position your camera side-on and press Start Session.": "Live Camera Mode selected. Position your camera side-on and press Start Session.",
      "Restored bundled side-on sample video. Press Start Session.": "Restored bundled side-on sample video. Press Start Session.",
      "Live camera access requires a secure browser context (HTTPS or localhost). Switch to Sample Video Demo Mode or open KNEURA over HTTPS/localhost.": "Live camera access requires a secure browser context (HTTPS or localhost). Switch to Sample Video Demo Mode or open KNEURA over HTTPS/localhost.",
      "This browser does not expose camera access (getUserMedia). You can still test real MediaPipe pose detection in Sample Video Demo Mode.": "This browser does not expose camera access (getUserMedia). You can still test real MediaPipe pose detection in Sample Video Demo Mode.",
      "Your camera stream ended unexpectedly. Check your webcam connection and start a new session.": "Your camera stream ended unexpectedly. Check your webcam connection and start a new session.",
      "Video element unavailable.": "Video element unavailable.",
      "Sample video element unavailable.": "Sample video element unavailable.",
      "Camera permission was denied. Allow camera access in your browser site settings and try again, or switch to Sample Video Demo Mode.": "Camera permission was denied. Allow camera access in your browser site settings and try again, or switch to Sample Video Demo Mode.",
      "No camera was detected on this device. Connect a webcam or switch to Sample Video Demo Mode to run genuine MediaPipe inference on the bundled video.": "No camera was detected on this device. Connect a webcam or switch to Sample Video Demo Mode to run genuine MediaPipe inference on the bundled video.",
      "The camera is currently in use by another application. Close the other app and try again.": "The camera is currently in use by another application. Close the other app and try again.",
      "Unable to initialize camera or MediaPipe Pose Landmarker.": "Unable to initialize camera or MediaPipe Pose Landmarker.",
      "Unable to play sample video or initialize MediaPipe.": "Unable to play sample video or initialize MediaPipe.",
      "No full-body pose detected in frame.": "No full-body pose detected in frame.",
      "Core lower-limb landmarks are unreliable.": "Core lower-limb landmarks are unreliable."
    },
    summaryAriaLabel: "Movement session summary",
    summaryTitle: "Session Summary",
    sampleVideoDemoBadge: "SAMPLE VIDEO DEMO",
    sessionOverviewHeading: "Sit-to-Stand Session Overview",
    newSessionButton: "New Session",
    averageKneeAngleLabel: "Avg. Detected Knee Angle",
    reliableFramesLabel: "reliable frames",
    insufficientReliableFrames: "Insufficient reliable frames",
    lowConfidenceFramesLabel: "Low-Confidence Frames",
    excludedFromCounting: "Excluded from counting",
    timeInMovementStatesHeading: "Time Spent in Detected Movement States",
    insufficientStateFrames: "Not enough reliable pose frames were detected to summarize time per movement state.",
    movementCuesHeading: "Observable Movement Cues Triggered",
    noCuesTriggered: "No observable cues were triggered during this session.",
    sampleVideoRecoveryNotice: "Sample Video Demo session: saving adds this entry to your isolated Sample Recovery Data without affecting personal records.",
    safetyGateRecoveryNotice: "Your pre-session safety screening is active (CONTINUE). Save this completed session with its detected repetition count to your Recovery Log.",
    nonClinicalAssessmentTitle: "Not a clinical assessment:",
    nonClinicalAssessmentBody: "These figures reflect experimental, browser-based landmark observations only. They do not represent a medical score, measure tissue healing, or imply that higher values indicate better recovery. Share questions with your physiotherapist or treating clinician.",
    secondsAbbreviation: "s",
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
  
    dataSourceLabel: "Recovery data source",
    relatedResourcesLabel: "Related recovery resources",
    minuteUnit: "min",
    minuteUnitShort: "m",
    repetitionUnit: "reps",
    repetitionUnitShort: "r",
    repetitionsPlaceholder: "e.g. 10",
    sampleBadge: "Sample",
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
        "Understanding what happens when the kneecap slips out of its natural groove — and why structured assessment matters.",
      overview:
        "A patellar dislocation occurs when the kneecap (patella) moves completely out of the shallow groove at the front of the thigh bone, usually toward the outer side of the knee. It often happens during sudden twisting, pivoting, or a direct knock in sports such as football.",
      anatomyExplanation:
        "Normally, the kneecap glides smoothly inside the trochlear groove as you bend and straighten your knee, guided by surrounding ligaments (including the MPFL) and thigh muscles. When forced sideways, those supporting soft tissues can stretch or tear.",
      commonlyReportedSymptoms: [
        "Sudden feeling that the kneecap slipped or popped out to the side",
        "Visible change in kneecap shape or rapid swelling around the joint",
        "Tenderness along the inner edge of the kneecap",
        "Apprehension or feeling unsure about trusting the knee during twisting",
      ],
      whyAssessmentMatters:
        "Even if the kneecap slips back into place on its own, professional medical evaluation is important to check for small bone or cartilage chips, assess ligament support, and guide safe immobilisation or physiotherapy.",
    },
    "acl-injuries": {
      title: "ACL Injuries",
      tagline:
        "Plain-language overview of the Anterior Cruciate Ligament, pivoting stability, and clinical care pathways.",
      overview:
        "The Anterior Cruciate Ligament (ACL) is a strong band inside the centre of the knee that helps control forward shift and twisting stability. ACL sprains or tears commonly occur during sudden deceleration, cutting, or awkward landings.",
      anatomyExplanation:
        "The ACL connects the thigh bone (femur) to the shin bone (tibia) diagonally inside the joint. Because it helps stabilise rotational movements, an injury can make sudden direction changes feel unstable.",
      commonlyReportedSymptoms: [
        "A popping sound or sensation at the moment of injury",
        "Noticeable swelling developing within the first few hours",
        "Feeling of the knee giving way during pivoting or uneven ground",
        "Temporary stiffness or difficulty fully straightening the knee",
      ],
      whyAssessmentMatters:
        "An orthopaedic or sports physiotherapy examination — and imaging such as MRI when recommended by a doctor — helps clarify whether the ACL or nearby structures such as the meniscus are involved.",
    },
    "meniscus-tears": {
      title: "Meniscus Tears",
      tagline:
        "How the knee's C-shaped shock-absorbing cartilage cushions movement and why locking symptoms need prompt review.",
      overview:
        "Each knee has two C-shaped rubbery cartilage cushions — the medial (inner) and lateral (outer) meniscus — sitting between the thigh and shin bones. A tear can occur from twisting on a planted foot or gradually over time.",
      anatomyExplanation:
        "The menisci distribute weight evenly across the joint surface and protect the underlying bone cartilage. Different tear patterns affect blood supply and healing potential differently.",
      commonlyReportedSymptoms: [
        "Localised tenderness along the inner or outer joint line",
        "Delayed mild-to-moderate swelling or stiffness after activity",
        "Clicking, catching, or feeling that the knee gets stuck",
        "Discomfort during deep squatting or twisting on a planted foot",
      ],
      whyAssessmentMatters:
        "A clinician can distinguish a meniscus tear from other knee conditions and identify urgent mechanical locking that may require timely specialist review.",
    },
  },

  prevention: {
    "pageTitle": "Knee Injury Prevention and Movement Preparation",
    "pageSubtitle": "Practical, educational guidance to help support healthy knees during everyday activities, exercise, and recreational sport—including casual and weekend football.",
    "educationalTitle": "Guidance for General Education",
    "relatedDemo": "View Related Demonstration",
    "practicalNoteLabel": "Practical note:",
    "reviewTitle": "Ready to review some foundational movements?",
    "reviewDescription": "Explore step-by-step demonstrations, or complete the pre-session Safety Screening Gate before exercising.",
    "safetyLink": "Open Safety Gate",
    "exerciseLibraryLink": "Exercise Library",
    "photoCredits": "Photography credits and licenses",
    "modules": {
      "knee-warmups": {
        "category": "Preparation",
        "title": "Knee Warm-Ups",
        "summary": "Starting with gentle, gradual movement warms the muscles, helps the joints move comfortably, and prepares the body to coordinate movement before walking, exercise, or sport.",
        "keyFocusPoints": [
          "Start with 5 minutes of light, low-impact movement, such as brisk walking or easy marching.",
          "Include controlled ankle circles, gentle hip swings, and smooth, partial knee bends.",
          "Increase your speed gradually instead of jumping straight into fast, high-effort movement."
        ],
        "practicalNote": "A warm-up should feel comfortable and controlled—not sharp or painful. Stop if a joint catches, swells, or feels unstable.",
        "photoAlt": "A group of athletes doing seated leg stretches before a sports competition."
      },
      "strengthening-mobility": {
        "category": "Strength and mobility",
        "title": "Strengthening and Mobility",
        "summary": "Healthy knee movement depends on balanced strength in the thighs, hamstrings, calves, and hips, along with comfortable movement at the ankles and hips.",
        "keyFocusPoints": [
          "The muscles at the front of the thighs and around the hips help absorb impact when climbing stairs, sitting down, and running.",
          "Strong calf muscles support ankle control and may reduce sudden force being transferred to the knee.",
          "Comfortable ankle and hip movement can help avoid extra twisting at the knee."
        ],
        "practicalNote": "KNEURA offers educational demonstrations only. Ask a physiotherapist or qualified coach for advice on your load, repetitions, and progression.",
        "photoAlt": "An athlete doing a controlled single-leg squat while holding a medicine ball."
      },
      "stability-balance": {
        "category": "Control",
        "title": "Stability and Balance",
        "summary": "Good movement control helps the knee move smoothly over the middle of the foot when turning, walking on uneven ground, or putting weight on one leg.",
        "keyFocusPoints": [
          "Practice slow, steady weight shifts before trying single-leg balance; stand near something stable to hold if needed.",
          "Notice whether your knee drifts inward as you bend it. Engaging your hip muscles can help keep it aligned.",
          "Practice balance when you are fresh rather than at the end of a tiring session."
        ],
        "practicalNote": "Keep a counter, wall, or sturdy chair nearby whenever you practice balance exercises.",
        "photoAlt": "An athlete holding a forward lunge on a beach, with both feet firmly on the ground."
      },
      "recreational-football": {
        "category": "Sport-specific preparation",
        "title": "Getting Ready for Recreational Football",
        "summary": "Casual five-a-side and weekend football can place high demands on knee ligaments during sudden stops, changes in playing surface, sharp turns, and contested landings.",
        "keyFocusPoints": [
          "When slowing down, take shorter steps and gently bend your hips and knees instead of braking with a stiff, straight leg.",
          "When cutting or pivoting, turn through your hips and feet rather than planting your studs and twisting through your knee.",
          "When landing, aim to land quietly and with balance on both feet, keeping your knees aligned over your toes.",
          "Choose footwear for the playing surface (turf or natural grass), and do not skip your warm-up—even for a casual game."
        ],
        "practicalNote": "Evidence-based football warm-up programmes are widely associated with lower rates of non-contact knee injuries when practiced consistently.",
        "photoAlt": "A purple-and-black football boot kicking up grass on a green field."
      },
      "injury-prevention-education": {
        "category": "Awareness",
        "title": "What to Know About Preventing Injuries",
        "summary": "Many avoidable knee setbacks happen when activity increases too quickly, people keep playing when very tired, or early warning signs are ignored.",
        "keyFocusPoints": [
          "Increase your weekly running, number of matches, or training intensity gradually rather than all at once.",
          "Pay attention to fatigue—landing and turning control often gets worse late in a match.",
          "Persistent swelling, a knee that locks, or repeated episodes of giving way are reasons to seek clinical assessment, not to try to play through them."
        ],
        "practicalNote": "Prevention supports clinical care; it does not replace it. If you have had a knee injury before, ask a physiotherapist how to return to sport safely.",
        "photoAlt": "Runners stopping to catch their breath and recover after a race."
      }
    }
  },
};
