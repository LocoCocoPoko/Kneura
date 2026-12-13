"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PREVENTION_MODULES } from "@/data/prevention";
import { useKneura } from "@/context/KneuraProvider";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

type PreventionModuleId =
  | "knee-warmups"
  | "strengthening-mobility"
  | "stability-balance"
  | "recreational-football"
  | "injury-prevention-education";

const PREVENTION_PHOTOS: Record<PreventionModuleId, { src: string }> = {
  "knee-warmups": {
    src: "/images/prevention/warmup.jpg",
  },
  "strengthening-mobility": {
    src: "/images/prevention/strength.jpg",
  },
  "stability-balance": {
    src: "/images/prevention/balance.jpg",
  },
  "recreational-football": {
    src: "/images/prevention/football.jpg",
  },
  "injury-prevention-education": {
    src: "/images/prevention/recovery-pacing.jpg",
  },
};

export default function PreventionPage() {
  const { locale } = useKneura();
  const ui = locale.prevention;

  return (
    <div className="product-page max-w-5xl mx-auto space-y-8">
      <header className="page-header">
        <h1 className="page-title">{ui.pageTitle}</h1>
        <p className="page-subtitle">{ui.pageSubtitle}</p>
      </header>

      <ClinicalCallout tone="clinical" title={ui.educationalTitle}>
        {locale.exercisesUi.disclaimerBody}
      </ClinicalCallout>

      <div className="space-y-5">
        {PREVENTION_MODULES.map((mod) => {
          const photo = PREVENTION_PHOTOS[mod.id as PreventionModuleId];
          const localizedModule = ui.modules[mod.id as PreventionModuleId];
          return (
            <section key={mod.id} className={`grid gap-6 rounded-2xl border border-blue-200/70 bg-white/95 p-5 shadow-sm sm:p-6 ${photo ? "md:grid-cols-[minmax(0,1fr)_260px]" : ""}`}>
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#0F766E]">{localizedModule.category}</p>
                    <h2 className="section-heading mt-1">{localizedModule.title}</h2>
                  </div>
                  {mod.relatedExerciseSlug && (
                    <Link
                      href={`/exercises/${mod.relatedExerciseSlug}`}
                      className="secondary-button inline-flex items-center gap-1.5 text-xs"
                    >
                      <span>{ui.relatedDemo}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <p className="text-sm leading-6 text-[#374151]">{localizedModule.summary}</p>

                <ul className="space-y-2">
                  {localizedModule.keyFocusPoints.map((point: string) => (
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
                  <strong className="font-semibold text-[#111827]">{ui.practicalNoteLabel}</strong>{" "}
                  {localizedModule.practicalNote}
                </div>
              </div>
              {photo && (
                <div className="order-first h-44 w-full overflow-hidden rounded-xl border border-slate-200/80 shadow-sm md:order-last md:self-start">
                  <Image
                    src={photo.src}
                    alt={localizedModule.photoAlt}
                    width={1200}
                    height={800}
                    sizes="(min-width: 768px) 260px, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </section>
          );
        })}
      </div>

      <section className="surface-section flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="section-heading">{ui.reviewTitle}</h2>
          <p className="text-sm leading-6 text-[#6B7280]">{ui.reviewDescription}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/safety-screen" className="primary-button inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span>{ui.safetyLink}</span>
          </Link>
          <Link href="/exercises" className="secondary-button inline-flex items-center gap-1.5">
            <span>{ui.exerciseLibraryLink}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <p className="text-xs text-slate-500">
        <a href="/images/prevention/ATTRIBUTION.md" className="underline underline-offset-4 hover:text-slate-700">
          {ui.photoCredits}
        </a>
      </p>
    </div>
  );
}
