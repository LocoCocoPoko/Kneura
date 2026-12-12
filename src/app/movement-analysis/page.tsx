import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Eye,
  Info,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { ExerciseDiagram } from "@/components/diagrams/ExerciseDiagram";

export default function MovementAnalysisPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-3 py-1 text-xs font-semibold text-[#0F5C63]">
          <Camera className="h-3.5 w-3.5" />
          <span>Pillar 02 — Intelligence &amp; Movement Analysis</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Camera-Based Movement Analysis
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          KNEURA is designed to pair human-centred knee education with transparent, browser-based computer vision feedback for clearly defined movements — helping users observe basic alignment cues between physiotherapy visits.
        </p>
      </header>

      {/* Honest Scope Boundary */}
      <ClinicalCallout tone="caution" title="Limited Strictly to Supported Movements">
        Automated movement analysis is <strong>limited to supported movements only</strong> and cannot evaluate arbitrary exercises, measure internal tissue healing, or diagnose knee injuries. Live browser pose estimation is scheduled for <strong>Phase 2</strong> and is not simulated with fake metrics in this Phase 1 build.
      </ClinicalCallout>

      {/* Primary Entry Point: Upcoming Sit-to-Stand Analysis */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#BDDDE0] bg-[#EAF4F5] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F5C63]">
              Phase 2 Entry Point — Sit-to-Stand
            </span>
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Sit-to-Stand Camera Analysis
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              Sit-to-Stand is KNEURA&apos;s first supported camera-analysis movement because it uses an everyday sturdy chair, reflects real functional knee loading, and can be observed reliably from a clear camera angle.
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Computer Vision Module: Scheduled Next Phase
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F7FAFB] p-4">
          <ExerciseDiagram slug="sit-to-stand" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-[#0F5C63]">
              <Eye className="h-4 w-4" />
              <h3 className="font-heading text-sm font-bold text-slate-900">
                Observable Cues (Phase 2)
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Planned browser-side landmark tracking will focus on repeatable phase detection (seated, rising, standing), tempo steadiness, and basic alignment observations.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-[#0F5C63]">
              <ShieldCheck className="h-4 w-4" />
              <h3 className="font-heading text-sm font-bold text-slate-900">
                Safety Gate First
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every live movement analysis session will require passing KNEURA&apos;s Three-Outcome Safety Screening Gate beforehand — never bypassing urgent or pause locks.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-[#0F5C63]">
              <SlidersHorizontal className="h-4 w-4" />
              <h3 className="font-heading text-sm font-bold text-slate-900">
                Clear Limits
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Camera lighting, clothing, and angle affect vision accuracy. Feedback will remain assistive and informational, complementing your physiotherapist&apos;s judgement.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
          <Link
            href="/exercises/sit-to-stand"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F5C63] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B474D]"
          >
            <span>Prepare with Sit-to-Stand Guide</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/safety-screen?exercise=sit-to-stand"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ShieldCheck className="h-4 w-4 text-[#0F5C63]" />
            <span>Run Pre-Session Safety Screen</span>
          </Link>
        </div>
      </section>

      {/* Supported vs Unsupported Movements Matrix */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Info className="h-5 w-5 text-[#0F5C63]" />
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Supported Movement Scope
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4">Movement</th>
                <th className="py-2.5 pr-4">Educational Guide</th>
                <th className="py-2.5">Automated Camera Analysis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">
                  Sit-to-Stand
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Available now
                  </span>
                </td>
                <td className="py-3">
                  <span className="rounded-md bg-[#EAF4F5] px-2 py-0.5 text-xs font-semibold text-[#0F5C63]">
                    Primary Phase 2 target
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">
                  Heel Raises
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Available now
                  </span>
                </td>
                <td className="py-3 text-slate-500">
                  Not automated — educational guide only
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">
                  Mini Squats
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Available now
                  </span>
                </td>
                <td className="py-3 text-slate-500">
                  Not automated — educational guide only
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
