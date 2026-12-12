"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Stethoscope } from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { INJURY_GUIDES } from "@/data/injuries";
import { InjuryDiagram } from "@/components/diagrams/InjuryDiagram";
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
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/injuries"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F5C63]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{ui.backToInjuries}</span>
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6D9EC] bg-[#EDF3F9] px-3 py-1 text-xs font-semibold text-[#26537C]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{ui.educationalBadge}</span>
        </span>
      </div>

      <header className="space-y-2.5">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {guide.title}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">{guide.tagline}</p>
      </header>

      <ClinicalCallout tone="clinical" title={ui.overviewCalloutTitle}>
        {ui.overviewCalloutBody}
      </ClinicalCallout>

      {/* Bilingual Voice & Read-Along Summary */}
      <VoiceGuidancePanel title={ui.voiceSectionTitle} items={voiceItems} />

      {/* What It Generally Means + Anatomy Diagram */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            {ui.whatItMeansHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {guide.overview}
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-6">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            {ui.anatomyHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {guide.anatomyExplanation}
          </p>
          <figure className="rounded-xl border border-slate-200 bg-[#F7FAFB] p-4 space-y-2">
            <InjuryDiagram slug={slug} />
            <figcaption className="text-xs text-slate-500 text-center">
              {diagramCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Commonly Reported Symptoms & Why Professional Assessment Matters */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            {ui.symptomsHeading}
          </h2>
          <p className="text-xs text-slate-500">{ui.symptomsNote}</p>
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {guide.commonlyReportedSymptoms.map((symptom) => (
              <li key={symptom} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F5C63] shrink-0" />
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#0F5C63]">
            <Stethoscope className="h-5 w-5" />
            <h2 className="font-heading text-lg font-bold text-slate-900">
              {ui.whyAssessmentHeading}
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {guide.whyAssessmentMatters}
          </p>
        </div>
      </section>

      {/* General Treatment & Rehabilitation Pathways */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            {ui.pathwaysHeading}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {treatmentAndRehabPathways.map((pathway) => (
            <div
              key={pathway.heading}
              className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-1.5"
            >
              <h3 className="font-heading text-sm font-bold text-slate-900">
                {pathway.heading}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
        className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5"
      >
        <div className="flex flex-wrap gap-2">
          {INJURY_GUIDES.filter((item) => item.slug !== slug).map((other) => (
            <Link
              key={other.slug}
              href={`/injuries/${other.slug}`}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#0F5C63] hover:text-[#0F5C63]"
            >
              {locale.injuries[other.slug].title}
            </Link>
          ))}
        </div>
        <Link
          href="/recovery"
          className="text-sm font-semibold text-[#0F5C63] hover:underline"
        >
          {ui.goToRecovery}
        </Link>
      </nav>
    </div>
  );
}
