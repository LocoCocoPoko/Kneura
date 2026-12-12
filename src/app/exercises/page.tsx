import React from "react";
import Link from "next/link";
import { ArrowRight, Dumbbell, ShieldCheck } from "lucide-react";
import { EXERCISE_GUIDES } from "@/data/exercises";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function ExercisesIndexPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-3 py-1 text-xs font-semibold text-[#0F5C63]">
          <Dumbbell className="h-3.5 w-3.5" />
          <span>Educational Exercise Guidance Library</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Foundational Knee Exercise Demonstrations
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          Clear step-by-step demonstrations, observable technique cues, and basic safety reminders for three core lower-limb movements. KNEURA does not prescribe sets, repetitions, progression, or recovery timelines.
        </p>
      </header>

      <ClinicalCallout tone="caution" title="Important Educational Disclaimer">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      <div className="space-y-6">
        {EXERCISE_GUIDES.map((exercise) => (
          <article
            key={exercise.slug}
            className="rounded-2xl border border-slate-200 bg-white p-6 grid gap-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-[#F7FAFB] p-3">
              <ExerciseDiagram slug={exercise.slug} />
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Educational Demonstration
                </span>
                {exercise.phase2Supported && (
                  <span className="rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5C63]">
                    Phase 2 Camera Analysis Target
                  </span>
                )}
              </div>

              <h2 className="font-heading text-2xl font-bold text-slate-900">
                {exercise.name}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {exercise.generalContext}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/exercises/${exercise.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C63] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B474D]"
                >
                  <span>Open Full Guidance</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/safety-screen?exercise=${exercise.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ShieldCheck className="h-4 w-4 text-[#0F5C63]" />
                  <span>Safety Screen Before Session</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
