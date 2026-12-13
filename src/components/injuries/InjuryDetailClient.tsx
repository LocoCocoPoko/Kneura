"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  HeartPulse,
  Info,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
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

function renderBoldLeadIn(text: string) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 42) {
    const lead = text.slice(0, colonIdx + 1);
    const rest = text.slice(colonIdx + 1).trim();
    return (
      <>
        <strong className="font-semibold text-slate-900">{lead}</strong>{" "}
        <span className="text-slate-600">{rest}</span>
      </>
    );
  }
  return <span className="text-slate-700">{text}</span>;
}

const PATHWAY_ICONS = [ShieldCheck, Activity, HeartPulse] as const;

export function InjuryDetailClient({
  slug,
  diagramCaption,
  treatmentAndRehabPathways,
  questionsForClinician,
}: InjuryDetailClientProps) {
  const { locale } = useKneura();
  const guide = locale.injuries[slug];
  const ui = locale.injuriesUi;
  const pathways =
    guide.pathways && guide.pathways.length > 0
      ? guide.pathways
      : treatmentAndRehabPathways;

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
    <div className="product-page max-w-5xl mx-auto space-y-6 sm:space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/injuries"
          className="text-link inline-flex items-center gap-1.5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{ui.backToInjuries}</span>
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-medium text-slate-600 shadow-xs">
          <BookOpen className="h-3.5 w-3.5 text-[#0F766E]" />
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

      {/* What It Generally Means */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
            <Info className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="section-heading">{ui.whatItMeansHeading}</h2>
        </div>
        <p className="text-sm leading-6 text-slate-700">{guide.overview}</p>
      </section>

      {/* Basic Anatomy + Wikimedia Illustration + Interactive 3D Knee Explorer */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-5">
        <div className="space-y-2">
          <h2 className="section-heading">{ui.anatomyHeading}</h2>
          <p className="text-sm leading-6 text-slate-700">
            {guide.anatomyExplanation}
          </p>
        </div>
        <InjuryDiagram slug={slug} caption={diagramCaption} size="education" />
        <div className="pt-1">
          <InteractiveKnee3D initialInjurySlug={slug} />
        </div>
      </section>

      {/* Scannable Micro-Cards: Commonly Reported Symptoms & Why Professional Assessment Matters */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="section-heading">{ui.symptomsHeading}</h2>
              <p className="mt-0.5 text-xs text-slate-500">{ui.symptomsNote}</p>
            </div>
          </div>

          <ul className="space-y-2.5">
            {guide.commonlyReportedSymptoms.map((symptom) => (
              <li
                key={symptom}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-sm leading-5"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{renderBoldLeadIn(symptom)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <Stethoscope className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="section-heading">{ui.whyAssessmentHeading}</h2>
              <p className="mt-0.5 text-xs leading-5 text-slate-500">
                {guide.whyAssessmentMatters}
              </p>
            </div>
          </div>

          <ul className="space-y-2.5">
            {guide.assessmentTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-sm leading-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                  aria-hidden="true"
                />
                <span>{renderBoldLeadIn(point)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* General Treatment & Rehabilitation Pathways (3 Scannable Micro-Cards) */}
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <HeartPulse className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="section-heading">{ui.pathwaysHeading}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pathways.map((pathway, idx) => {
            const Icon = PATHWAY_ICONS[idx % PATHWAY_ICONS.length];
            return (
              <div
                key={pathway.heading}
                className="flex flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#0F766E] shadow-xs border border-slate-200/80">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {pathway.heading}
                  </h3>
                </div>
                <p className="text-sm leading-5 text-slate-600">
                  {pathway.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Questions to Ask a Healthcare Professional */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
        <ClinicianQuestionsCard
          injuryTitle={guide.title}
          questions={questionsForClinician}
        />
      </div>

      {/* Switch to other injury guides */}
      <nav
        aria-label="Other injury education guides"
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:px-5"
      >
        <div className="flex flex-wrap gap-2">
          {INJURY_GUIDES.filter((item) => item.slug !== slug).map((other) => (
            <Link
              key={other.slug}
              href={`/injuries/${other.slug}`}
              className="secondary-button min-h-[40px]"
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
