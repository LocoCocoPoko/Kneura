"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

interface ExerciseDetailClientProps {
  slug: "sit-to-stand" | "heel-raises" | "mini-squats";
  phase2Supported: boolean;
}

export function ExerciseDetailClient({
  slug,
  phase2Supported,
}: ExerciseDetailClientProps) {
  const { locale } = useKneura();
  const exercise = locale.exercises[slug];
  const ui = locale.exercisesUi;

  const voiceItems = useMemo(
    () => [
      `${exercise.name}. ${exercise.shortPurpose}`,
      ...exercise.steps.map((step, i) => `${i + 1}. ${step}`),
      ...exercise.safetyReminders,
    ],
    [exercise]
  );

  return (
    <div className="product-page max-w-4xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/exercises"
          className="text-link inline-flex items-center gap-1.5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{ui.backToLibrary}</span>
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-[#6B7280]">
            {ui.educationalBadge}
          </span>
          {phase2Supported && (
            <Link
              href="/movement-analysis"
              className="secondary-button inline-flex items-center gap-1.5"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{locale.nav.movementAnalysis}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Title & Purpose */}
      <header className="page-header">
        <h1 className="page-title">{exercise.name}</h1>
        <p className="page-subtitle">{exercise.shortPurpose}</p>
      </header>

      {/* Mandatory Disclaimer */}
      <ClinicalCallout tone="caution" title={ui.disclaimerTitle}>
        <p>{ui.disclaimerBody}</p>
        <p className="mt-1.5 text-xs opacity-90">{ui.notSuitableAllNote}</p>
      </ClinicalCallout>

      {/* Bilingual Voice & Visual Read-Along Guidance */}
      <VoiceGuidancePanel title={ui.voiceSectionTitle} items={voiceItems} />

      {/* Visual Demonstration Area */}
      <section className="surface-section space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="section-heading">{ui.demonstrationHeading}</h2>
          <span className="text-xs text-[#6B7280]">{exercise.setupNotes}</span>
        </div>
        <div className="neutral-strip">
          <ExerciseDiagram slug={slug} />
        </div>
        <p className="text-sm leading-6 text-[#374151]">
          {exercise.generalContext}
        </p>
      </section>

      {/* Educational vs Clinician-Prescribed Distinction */}
      <section className="surface-section space-y-3">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-5 w-5 text-[#6B7280]" />
          <h2 className="section-heading">{ui.distinctionHeading}</h2>
        </div>
        <p className="text-sm leading-6 text-[#374151]">
          {exercise.rehabDistinction}
        </p>
        <p className="text-xs leading-5 text-[#6B7280]">
          {ui.noPrescriptionNote}
        </p>
      </section>

      {/* Step-by-step instructions (always visible without audio) */}
      <section className="surface-section space-y-4">
        <h2 className="section-heading">{ui.stepsHeading}</h2>
        <ol className="space-y-3">
          {exercise.steps.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3.5 text-sm leading-6 text-[#374151]"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] font-mono text-xs font-semibold text-[#4B5563]">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Common Observable Mistakes & Basic Safety Reminders */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="surface-section space-y-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-[#6B7280]" />
            <h2 className="section-heading">{ui.mistakesHeading}</h2>
          </div>
          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {exercise.commonMistakes.map((item) => (
              <div key={item.mistake} className="space-y-1 py-3">
                <p className="text-sm font-semibold text-[#111827]">
                  {item.mistake}
                </p>
                <p className="text-sm leading-6 text-[#6B7280]">
                  <strong className="font-semibold text-[#4B5563]">{ui.cuePrefix}</strong>{" "}
                  {item.cue}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-section space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#6B7280]" />
            <h2 className="section-heading">{ui.safetyRemindersHeading}</h2>
          </div>
          <ul className="space-y-3 text-sm leading-6 text-[#374151]">
            {exercise.safetyReminders.map((reminder) => (
              <li key={reminder} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                <span>{reminder}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pre-session Safety Gate CTA */}
      <section className="surface-section flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="section-heading">
            {ui.readyHeadingPrefix} {exercise.name}?
          </h2>
          <p className="text-sm leading-6 text-[#6B7280]">
            {locale.safety.pageSubtitle}
          </p>
        </div>
        <Link
          href={`/safety-screen?exercise=${slug}`}
          className="primary-button inline-flex items-center gap-2"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>{ui.proceedSafetyGate}</span>
        </Link>
      </section>
    </div>
  );
}
