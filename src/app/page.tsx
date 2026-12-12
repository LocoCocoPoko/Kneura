"use client";

import React from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Dumbbell,
  HeartPulse,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { KNEURA_PILLARS, type PillarDefinition } from "@/data/pillars";
import { EXERCISE_GUIDES } from "@/data/exercises";
import { INJURY_GUIDES } from "@/data/injuries";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";

const PILLAR_ICONS: Record<PillarDefinition["id"], React.ReactNode> = {
  prevention: <Activity className="h-5 w-5 text-[#1E6F5C]" />,
  "movement-analysis": <Camera className="h-5 w-5 text-[#0F5C63]" />,
  recovery: <HeartPulse className="h-5 w-5 text-[#26537C]" />,
  accessibility: <Languages className="h-5 w-5 text-[#8A5A2B]" />,
};

export default function DashboardPage() {
  const { state, locale, hydrated } = useKneura();
  const displayedSessions = state.demoMode ? state.demoSessions : state.realSessions;
  const latestSession = displayedSessions[0];
  const d = locale.dashboard;

  return (
    <div className="space-y-8">
      {/* Clinical Overview Header Band */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-3 py-1 text-xs font-semibold text-[#0F5C63]">
              <span>{d.badge}</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {d.tagline}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {d.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/safety-screen"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B474D]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{d.ctaSafety}</span>
              </Link>
              <Link
                href="/injuries"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4" />
                <span>{d.ctaInjuries}</span>
              </Link>
              <Link
                href="/exercises"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Dumbbell className="h-4 w-4" />
                <span>{d.ctaExercises}</span>
              </Link>
            </div>
          </div>

          {/* Right Status Panel */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-[#F7F9FA] p-5 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {d.safetyStatusLabel}
              </p>
              {hydrated ? (
                <SafetyStatusBadge status={state.realSafety.status} />
              ) : (
                <span className="text-xs text-slate-500">...</span>
              )}
            </div>

            <div className="border-t border-slate-200 pt-3.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {d.loggedSessionsLabel}
                </p>
                {hydrated && state.demoMode && (
                  <span className="rounded bg-[#EAF4F5] border border-[#BDDDE0] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0F5C63]">
                    {d.sampleDemoBadge}
                  </span>
                )}
              </div>
              <p className="font-heading text-2xl font-bold text-slate-900">
                {hydrated ? displayedSessions.length : 0}{" "}
                <span className="text-sm font-normal text-slate-500">
                  {displayedSessions.length === 1
                    ? d.sessionsSingular
                    : d.sessionsPlural}
                </span>
              </p>
              <p className="text-xs text-slate-600">
                {hydrated && latestSession
                  ? `${d.latestPrefix} ${latestSession.exerciseName} (${latestSession.durationMinutes} min)`
                  : d.emptySessionsHint}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Four Pillars Grid */}
      <section aria-labelledby="four-pillars-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="four-pillars-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-slate-900"
            >
              {d.fourPillarsHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{d.fourPillarsSub}</p>
          </div>
          <span className="font-mono text-xs text-slate-500">{d.phaseTag}</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {KNEURA_PILLARS.map((pillar, index) => {
            const localizedPillar = d.pillars[pillar.id];
            return (
              <article
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.badgeBgClass}`}
                      >
                        {PILLAR_ICONS[pillar.id]}
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          0{index + 1}
                        </p>
                        <h3 className="font-heading text-lg font-bold text-slate-900">
                          {localizedPillar.title}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${pillar.badgeBgClass}`}
                    >
                      {localizedPillar.subtitle}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {localizedPillar.description}
                  </p>

                  <ul className="space-y-2 border-t border-slate-100 pt-3.5">
                    {localizedPillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${pillar.accentClass}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C63] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B474D]"
                  >
                    <span>{localizedPillar.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex flex-wrap gap-3">
                    {pillar.secondaryLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-xs font-semibold text-slate-600 hover:text-[#0F5C63]"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Educational & Exercise Jump Strip */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#26537C]">
                {d.injuryGuidesKicker}
              </p>
              <h2 className="font-heading text-lg font-bold text-slate-900">
                {d.injuryGuidesTitle}
              </h2>
            </div>
            <Link
              href="/injuries"
              className="text-xs font-semibold text-[#0F5C63] hover:underline"
            >
              {d.viewAllGuides}
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {INJURY_GUIDES.map((guide) => {
              const loc = locale.injuries[guide.slug];
              return (
                <Link
                  key={guide.slug}
                  href={`/injuries/${guide.slug}`}
                  className="flex items-center justify-between gap-3 py-3 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0F5C63]">
                      {loc.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">{loc.tagline}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F5C63] shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E6F5C]">
                {d.exerciseLibraryKicker}
              </p>
              <h2 className="font-heading text-lg font-bold text-slate-900">
                {d.exerciseLibraryTitle}
              </h2>
            </div>
            <Link
              href="/exercises"
              className="text-xs font-semibold text-[#0F5C63] hover:underline"
            >
              {d.viewAllExercises}
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {EXERCISE_GUIDES.map((exercise) => {
              const loc = locale.exercises[exercise.slug];
              return (
                <Link
                  key={exercise.slug}
                  href={`/exercises/${exercise.slug}`}
                  className="flex items-center justify-between gap-3 py-3 group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-[#0F5C63]">
                        {loc.name}
                      </p>
                      {exercise.phase2Supported && (
                        <span className="rounded bg-[#EAF4F5] px-1.5 py-0.5 text-[10px] font-semibold text-[#0F5C63]">
                          {d.cvBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {loc.shortPurpose}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F5C63] shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
