import React from "react";
import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PREVENTION_MODULES } from "@/data/prevention";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function PreventionPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C5E5D9] bg-[#ECF7F3] px-3 py-1 text-xs font-semibold text-[#1E6F5C]">
          <Activity className="h-3.5 w-3.5" />
          <span>Pillar 01 — Prevention</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Knee Injury Prevention &amp; Movement Preparation
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          Practical, educational principles for supporting resilient knees during everyday activity, fitness routines, and recreational sport — including casual and weekend football.
        </p>
      </header>

      <ClinicalCallout tone="clinical" title="Educational Guidance">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      {/* Prevention Modules */}
      <div className="space-y-5">
        {PREVENTION_MODULES.map((mod) => (
          <section
            key={mod.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E6F5C]">
                  {mod.category}
                </span>
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  {mod.title}
                </h2>
              </div>
              {mod.relatedExerciseSlug && (
                <Link
                  href={`/exercises/${mod.relatedExerciseSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F5C63] hover:bg-[#EAF4F5]"
                >
                  <span>View Related Demonstration</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{mod.summary}</p>

            <ul className="space-y-2">
              {mod.keyFocusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#1E6F5C] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl bg-[#F7F9FA] border border-slate-200/80 px-4 py-3 text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-800">Practical note:</strong>{" "}
              {mod.practicalNote}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Ready to review foundational movements?
          </h2>
          <p className="text-sm text-slate-600">
            Explore step-by-step demonstrations or complete the pre-session Safety Screening Gate before exercising.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/safety-screen"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B474D]"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Open Safety Gate</span>
          </Link>
          <Link
            href="/exercises"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <span>Exercise Library</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
