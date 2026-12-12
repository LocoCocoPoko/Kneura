import React from "react";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { MovementAnalysisWorkspace } from "@/components/movement/MovementAnalysisWorkspace";

export default function MovementAnalysisPage() {
  return (
    <div className="product-page max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <header className="page-header space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Camera className="h-3.5 w-3.5" />
          <span>Pillar 02 — Intelligence &amp; Movement Analysis</span>
        </div>
        <h1 className="page-title">
          Live Sit-to-Stand Movement Analysis
        </h1>
        <p className="page-subtitle max-w-3xl">
          Real-time, local browser pose estimation powered by MediaPipe Pose Landmarker. Observe side-on hip, knee, and ankle angles, track Sit-to-Stand repetitions through a calibrated state machine, or verify the exact same pipeline using Sample Video Demo Mode without webcam permission.
        </p>
      </header>

      {/* Live Pose Estimation & Sample Video Demo Workspace */}
      <MovementAnalysisWorkspace />

      {/* Supported vs Unsupported Movements Matrix */}
      <section className="surface-section space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-slate-500" />
            <h2 className="section-heading">
              Supported Movement Scope
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/exercises/sit-to-stand"
              className="secondary-button text-xs"
            >
              <span>Sit-to-Stand Guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/safety-screen?exercise=sit-to-stand"
              className="secondary-button text-xs"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Pre-Session Safety Screen</span>
            </Link>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Automated browser pose analysis is strictly limited to supported movements (currently <strong>Sit-to-Stand</strong>) and does not evaluate arbitrary exercises, measure ligament stability, or diagnose knee injuries.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Movement</th>
                <th className="py-3 pr-4">Educational Guide</th>
                <th className="py-3">Automated Camera Analysis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">
                  Sit-to-Stand
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                    <CheckCircle2 className="h-4 w-4" /> Available now
                  </span>
                </td>
                <td className="py-3">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Live in browser (MediaPipe)
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">
                  Heel Raises
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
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
                  <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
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
