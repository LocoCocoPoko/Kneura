"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { MovementAnalysisWorkspace } from "@/components/movement/MovementAnalysisWorkspace";
import { useKneura } from "@/context/KneuraProvider";

export default function MovementAnalysisPage() {
  const { locale } = useKneura();
  const ui = locale.movement;

  return (
    <div className="product-page max-w-6xl mx-auto space-y-8">
      <header className="page-header space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Camera className="h-3.5 w-3.5" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="page-title">{ui.pageTitle}</h1>
        <p className="page-subtitle max-w-3xl">{ui.pageSubtitle}</p>
      </header>

      <MovementAnalysisWorkspace />

      <section className="surface-section space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-slate-500" />
            <h2 className="section-heading">{ui.scopeTitle}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link href="/exercises/sit-to-stand" className="secondary-button text-xs">
              <span>{ui.sitToStandGuide}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/safety-screen?exercise=sit-to-stand" className="secondary-button text-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{ui.safetyScreenLink}</span>
            </Link>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{ui.scopeDescription}</p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">{ui.movementColumn}</th>
                <th className="py-3 pr-4">{ui.guideColumn}</th>
                <th className="py-3">{ui.analysisColumn}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {(["sit-to-stand", "heel-raises", "mini-squats"] as const).map((slug) => (
                <tr key={slug}>
                  <td className="py-3 pr-4 font-semibold text-slate-900">{locale.exercises[slug].name}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                      <CheckCircle2 className="h-4 w-4" /> {ui.availableNow}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500">
                    {slug === "sit-to-stand" ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5" /> {ui.liveInBrowser}
                      </span>
                    ) : ui.educationalOnly}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
