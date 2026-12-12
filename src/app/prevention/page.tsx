import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PREVENTION_MODULES } from "@/data/prevention";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { PreventionDiagram } from "@/components/diagrams/PreventionDiagram";

const ILLUSTRATED_MODULE_IDS = new Set([
  "knee-warmups",
  "strengthening-mobility",
  "stability-balance",
  "recreational-football",
  "injury-prevention-education",
]);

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

      <div className="space-y-5">
        {PREVENTION_MODULES.map((mod) => {
          const illustrated = ILLUSTRATED_MODULE_IDS.has(mod.id);
          return (
            <section key={mod.id} className={`grid gap-6 rounded-2xl border border-blue-200/70 bg-white/95 p-5 shadow-sm sm:p-6 ${illustrated ? "md:grid-cols-[minmax(0,1fr)_260px]" : ""}`}>
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#0F766E]">{mod.category}</p>
                    <h2 className="section-heading mt-1">{mod.title}</h2>
                  </div>
                  {mod.relatedExerciseSlug && (
                    <Link
                      href={`/exercises/${mod.relatedExerciseSlug}`}
                      className="secondary-button inline-flex items-center gap-1.5 text-xs"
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
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="neutral-strip text-sm leading-6 text-[#4B5563]">
                  <strong className="font-semibold text-[#111827]">Practical note:</strong>{" "}
                  {mod.practicalNote}
                </div>
              </div>
              {illustrated && (
                <div aria-hidden="true" className="order-first overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-teal-50 md:order-last md:self-start">
                  <PreventionDiagram moduleId={mod.id} />
                </div>
              )}
            </section>
          );
        })}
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
