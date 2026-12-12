"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Dumbbell,
  HeartPulse,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { canStartExerciseSession } from "@/lib/safety";
import { SafetyStatusBadge } from "@/components/safety/SafetyStatusBadge";
import { ProgressChart } from "@/components/ui/ProgressChart";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

const COMFORT_LABELS = {
  comfortable: "Comfortable & controlled",
  "mild-effort": "Mild muscular effort",
  "noticed-fatigue": "Noticed fatigue",
} as const;

export default function RecoveryPage() {
  const { state, hydrated, resetDemoData } = useKneura();

  const isDemo = hydrated && state.demoMode;
  const sessions = isDemo ? state.demoSessions : state.realSessions;
  const access = canStartExerciseSession(state.realSafety);

  const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C6D9EC] bg-[#EDF3F9] px-3 py-1 text-xs font-semibold text-[#26537C]">
          <HeartPulse className="h-3.5 w-3.5" />
          <span>Pillar 03 — Recovery</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Recovery Education, Tracking &amp; Progress History
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          Follow clinician-prescribed rehabilitation alongside plain-language injury education, foundational exercise demonstrations, and a calm session history saved locally in your browser.
        </p>
      </header>

      {/* Connected Recovery Entry Points */}
      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href="/injuries"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F5C63]/50 group"
        >
          <div className="flex items-center justify-between">
            <BookOpen className="h-5 w-5 text-[#26537C]" />
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F5C63]" />
          </div>
          <h2 className="font-heading text-base font-bold text-slate-900 mt-3">
            Injury Education
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Patellar dislocation, ACL injuries, and meniscus tear anatomy &amp; clinician question lists.
          </p>
        </Link>

        <Link
          href="/exercises"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F5C63]/50 group"
        >
          <div className="flex items-center justify-between">
            <Dumbbell className="h-5 w-5 text-[#1E6F5C]" />
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F5C63]" />
          </div>
          <h2 className="font-heading text-base font-bold text-slate-900 mt-3">
            Exercise Guidance
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Step-by-step demonstrations and technique reminders for Sit-to-Stand, Heel Raises, and Mini Squats.
          </p>
        </Link>

        <Link
          href="/safety-screen"
          className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0F5C63]/50 group"
        >
          <div className="flex items-center justify-between">
            <ShieldCheck className="h-5 w-5 text-[#0F5C63]" />
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#0F5C63]" />
          </div>
          <h2 className="font-heading text-base font-bold text-slate-900 mt-3">
            Rehabilitation Session Gate
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Complete the pre-session Safety Screening Gate to unlock and record today&apos;s clinician-approved session.
          </p>
        </Link>
      </section>

      {/* Current Session Access Status */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Real Session Safety Gate Status
          </p>
          {hydrated && <SafetyStatusBadge status={state.realSafety.status} />}
          <p className="text-sm text-slate-600">
            {access.reason === "URGENT_LOCKED"
              ? "Exercise session logging is locked due to an urgent warning sign. Seek urgent medical assessment."
              : access.reason === "PAUSED_NEEDS_ACK" ||
                  access.reason === "PAUSED_NEEDS_CLINICIAN_CONFIRM"
                ? "Exercise is paused until you acknowledge the warning and confirm contacting your physiotherapist."
                : access.allowed
                  ? "Cleared for today's clinician-approved exercise plan. You can log a completed session on the Safety Gate page."
                  : "Run the three-outcome safety check before starting or logging an exercise session."}
          </p>
        </div>
        <Link
          href="/safety-screen"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B474D]"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>
            {access.allowed ? "Log Clinician-Approved Session" : "Open Safety Gate"}
          </span>
        </Link>
      </section>

      {/* Sample Demo Data Notice when Demo Mode is Active */}
      {isDemo && (
        <ClinicalCallout tone="clinical" title="Viewing Isolated Sample Demonstration Data">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Quick Demo Mode is displaying sample recovery sessions below. Your personal real-user session history ({state.realSessions.length}{" "}
              {state.realSessions.length === 1 ? "entry" : "entries"}) remains completely separate and untouched.
            </span>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#BDDDE0] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F5C63] hover:bg-[#EAF4F5] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Sample Data</span>
            </button>
          </div>
        </ClinicalCallout>
      )}

      {/* Progress Visualization & Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                Progress History
              </h2>
              {isDemo && (
                <span className="rounded-md border border-[#BDDDE0] bg-[#EAF4F5] px-2 py-0.5 text-[11px] font-semibold text-[#0F5C63]">
                  Sample Demo Data
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Recent completed session durations (stored locally in your browser).
            </p>
          </div>
          <div className="flex gap-4">
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] px-4 py-2 text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Sessions
              </p>
              <p className="font-heading text-xl font-bold text-slate-900">
                {hydrated ? sessions.length : 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] px-4 py-2 text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Total Time
              </p>
              <p className="font-heading text-xl font-bold text-slate-900">
                {hydrated ? totalMinutes : 0}m
              </p>
            </div>
          </div>
        </div>

        <ProgressChart sessions={hydrated ? sessions : []} isSampleData={isDemo} />

        {/* Session Timeline List */}
        {hydrated && sessions.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Session Log
            </h3>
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
                      <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                        {COMFORT_LABELS[session.comfort]}
                      </span>
                      {session.isSample && (
                        <span className="rounded bg-[#EAF4F5] px-1.5 py-0.5 text-[10px] font-semibold text-[#0F5C63]">
                          Sample
                        </span>
                      )}
                    </div>
                    {session.clinicianPlanNote && (
                      <p className="text-xs text-slate-600">{session.clinicianPlanNote}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono shrink-0">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {session.durationMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(session.completedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
