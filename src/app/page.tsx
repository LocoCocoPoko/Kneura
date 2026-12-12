"use client";

import React from "react";
import Link from "next/link";
import { Activity, ArrowRight, ArrowUpRight, BookOpen, Camera, Dumbbell, HeartPulse, Languages, ShieldCheck } from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { KNEURA_PILLARS, type PillarDefinition } from "@/data/pillars";
import { EXERCISE_GUIDES } from "@/data/exercises";
import { INJURY_GUIDES } from "@/data/injuries";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";
import { BiomechanicalRunner } from "@/components/diagrams/BiomechanicalRunner";
import { InjuryDiagram } from "@/components/diagrams/InjuryDiagram";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";

const PILLAR_ICONS: Record<PillarDefinition["id"], React.ReactNode> = {
  prevention: <Activity className="h-5 w-5" />,
  "movement-analysis": <Camera className="h-5 w-5" />,
  recovery: <HeartPulse className="h-5 w-5" />,
  accessibility: <Languages className="h-5 w-5" />,
};

const PILLAR_COLORS: Record<PillarDefinition["id"], string> = {
  prevention: "bg-blue-100 text-blue-700",
  "movement-analysis": "bg-cyan-100 text-cyan-700",
  recovery: "bg-orange-100 text-orange-700",
  accessibility: "bg-violet-100 text-violet-700",
};

