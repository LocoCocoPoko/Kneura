import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { EXERCISE_GUIDES, getExerciseBySlug } from "@/data/exercises";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export function generateStaticParams() {
  return EXERCISE_GUIDES.map((exercise) => ({ slug: exercise.slug }));
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) {
    notFound();
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/exercises"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F5C63]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Exercise Library</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
            Educational Demonstration
          </span>
          {exercise.phase2Supported && (
            <span className="rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-3 py-1 text-xs font-semibold text-[#0F5C63]">
              Phase 2 Camera Analysis Target
            </span>
          )}
        </div>
      </div>

      {/* Title & Purpose */}
      <header className="space-y-3">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {exercise.name}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          {exercise.shortPurpose}
        </p>
      </header>

      {/* Mandatory Verbatim Disclaimer */}
      <ClinicalCallout tone="caution" title="Educational Demonstration Disclaimer">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      {/* Visual Demonstration Area */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Movement Demonstration
          </h2>
          <span className="font-mono text-xs text-slate-500">
            Setup: {exercise.setupNotes}
          </span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-[#F7FAFB] p-4">
          <ExerciseDiagram slug={exercise.slug} />
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          {exercise.generalContext}
        </p>
      </section>

      {/* Educational vs Clinician-Prescribed Distinction */}
      <section className="rounded-2xl border border-[#BDDDE0] bg-[#F3F9FA] p-6 space-y-2.5">
        <div className="flex items-center gap-2 text-[#0F5C63]">
          <Stethoscope className="h-5 w-5" />
          <h2 className="font-heading text-base font-bold text-slate-900">
            General Educational Exercise vs. Clinician-Prescribed Rehabilitation
          </h2>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          {exercise.rehabDistinction}
        </p>
        <p className="text-xs font-medium text-slate-600">
          Note: KNEURA intentionally does not prescribe sets, repetitions, load progression, or recovery timelines.
        </p>
      </section>

      {/* Step-by-step instructions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Step-by-Step Instructions
        </h2>
        <ol className="space-y-3">
          {exercise.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4F5] font-mono text-xs font-bold text-[#0F5C63] mt-0.5">
                {index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Common Observable Mistakes & Basic Safety Reminders */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-amber-800">
            <AlertCircle className="h-5 w-5" />
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Common Observable Technique Mistakes
            </h2>
          </div>
          <div className="space-y-3">
            {exercise.commonMistakes.map((item) => (
              <div
                key={item.mistake}
                className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3.5 space-y-1"
              >
                <p className="text-sm font-semibold text-slate-900">
                  {item.mistake}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-[#0F5C63]">Cue:</strong> {item.cue}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0F5C63]">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Basic Safety Reminders
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
            {exercise.safetyReminders.map((reminder) => (
              <li key={reminder} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F5C63] shrink-0" />
                <span>{reminder}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pre-session Safety Gate CTA */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Ready to perform your clinician-approved {exercise.name} session?
          </h2>
          <p className="text-sm text-slate-600">
            Every exercise session begins with KNEURA&apos;s Three-Outcome Safety Screening Gate.
          </p>
        </div>
        <Link
          href={`/safety-screen?exercise=${exercise.slug}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B474D]"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Proceed to Safety Screening Gate</span>
        </Link>
      </section>
    </div>
  );
}
