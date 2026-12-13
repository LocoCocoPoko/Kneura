"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cpu,
  HandHeart,
  IndianRupee,
  Lock,
  Search,
  Smartphone,
  Type,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import {
  AFFORDABLE_RESOURCES,
  PLAIN_LANGUAGE_GLOSSARY,
} from "@/data/accessibility";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

const ZERO_COST_HIGHLIGHTS = [
  {
    icon: IndianRupee,
    badge: "₹0 Cost",
    title: "₹0 On-Device Architecture",
    detail:
      "Runs 100% inside your browser with bundled MediaPipe WASM — no subscription, cloud API fees, or account wall.",
  },
  {
    icon: Smartphone,
    badge: "Everyday Hardware",
    title: "Standard Phone or Laptop",
    detail:
      "Uses the camera you already own. No wearables, clinic sensors, or special knee braces required.",
  },
  {
    icon: Lock,
    badge: "Private by Design",
    title: "Zero Video Uploads",
    detail:
      "Pose inference and recovery logs stay strictly on your device in local browser storage.",
  },
] as const;

export default function AccessibilityPage() {
  const { state, locale, hydrated, toggleLargeText } = useKneura();
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const ui = locale.accessibility;

  const demoVoiceItems = useMemo(
    () => [
      locale.exercises["sit-to-stand"].steps[0],
      locale.exercises["sit-to-stand"].steps[2],
      locale.exercises["sit-to-stand"].safetyReminders[0],
    ],
    [locale]
  );

  const filteredGlossary = PLAIN_LANGUAGE_GLOSSARY.filter((item) => {
    if (!glossaryQuery.trim()) return true;
    const q = glossaryQuery.toLowerCase();
    return (
      item.term.toLowerCase().includes(q) ||
      item.plainMeaning.toLowerCase().includes(q)
    );
  });

  const largeTextEnabled = hydrated && state.preferences.largeText;

  return (
    <div className="product-page mx-auto max-w-5xl space-y-6 sm:space-y-8">
      <header className="page-header">
        <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-slate-600">
          <Type className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="page-title">{ui.pageTitle}</h1>
        <p className="page-subtitle mt-2">{ui.pageSubtitle}</p>
      </header>

      {/* Spotlight 1: Readable Text Comfort & Voice / Read-Along Preview */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 lg:col-span-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                  <Type className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="section-heading">{ui.readableTextTitle}</h2>
                  <p className="text-xs text-slate-500">
                    Instant 118% typography scaling across every KNEURA screen
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  largeTextEnabled
                    ? "border-teal-200 bg-teal-50 text-[#0F766E]"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {largeTextEnabled ? "118% On" : "Default 100%"}
              </span>
            </div>

            <p className="text-sm leading-6 text-slate-600">
              {ui.readableTextDesc}
            </p>

            <label className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition-colors hover:border-[#0F766E]/40">
              <span className="font-semibold text-slate-900">
                {ui.largeTextToggleLabel}
              </span>
              <input
                type="checkbox"
                checked={largeTextEnabled}
                onChange={toggleLargeText}
                className="h-5 w-5 cursor-pointer rounded accent-[#0F766E]"
              />
            </label>
          </div>

          <p className="border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
            Switch between <strong>EN</strong> and <strong>മലയാളം</strong> anytime using the top header toggle. {locale.translationDisclaimer}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 lg:col-span-6">
          <VoiceGuidancePanel
            title={ui.voiceDemoTitle}
            items={demoVoiceItems}
            compact
          />
        </div>
      </section>

      {/* Spotlight 2: Device & Cost Accessibility (₹0 On-Device Architecture) */}
      <section className="space-y-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="section-heading">
                  Device &amp; Cost Accessibility — ₹0 On-Device Architecture
                </h2>
                <p className="text-xs text-slate-500">
                  Built for everyday smartphones and laptops with zero subscription or cloud-processing fees.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <IndianRupee className="h-3.5 w-3.5" />
              <span>0 Cloud Cost · 100% Local</span>
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {ZERO_COST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#0F766E] shadow-xs">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-5 text-slate-600">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <HandHeart className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <h3 className="section-heading">{ui.affordableHeading}</h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {AFFORDABLE_RESOURCES.map((resource) => (
              <article
                key={resource.title}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    {resource.category}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {resource.title}
                  </h4>
                  <p className="text-xs leading-5 text-slate-600">
                    {resource.description}
                  </p>
                </div>
                <ul className="space-y-2 border-t border-slate-100 pt-3">
                  {resource.practicalTips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <ClinicalCallout tone="neutral" title="Technology Complements Care">
          Affordable tools help make knee education easier to reach, but they do not replace qualified medical evaluation. Explore our{" "}
          <Link href="/injuries" className="text-link font-medium">
            {locale.nav.injuryEducation}
          </Link>{" "}
          for printable question lists to bring to public or private clinics.
        </ClinicalCallout>
      </section>

      {/* Spotlight 3: Plain-Language Knee Glossary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="section-heading">{ui.glossaryHeading}</h2>
            <p className="mt-1 text-sm text-slate-500">{ui.glossarySub}</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={ui.glossaryPlaceholder}
              aria-label={ui.glossaryPlaceholder}
              className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <article
              key={entry.term}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {entry.term}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-700">
                {entry.plainMeaning}
              </p>
              <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
                <strong className="font-semibold text-slate-700">
                  Everyday picture:
                </strong>{" "}
                {entry.everydayExample}
              </p>
            </article>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <p className="rounded-2xl border border-slate-200/90 bg-white p-5 text-sm text-slate-600 shadow-sm">
            No glossary terms matched &ldquo;{glossaryQuery}&rdquo;.
          </p>
        )}
      </section>
    </div>
  );
}
