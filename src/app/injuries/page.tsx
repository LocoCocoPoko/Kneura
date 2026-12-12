import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { INJURY_GUIDES } from "@/data/injuries";
import { InjuryDiagram } from "@/components/diagrams/InjuryDiagram";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function InjuriesIndexPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C6D9EC] bg-[#EDF3F9] px-3 py-1 text-xs font-semibold text-[#26537C]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Educational Resource — Knee Injury Education</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Understanding Common Knee Injuries
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          Concise, plain-language overviews explaining knee anatomy, commonly reported symptoms, why clinical evaluation matters, and practical questions to discuss with a doctor or physiotherapist.
        </p>
      </header>

      <ClinicalCallout tone="clinical" title="Educational Information Only — Not a Diagnosis">
        These guides are strictly educational. KNEURA does not diagnose knee injuries, infer conditions from symptoms, prescribe individual treatments, or advise against imaging (such as MRI), surgery, or professional care.
      </ClinicalCallout>

      <div className="grid gap-6 md:grid-cols-3">
        {INJURY_GUIDES.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden transition-colors hover:border-slate-300"
          >
            <div>
              <div className="border-b border-slate-100 bg-[#F7FAFB] p-4">
                <InjuryDiagram slug={guide.slug} />
              </div>
              <div className="p-5 space-y-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#26537C]">
                  Educational Guide
                </span>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  {guide.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {guide.tagline}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5 pt-2">
              <Link
                href={`/injuries/${guide.slug}`}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F5C63] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B474D]"
              >
                <span>Read Guide</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