export default function DashboardPage() {
  const { state, locale, hydrated } = useKneura();
  const displayedSessions = state.demoMode ? state.demoSessions : state.realSessions;
  const latestSession = displayedSessions[0];
  const recentSessions = hydrated ? displayedSessions.slice(0, 8).reverse() : [];
  const loggedCount = hydrated ? displayedSessions.length : 0;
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
    <div>
      <section className="home-hero text-white" aria-labelledby="hero-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.15fr_1fr_0.85fr] lg:gap-6 lg:pb-24 lg:pt-12">
          <div className="relative z-10 max-w-lg">
            <p className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-100">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
              {isMalayalam ? "ബന്ധിപ്പിച്ച മുട്ട് ആരോഗ്യ പരിചരണം" : "Knee health, connected"}
            </p>
            <h1 id="hero-heading" className={`font-heading font-semibold tracking-[-0.045em] ${isMalayalam ? "text-4xl leading-[1.35] xl:text-5xl" : "text-5xl leading-[1.06] sm:text-6xl xl:text-[64px]"}`}>
              {isMalayalam ? d.tagline : <><span className="block">Protect.</span><span className="block">Understand.</span><span className="block">Recover.</span></>}
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/85 sm:text-base">{d.fourPillarsSub}</p>
            <Link
              href={safetyComplete ? "/movement-analysis" : "/safety-screen"}
              className="mt-7 inline-flex max-w-full items-center gap-3 rounded-full border border-white/40 bg-white/20 px-5 py-3 text-sm font-semibold shadow-sm backdrop-blur-lg transition-colors hover:bg-white/30"
            >
              {safetyComplete
                ? isMalayalam ? "ചലന വിശകലനം തുറക്കുക" : "Open Movement Lab"
                : isMalayalam ? "സുരക്ഷാ പരിശോധന തുടങ്ങുക" : "Start Safety Check"}
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
            <p className="mt-4 max-w-sm text-[11px] leading-relaxed text-white/75">
              {isMalayalam ? "വിദ്യാഭ്യാസ സഹായം. നിങ്ങളുടെ ആരോഗ്യ വിദഗ്ധൻ അംഗീകരിച്ച പദ്ധതി പിന്തുടരുക." : "Educational support. Follow your clinician-approved plan."}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none">
            <BiomechanicalRunner isMalayalam={isMalayalam} />
            <p className="mt-1 text-center text-[10px] uppercase tracking-[0.18em] text-white/70">
              {isMalayalam ? "ചലനത്തിന്റെ ചിത്രീകരണം · തത്സമയ വിശകലനമല്ല" : "Movement, illustrated · not live analysis"}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <article data-testid="angle-range-hud" className="rounded-2xl border border-white/30 bg-white/15 p-5 text-white shadow-sm backdrop-blur-lg">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xs font-medium text-white/85">{isMalayalam ? "മുട്ടിന്റെ കോണിന്റെ പരിധി" : "Knee Angle Range"}</h2>
                <Activity className="h-4 w-4 text-cyan-100" aria-hidden="true" />
              </div>
              <p className="mt-4 whitespace-nowrap text-3xl font-medium tracking-tight tabular-nums xl:text-[34px]">92° <span className="px-1 text-cyan-100/80">→</span> 168°</p>
              <svg viewBox="0 0 240 44" className="mt-4 h-9 w-full" aria-hidden="true" fill="none">
                <path d="M8 34 Q120 -20 232 34" stroke="white" strokeOpacity="0.25" strokeWidth="2" />
                <path d="M36 23 Q120 -6 206 23" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" />
                <circle cx="36" cy="23" r="3" fill="white" /><circle cx="206" cy="23" r="3" fill="#A5F3FC" />
              </svg>
              <p className="mt-2 text-[10px] leading-relaxed text-white/80">{isMalayalam ? "ചിത്രീകരണം മാത്രം · അളവോ നിർദ്ദേശിച്ച പരിധിയോ അല്ല" : "Illustrative only · not measured or a prescribed range"}</p>
            </article>
            <article data-testid="session-adherence-hud" className="rounded-2xl border border-white/30 bg-white/15 p-5 text-white shadow-sm backdrop-blur-lg">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xs font-medium text-white/85">{isMalayalam ? "സെഷൻ പാലനം" : "Session Adherence"}</h2>
                <HeartPulse className="h-4 w-4 text-cyan-100" aria-hidden="true" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span data-testid="logged-session-count" className="text-4xl font-medium tracking-tight tabular-nums">{loggedCount}</span>
                <span className="text-xs text-white/85">{isMalayalam ? "രേഖപ്പെടുത്തിയ സെഷനുകൾ" : loggedCount === 1 ? "session logged" : "sessions logged"}</span>
              </div>
              <div className="mt-3 flex h-16 items-end gap-2" aria-hidden="true">
                {recentSessions.length > 0 ? recentSessions.map((session) => (
                  <span key={session.id} className={`min-w-0 flex-1 rounded-full ${session.completed ? "bg-cyan-100/90" : "border border-white/50 bg-white/20"}`}
                    style={{ height: `${Math.max(24, Math.min(64, session.durationMinutes * 4))}px` }} />
                )) : Array.from({ length: 8 }, (_, index) => <span key={index} className="h-2 flex-1 rounded-full bg-white/20" />)}
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-white/80">
                {hydrated && state.demoMode ? d.sampleDemoBadge : isMalayalam ? "നിങ്ങളുടെ യഥാർത്ഥ രേഖകൾ" : "Your real logged records"}
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-white/75">
                {recentSessions.length > 0
                  ? isMalayalam ? "സമീപകാല സെഷനുകൾ · നിറച്ചത്: പൂർത്തിയായി · ഔട്ട്‌ലൈൻ: ഭാഗികം · ഉയരം: ദൈർഘ്യം" : "Recent sessions · solid: complete · outline: partial · bar height: duration"
                  : d.emptySessionsHint}
              </p>
              <ul className="sr-only">
                {recentSessions.map((session) => <li key={session.id}>{session.exerciseName}, {session.durationMinutes} {isMalayalam ? "മിനിറ്റ്" : "minutes"}, {session.completed ? isMalayalam ? "പൂർത്തിയായി" : "completed" : isMalayalam ? "ഭാഗികം" : "partial"}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pb-4 pt-7 sm:px-6 lg:pt-8">
        <section aria-label={isMalayalam ? "നിലവിലെ സുരക്ഷയും സെഷനുകളും" : "Current safety and session status"} className="home-elevated-card flex flex-col gap-3 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <div className="flex flex-wrap items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>{d.safetyStatusLabel}</span>
            {hydrated ? <SafetyStatusBadge status={state.realSafety.status} /> : <span>…</span>}
          </div>
          <span className="min-w-0 flex-1 tabular-nums">
            {hydrated && latestSession
              ? `${d.latestPrefix} ${latestSession.exerciseName} (${latestSession.durationMinutes} min)`
              : d.emptySessionsHint}
          </span>
          <Link href="/recovery" className="inline-flex items-center gap-1.5 self-start font-medium text-blue-700 sm:self-auto">{locale.nav.recovery}<ArrowRight className="h-3.5 w-3.5" /></Link>
        </section>

        <section aria-labelledby="four-pillars-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="four-pillars-heading" className="section-heading text-lg">{d.fourPillarsHeading}</h2>
            <span className="text-xs text-slate-500">{d.phaseTag}</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KNEURA_PILLARS.map((pillar) => {
              const localizedPillar = d.pillars[pillar.id];
              return (
                <article key={pillar.id} className="home-elevated-card group flex flex-col transition-colors">
                  <Link href={pillar.href} className="block flex-1 p-5" aria-label={localizedPillar.ctaLabel}>
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${PILLAR_COLORS[pillar.id]}`}>{PILLAR_ICONS[pillar.id]}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-700" />
                    </div>
                    <h3 className="section-heading mb-2">{localizedPillar.title}</h3>
                    <p className="text-xs leading-6 text-slate-500">{localizedPillar.description}</p>
                  </Link>
                  <div className="mx-5 flex flex-wrap gap-x-3 gap-y-2 border-t border-blue-100 pb-5 pt-4">
                    {pillar.secondaryLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="text-[11px] font-medium text-blue-700 underline-offset-4 hover:underline">{secondaryLabel(link.href)}</Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2" aria-label={isMalayalam ? "വിദ്യാഭ്യാസ മാർഗ്ഗനിർദ്ദേശങ്ങൾ" : "Guides and exercises"}>
          <div className="home-elevated-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 p-5 sm:p-6">
              <h2 className="section-heading flex items-center gap-2"><span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-700"><BookOpen className="h-4 w-4" /></span>{d.injuryGuidesTitle}</h2>
              <Link href="/injuries" className="text-xs font-medium text-blue-700 hover:underline">{d.viewAllGuides}</Link>
            </div>
            <div className="divide-y divide-blue-100 px-5 sm:px-6">
              {INJURY_GUIDES.map((guide) => {
                const loc = locale.injuries[guide.slug];
                return (
                  <div key={guide.slug} className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
                    <div className="w-full shrink-0 sm:w-48">
                      <InjuryDiagram slug={guide.slug} imageHref={`/injuries/${guide.slug}`} />
                    </div>
                    <Link href={`/injuries/${guide.slug}`} className="group flex min-w-0 flex-1 items-center gap-3 py-2">
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">{loc.title}</h3>
                        <p className="text-xs leading-relaxed text-slate-500">{loc.tagline}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="home-elevated-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 p-5 sm:p-6">
              <h2 className="section-heading flex items-center gap-2"><span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-700"><Dumbbell className="h-4 w-4" /></span>{d.exerciseLibraryTitle}</h2>
              <Link href="/exercises" className="text-xs font-medium text-blue-700 hover:underline">{d.viewAllExercises}</Link>
            </div>
            <div className="divide-y divide-blue-100 px-5 sm:px-6">
              {EXERCISE_GUIDES.map((exercise) => {
                const loc = locale.exercises[exercise.slug];
                return (
                  <Link key={exercise.slug} href={`/exercises/${exercise.slug}`} className="group flex items-center gap-4 py-5">
                    <div aria-hidden="true" className="w-24 shrink-0 overflow-hidden rounded-xl border border-blue-100 sm:w-32"><ExerciseDiagram slug={exercise.slug} /></div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">{loc.name}</h3>
                        {exercise.phase2Supported && <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[9px] font-medium text-cyan-700">{d.cvBadge}</span>}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-500">{loc.shortPurpose}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
