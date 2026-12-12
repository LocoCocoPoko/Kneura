"use client";

import React from "react";
import Link from "next/link";
import { Activity, ArrowRight, BookOpen, Camera, Dumbbell, HeartPulse, Languages, ShieldCheck } from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { KNEURA_PILLARS, type PillarDefinition } from "@/data/pillars";
import { EXERCISE_GUIDES } from "@/data/exercises";
import { INJURY_GUIDES } from "@/data/injuries";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";

const PILLAR_ICONS: Record<PillarDefinition["id"], React.ReactNode> = {
  prevention: <Activity className="h-5 w-5" />,
  "movement-analysis": <Camera className="h-5 w-5" />,
  recovery: <HeartPulse className="h-5 w-5" />,
  accessibility: <Languages className="h-5 w-5" />,
};

export default function DashboardPage() {
  const { state, locale, hydrated } = useKneura();
  const displayedSessions = state.demoMode ? state.demoSessions : state.realSessions;
  const latestSession = displayedSessions[0];
  const d = locale.dashboard;
  const isMalayalam = locale.code === "ml-IN";
  const safetyComplete = hydrated && state.realSafety.status === "CONTINUE";

  const secondaryLabel = (href: string) => {
    if (href === "/injuries") return locale.nav.injuryEducation;
    if (href === "/exercises") return locale.nav.exercises;
    if (href === "/safety-screen") return locale.nav.safetyGate;
    if (href === "/exercises/sit-to-stand") return locale.exercises["sit-to-stand"].name;
    return locale.nav.dashboard;
  };

  return (
    <div className="product-page">
      <section className="page-header">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="space-y-2">
            <h1 className="page-title">{d.tagline}</h1>
            <p className="page-subtitle max-w-none">{d.fourPillarsSub}</p>
          </div>
          <Link
            href={safetyComplete ? "/movement-analysis" : "/safety-screen"}
            className="primary-button shrink-0 self-start whitespace-nowrap"
          >
            {safetyComplete ? <Camera className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
            {safetyComplete
              ? isMalayalam ? "ചലന വിശകലനം തുറക്കുക" : "Open Movement Lab"
              : isMalayalam ? "സുരക്ഷാ പരിശോധന തുടങ്ങുക" : "Start Safety Check"}
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span>{d.safetyStatusLabel}</span>
            {hydrated ? <SafetyStatusBadge status={state.realSafety.status} /> : <span>…</span>}
          </div>
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            <span className="font-medium text-slate-900">{hydrated ? displayedSessions.length : 0}</span>
            <span>{displayedSessions.length === 1 ? d.sessionsSingular : d.sessionsPlural}</span>
            {hydrated && state.demoMode && <span className="border-l border-slate-200 pl-2">{d.sampleDemoBadge}</span>}
          </div>
          <span className="tabular-nums">
            {hydrated && latestSession
              ? `${d.latestPrefix} ${latestSession.exerciseName} (${latestSession.durationMinutes} min)`
              : d.emptySessionsHint}
          </span>
        </div>
      </section>

      <section aria-labelledby="four-pillars-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="four-pillars-heading" className="section-heading">{d.fourPillarsHeading}</h2>
          <span className="text-xs text-slate-500">{d.phaseTag}</span>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 md:grid-cols-2">
          {KNEURA_PILLARS.map((pillar) => {
            const localizedPillar = d.pillars[pillar.id];
            return (
              <article key={pillar.id} className="group flex flex-col bg-white transition-colors hover:bg-slate-50">
                <Link href={pillar.href} className="block flex-1 p-5 sm:p-6" aria-label={localizedPillar.ctaLabel}>
                  <div className="mb-3 flex items-center gap-3 text-slate-500">
                    {PILLAR_ICONS[pillar.id]}
                    <h3 className="section-heading flex-1">{localizedPillar.title}</h3>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="text-sm leading-relaxed text-slate-500">{localizedPillar.description}</p>
                </Link>
                <div className="flex flex-wrap gap-x-4 gap-y-2 px-5 pb-5 sm:px-6 sm:pb-6">
                  {pillar.secondaryLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-xs font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline">
                      {secondaryLabel(link.href)}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2" aria-label={isMalayalam ? "വിദ്യാഭ്യാസ മാർഗ്ഗനിർദ്ദേശങ്ങൾ" : "Guides and exercises"}>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="section-heading flex items-center gap-2"><BookOpen className="h-4 w-4 text-slate-500" />{d.injuryGuidesTitle}</h2>
            <Link href="/injuries" className="text-xs font-medium text-slate-500 hover:text-slate-900">{d.viewAllGuides}</Link>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {INJURY_GUIDES.map((guide) => {
              const loc = locale.injuries[guide.slug];
              return (
                <Link key={guide.slug} href={`/injuries/${guide.slug}`} className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-slate-50">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-900">{loc.title}</p>
                    <p className="text-xs leading-relaxed text-slate-500">{loc.tagline}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-900" />
                </Link>
              );
            })}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="section-heading flex items-center gap-2"><Dumbbell className="h-4 w-4 text-slate-500" />{d.exerciseLibraryTitle}</h2>
            <Link href="/exercises" className="text-xs font-medium text-slate-500 hover:text-slate-900">{d.viewAllExercises}</Link>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {EXERCISE_GUIDES.map((exercise) => {
              const loc = locale.exercises[exercise.slug];
              return (
                <Link key={exercise.slug} href={`/exercises/${exercise.slug}`} className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-slate-50">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-slate-900">{loc.name}</p>
                      {exercise.phase2Supported && <span className="text-[10px] text-slate-500">{d.cvBadge}</span>}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500">{loc.shortPurpose}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-900" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
