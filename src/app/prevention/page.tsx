import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PREVENTION_MODULES } from "@/data/prevention";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function PreventionPage() {
  return (
    <div className="product-page max-w-5xl mx-auto space-y-8">
      <header className="page-header">
        <h1 className="page-title">
          Knee Injury Prevention &amp; Movement Preparation
        </h1>
        <p className="page-subtitle">
          Practical, educational principles for supporting resilient knees during everyday activity, fitness routines, and recreational sport — including casual and weekend football.
        </p>
      </header>

      <ClinicalCallout tone="clinical" title="Educational Guidance">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
        {PREVENTION_MODULES.map((mod) => (
          <section key={mod.id} className="space-y-4 py-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">{mod.category}</p>
                <h2 className="section-heading mt-1">{mod.title}</h2>
              </div>
              {mod.relatedExerciseSlug && (
                <Link
                  href={`/exercises/${mod.relatedExerciseSlug}`}
                  className="secondary-button inline-flex items-center gap-1.5"
                >
                  <span>View Related Demonstration</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <p className="text-sm leading-6 text-[#374151]">{mod.summary}</p>

            <ul className="space-y-2">
              {mod.keyFocusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#374151]"
                >
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#6B7280]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="neutral-strip text-sm leading-6 text-[#4B5563]">
              <strong className="font-semibold text-[#111827]">Practical note:</strong>{" "}
              {mod.practicalNote}
            </div>
          </section>
        ))}
      </div>

      <section className="surface-section flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="section-heading">
            Ready to review foundational movements?
          </h2>
          <p className="text-sm leading-6 text-[#6B7280]">
            Explore step-by-step demonstrations or complete the pre-session Safety Screening Gate before exercising.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/safety-screen" className="primary-button inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span>Open Safety Gate</span>
          </Link>
          <Link href="/exercises" className="secondary-button inline-flex items-center gap-1.5">
            <span>Exercise Library</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
