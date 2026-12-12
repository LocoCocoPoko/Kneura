import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { EXERCISE_GUIDES } from "@/data/exercises";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function ExercisesIndexPage() {
  return (
    <div className="product-page max-w-5xl mx-auto space-y-8">
      <header className="page-header">
        <h1 className="page-title">Foundational Knee Exercise Demonstrations</h1>
        <p className="page-subtitle">
          Clear step-by-step demonstrations, observable technique cues, and basic safety reminders for three core lower-limb movements. KNEURA does not prescribe sets, repetitions, progression, or recovery timelines.
        </p>
      </header>

      <ClinicalCallout tone="caution" title="Important Educational Disclaimer">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
        {EXERCISE_GUIDES.map((exercise) => (
          <article
            key={exercise.slug}
            className="grid gap-4 py-5 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-center"
          >
            <div className="rounded-md bg-[#F9FAFB] p-3">
              <ExerciseDiagram slug={exercise.slug} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="section-heading">{exercise.name}</h2>
                {exercise.phase2Supported && (
                  <span className="text-xs text-[#6B7280]">
                    Phase 2 Camera Analysis Target
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-6 text-[#6B7280]">
                {exercise.generalContext}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:flex-col md:items-stretch">
              <Link
                href={`/exercises/${exercise.slug}`}
                className="primary-button inline-flex items-center justify-center gap-1.5"
              >
                <span>Open Full Guidance</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/safety-screen?exercise=${exercise.slug}`}
                className="secondary-button inline-flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Safety Screen Before Session</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
