"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Stethoscope } from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { INJURY_GUIDES } from "@/data/injuries";
import { InjuryDiagram } from "@/components/diagrams/InjuryDiagram";
import { InteractiveKnee3D } from "@/components/injuries/InteractiveKnee3D";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { ClinicianQuestionsCard } from "@/components/injuries/ClinicianQuestionsCard";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

interface InjuryDetailClientProps {
  slug: "patellar-dislocation" | "acl-injuries" | "meniscus-tears";
  diagramCaption: string;
  treatmentAndRehabPathways: Array<{ heading: string; description: string }>;
  questionsForClinician: string[];
}

export function InjuryDetailClient({
  slug,
  diagramCaption,
  treatmentAndRehabPathways,
  questionsForClinician,
}: InjuryDetailClientProps) {
  const { locale } = useKneura();
  const guide = locale.injuries[slug];
  const ui = locale.injuriesUi;

  const voiceItems = useMemo(
    () => [
      `${guide.title}. ${guide.tagline}`,
      guide.overview,
      guide.anatomyExplanation,
      guide.whyAssessmentMatters,
    ],
    [guide]
  );

  return (
    <div className="product-page max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/injuries"
          className="text-link inline-flex items-center gap-1.5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{ui.backToInjuries}</span>
        </Link>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{ui.educationalBadge}</span>
        </span>
      </div>

      <header className="page-header">
        <h1 className="page-title">{guide.title}</h1>
        <p className="page-subtitle">{guide.tagline}</p>
      </header>

      <ClinicalCallout tone="clinical" title={ui.overviewCalloutTitle}>
        {ui.overviewCalloutBody}
      </ClinicalCallout>

      {/* Bilingual Voice & Read-Along Summary */}
      <VoiceGuidancePanel title={ui.voiceSectionTitle} items={voiceItems} />

      {/* What It Generally Means + Anatomy Diagram */}
      <section className="surface-section space-y-3">
        <h2 className="section-heading">{ui.whatItMeansHeading}</h2>
        <p className="text-sm leading-6 text-[#374151]">
          {guide.overview}
        </p>
      </section>

      <section className="surface-section space-y-4">
        <div>
          <h2 className="section-heading">{ui.anatomyHeading}</h2>
          <p className="mt-2 text-sm leading-6 text-[#374151]">
            {guide.anatomyExplanation}
          </p>
        </div>
        <InjuryDiagram slug={slug} caption={diagramCaption} size="education" />
        <div className="pt-2">
          <InteractiveKnee3D initialInjurySlug={slug} />
        </div>
      </section>

      {/* Commonly Reported Symptoms & Why Professional Assessment Matters */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="surface-section space-y-3">
          <h2 className="section-heading">{ui.symptomsHeading}</h2>
          <p className="text-xs text-[#6B7280]">{ui.symptomsNote}</p>
          <ul className="space-y-2.5 text-sm leading-6 text-[#374151]">
            {guide.commonlyReportedSymptoms.map((symptom) => (
              <li key={symptom} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-section space-y-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-[#6B7280]" />
            <h2 className="section-heading">{ui.whyAssessmentHeading}</h2>
          </div>
          <p className="text-sm leading-6 text-[#374151]">
            {guide.whyAssessmentMatters}
          </p>
        </div>
      </section>

      {/* General Treatment & Rehabilitation Pathways */}
      <section className="surface-section space-y-4">
        <h2 className="section-heading">{ui.pathwaysHeading}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {treatmentAndRehabPathways.map((pathway) => (
            <div key={pathway.heading} className="border-t border-[#E5E7EB] pt-3">
              <h3 className="text-sm font-semibold text-[#111827]">
                {pathway.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-[#6B7280]">
                {pathway.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Questions to Ask a Healthcare Professional */}
      <ClinicianQuestionsCard
        injuryTitle={guide.title}
        questions={questionsForClinician}
      />

      {/* Switch to other injury guides */}
      <nav
        aria-label="Other injury education guides"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-5"
      >
        <div className="flex flex-wrap gap-2">
          {INJURY_GUIDES.filter((item) => item.slug !== slug).map((other) => (
            <Link
              key={other.slug}
              href={`/injuries/${other.slug}`}
              className="secondary-button"
            >
              {locale.injuries[other.slug].title}
            </Link>
          ))}
        </div>
        <Link href="/recovery" className="text-link text-sm font-medium">
          {ui.goToRecovery}
        </Link>
      </nav>
    </div>
  );
}
