import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INJURY_GUIDES } from "@/data/injuries";
import { InjuryDiagram } from "@/components/diagrams/InjuryDiagram";
import { InteractiveKnee3D } from "@/components/injuries/InteractiveKnee3D";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

export default function InjuriesIndexPage() {
  return (
    <div className="product-page max-w-5xl mx-auto space-y-8">
      <header className="page-header">
        <h1 className="page-title">Understanding Common Knee Injuries</h1>
        <p className="page-subtitle">
          Concise, plain-language overviews explaining knee anatomy, commonly reported symptoms, why clinical evaluation matters, and practical questions to discuss with a doctor or physiotherapist.
        </p>
      </header>

      <ClinicalCallout tone="clinical" title="Educational Information Only — Not a Diagnosis">
        These guides are strictly educational. KNEURA does not diagnose knee injuries, infer conditions from symptoms, prescribe individual treatments, or advise against imaging (such as MRI), surgery, or professional care.
      </ClinicalCallout>

      <InteractiveKnee3D showGuideLinks />

      <div className="guide-grid grid md:grid-cols-3">
        {INJURY_GUIDES.map((guide) => (
          <article key={guide.slug} className="guide-tile flex flex-col">
            <div className="border-b border-[#E5E7EB] py-4">
              <InjuryDiagram slug={guide.slug} imageHref={`/injuries/${guide.slug}`} size="education" />
            </div>
            <div className="flex flex-1 flex-col pt-4">
              <h2 className="section-heading">{guide.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6B7280]">
                {guide.tagline}
              </p>
              <Link
                href={`/injuries/${guide.slug}`}
                className="text-link mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium"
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
