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
  const isSampleView = hydrated && state.demoMode;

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
      targetSample: isSampleView,
    });
    setExReps("");
    setExNote("");
    setSavedNotice(`${ui.savedToast} (${exName})`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleSavePain = (e: React.FormEvent) => {
    e.preventDefault();
    logPainEntry(painScore, painNotes, isSampleView);
    setPainNotes("");
    setSavedNotice(`${ui.savedToast} (${painScore}/10)`);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleSaveMobility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobilityNote.trim()) return;
    logMobilityEntry(mobilityNote, mobilityObs, isSampleView);
    setMobilityNote("");
    setMobilityObs("");
    setSavedNotice(ui.savedToast);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C6D9EC] bg-[#EDF3F9] px-3 py-1 text-xs font-semibold text-[#26537C]">
          <HeartPulse className="h-3.5 w-3.5" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          {ui.pageTitle}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          {ui.pageSubtitle}
        </p>
      </header>

      {/* Personal vs Illustrative Sample Data Switcher */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Recovery data source"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            data-testid="recovery-tab-personal"
            aria-selected={!isSampleView}
            onClick={() => setDemoMode(false)}
            className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              !isSampleView
                ? "bg-[#0F5C63] text-white shadow-xs"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            {ui.personalDataTab} ({hydrated ? state.realSessions.length : 0})
          </button>
          <button
            type="button"
            role="tab"
            data-testid="recovery-tab-sample"
            aria-selected={isSampleView}
            onClick={() => setDemoMode(true)}
            className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              isSampleView
                ? "bg-[#0F5C63] text-white shadow-xs"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            {ui.sampleDataTab}
          </button>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <span className="text-slate-500 font-medium">{locale.dashboard.safetyStatusLabel}:</span>
          {hydrated && <SafetyStatusBadge status={state.realSafety.status} />}
        </div>
      </section>

      {/* Persistent Prominent Sample Recovery Data Banner (strictly isolated) */}
      {isSampleView && (
        <section
          role="status"
          data-testid="sample-recovery-banner"
          className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-md bg-amber-900 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-white">
              {ui.sampleBannerTitle}
            </span>
            <button
              type="button"
              data-testid="reset-sample-recovery-btn"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{ui.resetSampleButton}</span>
            </button>
          </div>
          <p className="text-sm text-amber-950 leading-relaxed">
            {ui.sampleBannerBody}
          </p>
        </section>
      )}

      {/* Save toast */}
      {savedNotice && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900"
        >
          {savedNotice}
        </div>
      )}

      {/* Summary KPI Strip (Strictly factual adherence/counts — NO medical recovery score) */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {ui.adherenceCardTitle}
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-slate-900">
            {hydrated ? `${completedCount} / ${sessions.length}` : "0 / 0"}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {sessions.length > 0 ? `${adherencePct}% ${ui.completedSessionsLabel}` : ui.emptySessions}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {ui.totalDurationLabel}
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-slate-900">
            {hydrated ? `${totalMinutes} min` : "0 min"}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {sessions.length} {locale.dashboard.sessionsPlural}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {ui.latestPainLabel}
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-slate-900">
            {hydrated && latestPain ? `${latestPain.score} / 10` : "—"}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {hydrated && latestPain
              ? new Date(latestPain.recordedAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })
              : ui.emptyPain}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {ui.mobilityLogTitle}
          </p>
          <p className="mt-1.5 font-heading text-2xl font-bold text-slate-900">
            {hydrated ? mobilityLogs.length : 0}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {mobilityLogs[0]?.note ? mobilityLogs[0].note.slice(0, 46) : ui.emptyMobility}
          </p>
        </div>
      </section>

      {/* Responsive Progress Charts */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <RecoveryCharts
          sessions={hydrated ? sessions : []}
          painLogs={hydrated ? painLogs : []}
          isSample={isSampleView}
        />
      </section>

      {/* Three Logging Forms: Exercise, Subjective Pain (0-10), Everyday Mobility */}
      <section className="grid gap-5 lg:grid-cols-3">
        {/* Form 1: Log Exercise Entry */}
        <form
          onSubmit={handleSaveExercise}
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5"
        >
          <div className="flex items-center gap-2 text-[#0F5C63]">
            <Dumbbell className="h-4 w-4" />
            <h2 className="font-heading text-base font-bold text-slate-900">
              {ui.logExerciseTitle}
            </h2>
          </div>

          <div className="space-y-2.5">
            <div>
              <label
                htmlFor="rec-ex-select"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                {ui.exerciseFieldLabel}
              </label>
              <select
                id="rec-ex-select"
                value={exSlug}
                onChange={(e) => setExSlug(e.target.value as ExerciseSlug)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                {EXERCISE_GUIDES.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>
                    {locale.exercises[ex.slug].name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="rec-ex-status"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  {ui.statusFieldLabel}
                </label>
                <select
                  id="rec-ex-status"
                  value={exCompleted ? "completed" : "not-completed"}
                  onChange={(e) => setExCompleted(e.target.value === "completed")}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900"
                >
                  <option value="completed">{ui.completedOption}</option>
                  <option value="not-completed">{ui.notCompletedOption}</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="rec-ex-dur"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  {ui.durationFieldLabel}
                </label>
                <input
                  id="rec-ex-dur"
                  type="number"
                  min={1}
                  max={120}
                  value={exDuration}
                  onChange={(e) => setExDuration(Number(e.target.value) || 1)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="rec-ex-reps"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                {ui.repsFieldLabel}
              </label>
              <input
                id="rec-ex-reps"
                type="number"
                min={0}
                max={500}
                placeholder="e.g. 10"
                value={exReps}
                onChange={(e) => setExReps(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="rec-ex-note"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                {ui.notesFieldLabel}
              </label>
              <input
                id="rec-ex-note"
                type="text"
                maxLength={200}
                value={exNote}
                onChange={(e) => setExNote(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0F5C63] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B474D] cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{ui.saveExerciseButton}</span>
          </button>
        </form>

        {/* Form 2: Subjective Pain Log (0-10) */}
        <form
          onSubmit={handleSavePain}
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5"
        >
          <div className="flex items-center gap-2 text-[#26537C]">
            <Activity className="h-4 w-4" />
            <h2 className="font-heading text-base font-bold text-slate-900">
              {ui.painLogTitle}
            </h2>
          </div>

          <p className="rounded-lg border border-slate-200 bg-[#F7F9FA] px-3 py-2 text-[11px] text-slate-600 leading-relaxed">
            {ui.painDisclaimer}
          </p>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="rec-pain-slider">{ui.painScoreLabel}</label>
              <span className="rounded-md bg-[#EAF4F5] px-2 py-0.5 font-mono text-sm font-bold text-[#0F5C63]">
                {painScore} / 10
              </span>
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
              className="w-full accent-[#0F5C63]"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="rec-pain-notes"
              className="block text-xs font-semibold text-slate-600 mb-1"
            >
              {ui.notesFieldLabel}
            </label>
            <textarea
              id="rec-pain-notes"
              rows={2}
              maxLength={240}
              value={painNotes}
              onChange={(e) => setPainNotes(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
            />
          </div>

          <button
            type="submit"
            data-testid="save-pain-btn"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#26537C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e4364] cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{ui.savePainButton}</span>
          </button>
        </form>

        {/* Form 3: Everyday Mobility Log */}
        <form
          onSubmit={handleSaveMobility}
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5"
        >
          <div className="flex items-center gap-2 text-[#1E6F5C]">
            <HeartPulse className="h-4 w-4" />
            <h2 className="font-heading text-base font-bold text-slate-900">
              {ui.mobilityLogTitle}
            </h2>
          </div>

          <p className="rounded-lg border border-slate-200 bg-[#F7F9FA] px-3 py-2 text-[11px] text-slate-600 leading-relaxed">
            {ui.mobilityDisclaimer}
          </p>

          <div>
            <label
              htmlFor="rec-mob-note"
              className="block text-xs font-semibold text-slate-600 mb-1"
            >
              {ui.mobilityNoteLabel}
            </label>
            <input
              id="rec-mob-note"
              data-testid="mobility-note-input"
              type="text"
              required
              maxLength={200}
              placeholder={ui.mobilityPlaceholder}
              value={mobilityNote}
              onChange={(e) => setMobilityNote(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="rec-mob-obs"
              className="block text-xs font-semibold text-slate-600 mb-1"
            >
              {ui.mobilityObservationsLabel}
            </label>
            <textarea
              id="rec-mob-obs"
              rows={2}
              maxLength={240}
              value={mobilityObs}
              onChange={(e) => setMobilityObs(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
            />
          </div>

          <button
            type="submit"
            data-testid="save-mobility-btn"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E6F5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#175849] cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{ui.saveMobilityButton}</span>
          </button>
        </form>
      </section>

      {/* History Lists: Exercise History, Pain Entries, Mobility Notes */}
      <section className="grid gap-5 lg:grid-cols-12">
        {/* Exercise History */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              {ui.exerciseHistoryTitle}
            </h2>
            <span className="font-mono text-xs text-slate-500">
              {hydrated ? sessions.length : 0}
            </span>
          </div>

          {!hydrated || sessions.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">{ui.emptySessions}</p>
          ) : (
            <ul className="space-y-2.5">
              {sessions.map((session) => (
                <li
                  key={session.id}
                  className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-sm font-bold text-slate-900">
                        {session.exerciseName}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          session.completed
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {session.completed ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {session.completed ? ui.completedOption : ui.notCompletedOption}
                      </span>
                      {session.repetitions !== undefined && (
                        <span className="rounded bg-[#EAF4F5] border border-[#BDDDE0] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5C63]">
                          {session.repetitions} reps
                        </span>
                      )}
                      {session.isSample && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                          SAMPLE
                        </span>
                      )}
                    </div>
                    {session.clinicianPlanNote && (
                      <p className="text-xs text-slate-600">
                        {session.clinicianPlanNote}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono shrink-0">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {session.durationMinutes}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(session.completedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pain & Mobility History */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="font-heading text-base font-bold text-slate-900">
              {ui.painLogTitle}
            </h2>
            {!hydrated || painLogs.length === 0 ? (
              <p className="text-xs text-slate-500">{ui.emptyPain}</p>
            ) : (
              <ul className="space-y-2">
                {painLogs.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-[#26537C]">
                        {entry.score} / 10
                      </span>
                      <span className="font-mono text-slate-500">
                        {new Date(entry.recordedAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    {entry.notes && <p className="text-slate-600">{entry.notes}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="font-heading text-base font-bold text-slate-900">
              {ui.mobilityLogTitle}
            </h2>
            {!hydrated || mobilityLogs.length === 0 ? (
              <p className="text-xs text-slate-500">{ui.emptyMobility}</p>
            ) : (
              <ul className="space-y-2">
                {mobilityLogs.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {entry.note}
                      </span>
                      <span className="font-mono text-slate-500 shrink-0">
                        {new Date(entry.recordedAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    {entry.observations && (
                      <p className="text-slate-600">{entry.observations}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Connected Quick Links */}
      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href="/injuries"
          className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0F5C63]/50 flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-[#26537C]" />
            <span className="text-sm font-semibold text-slate-900">
              {locale.nav.injuryEducation}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </Link>
        <Link
          href="/exercises"
          className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0F5C63]/50 flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <Dumbbell className="h-4 w-4 text-[#1E6F5C]" />
            <span className="text-sm font-semibold text-slate-900">
              {locale.nav.exercises}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </Link>
        <Link
          href="/safety-screen"
          className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0F5C63]/50 flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#0F5C63]" />
            <span className="text-sm font-semibold text-slate-900">
              {locale.nav.safetyGate}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </Link>
      </section>
    </div>
  );
}
