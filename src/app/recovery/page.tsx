"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Dumbbell,
  HeartPulse,
  PlusCircle,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { EXERCISE_GUIDES, type ExerciseSlug } from "@/data/exercises";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";
import { RecoveryCharts } from "@/components/recovery/RecoveryCharts";

const fieldClassName =
  "w-full rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15";
const labelClassName = "mb-1 block text-xs font-medium text-[#4B5563]";

export default function RecoveryPage() {
  const {
    state,
    locale,
    hydrated,
    setDemoMode,
    resetDemoData,
    logRecoveryExerciseEntry,
    logPainEntry,
    logMobilityEntry,
  } = useKneura();

  const ui = locale.recovery;
  const [selectedRecoveryTab, setSelectedRecoveryTab] = useState<"personal" | "sample" | null>(null);
  const hasPersonalEntries =
    state.realSessions.length + state.realPainLogs.length + state.realMobilityLogs.length > 0;
  const isDemoMode = hydrated && state.demoMode;
  const isSampleView = hydrated && (
    state.demoMode ||
    selectedRecoveryTab === "sample" ||
    (selectedRecoveryTab === null && !hasPersonalEntries)
  );

  const sessions = isSampleView ? state.demoSessions : state.realSessions;
  const painLogs = isSampleView ? state.demoPainLogs : state.realPainLogs;
  const mobilityLogs = isSampleView ? state.demoMobilityLogs : state.realMobilityLogs;

  // Exercise log form state
  const [exSlug, setExSlug] = useState<ExerciseSlug>("sit-to-stand");
  const [exCompleted, setExCompleted] = useState<boolean>(true);
  const [exDuration, setExDuration] = useState<number>(10);
  const [exReps, setExReps] = useState<string>("");
  const [exNote, setExNote] = useState<string>("");

  // Subjective pain form state (0-10)
  const [painScore, setPainScore] = useState<number>(2);
  const [painNotes, setPainNotes] = useState<string>("");

  // Everyday mobility note form state
  const [mobilityNote, setMobilityNote] = useState<string>("");
  const [mobilityObs, setMobilityObs] = useState<string>("");

  // Confirmation feedback
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const completedCount = sessions.filter((s) => s.completed).length;
  const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);
  const adherencePct =
    sessions.length > 0 ? Math.round((completedCount / sessions.length) * 100) : 0;
  const latestPain = painLogs[0] ?? null;

  const handleSaveExercise = (e: React.FormEvent) => {
    e.preventDefault();
    const exName = locale.exercises[exSlug].name;
    const parsedReps =
      exReps.trim() !== "" && Number.isFinite(Number(exReps))
        ? Math.max(0, Math.min(500, Math.round(Number(exReps))))
        : undefined;

    logRecoveryExerciseEntry({
      exerciseSlug: exSlug,
      exerciseName: exName,
      completed: exCompleted,
      durationMinutes: exDuration,
      repetitions: parsedReps,
      clinicianPlanNote: exNote,
      targetSample: isDemoMode,
    });
    setExReps("");
    setExNote("");
    setSavedNotice(`${ui.savedToast} (${exName})`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleSavePain = (e: React.FormEvent) => {
    e.preventDefault();
    logPainEntry(painScore, painNotes, isDemoMode);
    setPainNotes("");
    setSavedNotice(`${ui.savedToast} (${painScore}/10)`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleSaveMobility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobilityNote.trim()) return;
    logMobilityEntry(mobilityNote, mobilityObs, isDemoMode);
    setMobilityNote("");
    setMobilityObs("");
    setSavedNotice(ui.savedToast);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  return (
    <div className="product-page mx-auto max-w-6xl">
      <header className="page-header">
        <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="page-title">{ui.pageTitle}</h1>
        <p className="page-subtitle mt-2">{ui.pageSubtitle}</p>
      </header>

      {/* Personal vs illustrative sample data switcher */}
      <section className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] py-4">
        <div
          role="tablist"
          aria-label={ui.dataSourceLabel}
          className="inline-flex gap-1 rounded-full bg-slate-200/80 p-1"
        >
          <button
            type="button"
            role="tab"
            data-testid="recovery-tab-personal"
            aria-selected={!isSampleView}
            onClick={() => {
              setSelectedRecoveryTab("personal");
              setDemoMode(false);
            }}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              !isSampleView
                ? "bg-[#0F766E] text-white shadow-sm"
                : "text-slate-700 hover:bg-white/60"
            }`}
          >
            {ui.personalDataTab} ({hydrated ? state.realSessions.length : 0})
          </button>
          <button
            type="button"
            role="tab"
            data-testid="recovery-tab-sample"
            aria-selected={isSampleView}
            onClick={() => {
              setSelectedRecoveryTab("sample");
              setDemoMode(true);
            }}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isSampleView
                ? "bg-[#0F766E] text-white shadow-sm"
                : "text-slate-700 hover:bg-white/60"
            }`}
          >
            {ui.sampleDataTab}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6B7280]">{locale.dashboard.safetyStatusLabel}:</span>
          {hydrated && <SafetyStatusBadge status={state.realSafety.status} />}
        </div>
      </section>

      {/* Persistent prominent sample recovery data banner (strictly isolated) */}
      {isSampleView && (
        <section
          role="status"
          data-testid="sample-recovery-banner"
          className="neutral-strip flex flex-wrap items-start justify-between gap-3"
        >
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#111827]">{ui.sampleBannerTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
              {ui.sampleBannerBody}
            </p>
          </div>
          <button
            type="button"
            data-testid="reset-sample-recovery-btn"
            onClick={resetDemoData}
            className="secondary-button inline-flex shrink-0 items-center gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.resetSampleButton}</span>
          </button>
        </section>
      )}

      {savedNotice && (
        <div role="status" className="neutral-strip text-sm font-medium text-[#111827]">
          {savedNotice}
        </div>
      )}

      {/* Factual summary metrics; this is not a medical recovery score. */}
      <section aria-label={ui.adherenceCardTitle} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-start justify-between gap-3">
            <p className="text-xs font-medium text-[#6B7280]">{ui.adherenceCardTitle}</p>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold tabular-nums text-[#111827]">
            {hydrated ? `${completedCount} / ${sessions.length}` : "0 / 0"}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            {sessions.length > 0
              ? `${adherencePct}% ${ui.completedSessionsLabel}`
              : ui.emptySessions}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-start justify-between gap-3">
            <p className="text-xs font-medium text-[#6B7280]">{ui.totalDurationLabel}</p>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold tabular-nums text-[#111827]">
            {hydrated ? `${totalMinutes} ${ui.minuteUnit}` : `0 ${ui.minuteUnit}`}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            {sessions.length} {locale.dashboard.sessionsPlural}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-start justify-between gap-3">
            <p className="text-xs font-medium text-[#6B7280]">{ui.latestPainLabel}</p>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
              <HeartPulse className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold tabular-nums text-[#111827]">
            {hydrated && latestPain ? `${latestPain.score} / 10` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            {hydrated && latestPain
              ? new Date(latestPain.recordedAt).toLocaleDateString(locale.code, {
                  day: "numeric",
                  month: "short",
                })
              : ui.emptyPain}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-start justify-between gap-3">
            <p className="text-xs font-medium text-[#6B7280]">{ui.mobilityLogTitle}</p>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-700">
              <Dumbbell className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p className="mt-2 font-heading text-2xl font-semibold tabular-nums text-[#111827]">
            {hydrated ? mobilityLogs.length : 0}
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            {mobilityLogs[0]?.note ? mobilityLogs[0].note.slice(0, 46) : ui.emptyMobility}
          </p>
        </article>
      </section>

      <RecoveryCharts
        sessions={hydrated ? sessions : []}
        painLogs={hydrated ? painLogs : []}
        isSample={isSampleView}
      />

      {/* Exercise, subjective pain, and everyday mobility logging forms */}
      <section className="surface-section grid gap-x-6 gap-y-8 lg:grid-cols-3">
        <form onSubmit={handleSaveExercise} className="space-y-4 border-t border-[#E5E7EB] pt-5">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
            <h2 className="section-heading">{ui.logExerciseTitle}</h2>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="rec-ex-select" className={labelClassName}>{ui.exerciseFieldLabel}</label>
              <select
                id="rec-ex-select"
                value={exSlug}
                onChange={(e) => setExSlug(e.target.value as ExerciseSlug)}
                className={fieldClassName}
              >
                {EXERCISE_GUIDES.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>{locale.exercises[ex.slug].name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="rec-ex-status" className={labelClassName}>{ui.statusFieldLabel}</label>
                <select
                  id="rec-ex-status"
                  value={exCompleted ? "completed" : "not-completed"}
                  onChange={(e) => setExCompleted(e.target.value === "completed")}
                  className={fieldClassName}
                >
                  <option value="completed">{ui.completedOption}</option>
                  <option value="not-completed">{ui.notCompletedOption}</option>
                </select>
              </div>
              <div>
                <label htmlFor="rec-ex-dur" className={labelClassName}>{ui.durationFieldLabel}</label>
                <input
                  id="rec-ex-dur"
                  type="number"
                  min={1}
                  max={120}
                  value={exDuration}
                  onChange={(e) => setExDuration(Number(e.target.value) || 1)}
                  className={fieldClassName}
                />
              </div>
            </div>

            <div>
              <label htmlFor="rec-ex-reps" className={labelClassName}>{ui.repsFieldLabel}</label>
              <input
                id="rec-ex-reps"
                type="number"
                min={0}
                max={500}
                placeholder={ui.repetitionsPlaceholder}
                value={exReps}
                onChange={(e) => setExReps(e.target.value)}
                className={fieldClassName}
              />
            </div>

            <div>
              <label htmlFor="rec-ex-note" className={labelClassName}>{ui.notesFieldLabel}</label>
              <input
                id="rec-ex-note"
                type="text"
                maxLength={200}
                value={exNote}
                onChange={(e) => setExNote(e.target.value)}
                className={fieldClassName}
              />
            </div>
          </div>

          <button type="submit" className="primary-button inline-flex w-full items-center justify-center gap-1.5 text-xs">
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.saveExerciseButton}</span>
          </button>
        </form>

        <form onSubmit={handleSavePain} className="space-y-4 border-t border-[#E5E7EB] pt-5">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
            <h2 className="section-heading">{ui.painLogTitle}</h2>
          </div>

          <p className="neutral-strip text-xs leading-relaxed text-[#4B5563]">{ui.painDisclaimer}</p>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#374151]">
              <label htmlFor="rec-pain-slider">{ui.painScoreLabel}</label>
              <span className="font-mono tabular-nums text-sm font-semibold text-[#111827]">{painScore} / 10</span>
            </div>
            <input
              id="rec-pain-slider"
              data-testid="pain-score-slider"
              type="range"
              min={0}
              max={10}
              step={1}
              value={painScore}
              onChange={(e) => setPainScore(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
            <div className="flex justify-between font-mono text-[10px] text-[#6B7280]">
              <span>0</span><span>5</span><span>10</span>
            </div>
          </div>

          <div>
            <label htmlFor="rec-pain-notes" className={labelClassName}>{ui.notesFieldLabel}</label>
            <textarea
              id="rec-pain-notes"
              rows={2}
              maxLength={240}
              value={painNotes}
              onChange={(e) => setPainNotes(e.target.value)}
              className={fieldClassName}
            />
          </div>

          <button
            type="submit"
            data-testid="save-pain-btn"
            className="primary-button inline-flex w-full items-center justify-center gap-1.5 text-xs"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.savePainButton}</span>
          </button>
        </form>

        <form onSubmit={handleSaveMobility} className="space-y-4 border-t border-[#E5E7EB] pt-5">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
            <h2 className="section-heading">{ui.mobilityLogTitle}</h2>
          </div>

          <p className="neutral-strip text-xs leading-relaxed text-[#4B5563]">{ui.mobilityDisclaimer}</p>

          <div>
            <label htmlFor="rec-mob-note" className={labelClassName}>{ui.mobilityNoteLabel}</label>
            <input
              id="rec-mob-note"
              data-testid="mobility-note-input"
              type="text"
              required
              maxLength={200}
              placeholder={ui.mobilityPlaceholder}
              value={mobilityNote}
              onChange={(e) => setMobilityNote(e.target.value)}
              className={fieldClassName}
            />
          </div>

          <div>
            <label htmlFor="rec-mob-obs" className={labelClassName}>{ui.mobilityObservationsLabel}</label>
            <textarea
              id="rec-mob-obs"
              rows={2}
              maxLength={240}
              value={mobilityObs}
              onChange={(e) => setMobilityObs(e.target.value)}
              className={fieldClassName}
            />
          </div>

          <button
            type="submit"
            data-testid="save-mobility-btn"
            className="primary-button inline-flex w-full items-center justify-center gap-1.5 text-xs"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.saveMobilityButton}</span>
          </button>
        </form>
      </section>

      {/* Exercise, pain, and mobility history */}
      <section className="surface-section grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <h2 className="section-heading">{ui.exerciseHistoryTitle}</h2>
            <span className="font-mono text-xs tabular-nums text-[#6B7280]">{hydrated ? sessions.length : 0}</span>
          </div>

          {!hydrated || sessions.length === 0 ? (
            <p className="border-t border-[#E5E7EB] py-4 text-sm text-[#6B7280]">{ui.emptySessions}</p>
          ) : (
            <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {sessions.map((session) => (
                <li key={session.id} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-sm font-semibold text-[#111827]">
                        {locale.exercises[session.exerciseSlug]?.name ?? session.exerciseName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#4B5563]">
                        {session.completed ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : <XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                        {session.completed ? ui.completedOption : ui.notCompletedOption}
                      </span>
                      {session.repetitions !== undefined && (
                        <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                          {session.repetitions} {ui.repetitionUnit}
                        </span>
                      )}
                      {session.isSample && (
                        <span className="text-[10px] font-medium uppercase tracking-wide text-[#6B7280]">
                          {ui.sampleBadge}
                        </span>
                      )}
                    </div>
                    {session.clinicianPlanNote && <p className="text-xs text-[#6B7280]">{session.clinicianPlanNote}</p>}
                  </div>
                  <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-[#6B7280]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {session.durationMinutes}{ui.minuteUnitShort}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {new Date(session.completedAt).toLocaleDateString(locale.code, { day: "numeric", month: "short" })}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-3">
            <h2 className="section-heading">{ui.painLogTitle}</h2>
            {!hydrated || painLogs.length === 0 ? (
              <p className="border-t border-[#E5E7EB] py-3 text-sm text-[#6B7280]">{ui.emptyPain}</p>
            ) : (
              <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {painLogs.map((entry) => (
                  <li key={entry.id} className="space-y-1 py-3 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono font-semibold tabular-nums text-[#111827]">{entry.score} / 10</span>
                      <span className="font-mono text-[#6B7280]">{new Date(entry.recordedAt).toLocaleDateString(locale.code, { day: "numeric", month: "short" })}</span>
                    </div>
                    {entry.notes && <p className="text-[#4B5563]">{entry.notes}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="section-heading">{ui.mobilityLogTitle}</h2>
            {!hydrated || mobilityLogs.length === 0 ? (
              <p className="border-t border-[#E5E7EB] py-3 text-sm text-[#6B7280]">{ui.emptyMobility}</p>
            ) : (
              <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                {mobilityLogs.map((entry) => (
                  <li key={entry.id} className="space-y-1 py-3 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-[#111827]">{entry.note}</span>
                      <span className="shrink-0 font-mono text-[#6B7280]">{new Date(entry.recordedAt).toLocaleDateString(locale.code, { day: "numeric", month: "short" })}</span>
                    </div>
                    {entry.observations && <p className="text-[#4B5563]">{entry.observations}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <nav aria-label={ui.relatedResourcesLabel} className="grid gap-x-6 gap-y-0 md:grid-cols-3">
        <Link href="/injuries" className="guide-tile flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 text-sm font-medium text-[#111827]">
            <BookOpen className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />{locale.nav.injuryEducation}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" aria-hidden="true" />
        </Link>
        <Link href="/exercises" className="guide-tile flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 text-sm font-medium text-[#111827]">
            <Dumbbell className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />{locale.nav.exercises}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" aria-hidden="true" />
        </Link>
        <Link href="/safety-screen" className="guide-tile flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 text-sm font-medium text-[#111827]">
            <ShieldCheck className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />{locale.nav.safetyGate}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
