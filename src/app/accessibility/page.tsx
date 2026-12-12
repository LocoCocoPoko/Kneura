"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  HandHeart,
  Languages,
  Search,
  Type,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import {
  AFFORDABLE_RESOURCES,
  PLAIN_LANGUAGE_GLOSSARY,
} from "@/data/accessibility";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

export default function AccessibilityPage() {
  const {
    state,
    locale,
    hydrated,
    setLanguagePreference,
    toggleLargeText,
  } = useKneura();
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

  const activeLanguages = [
    {
      code: "en" as const,
      name: "English (India)",
      nativeLabel: "English · en-IN",
      status: "active" as const,
      note: "Full educational content, safety gate, movement analysis, and voice guidance.",
    },
    {
      code: "ml" as const,
      name: "Malayalam",
      nativeLabel: "മലയാളം · ml-IN",
      status: "active" as const,
      note: "Curated everyday Malayalam interface, exercise & safety guidance, and voice/read-along support.",
    },
    {
      code: "hi" as const,
      name: "Hindi",
      nativeLabel: "हिन्दी",
      status: "planned" as const,
      note: "Planned future regional expansion.",
    },
    {
      code: "ta" as const,
      name: "Tamil",
      nativeLabel: "தமிழ்",
      status: "planned" as const,
      note: "Planned future regional expansion.",
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#EAD5BE] bg-[#FBF4EC] px-3 py-1 text-xs font-semibold text-[#8A5A2B]">
          <Languages className="h-3.5 w-3.5" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          {ui.pageTitle}
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
          {ui.pageSubtitle}
        </p>
      </header>

      {/* Active Language Selection & Live Voice / Read-Along Demo */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-[#0F5C63]" />
            <h2 className="font-heading text-lg font-bold text-slate-900">
              {ui.languageCardTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {ui.languageCardDesc}
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {activeLanguages.map((lang) => {
              const selected =
                hydrated &&
                (state.preferences.language === lang.code ||
                  (lang.code === "en" &&
                    state.preferences.language !== "ml" &&
                    state.preferences.language !== "hi" &&
                    state.preferences.language !== "ta"));
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguagePreference(lang.code)}
                  className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    selected
                      ? "border-[#0F5C63] bg-[#EAF4F5]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-sm font-bold text-slate-900">
                      {lang.name}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                        lang.status === "active"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {lang.status === "active"
                        ? ui.activeStatusLabel
                        : ui.plannedStatusLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{lang.nativeLabel}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {lang.note}
                  </p>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500">{locale.translationDisclaimer}</p>
        </div>

        {/* Readable Text Comfort & Live Voice Demo */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <Type className="h-5 w-5 text-[#0F5C63]" />
              <h2 className="font-heading text-base font-bold text-slate-900">
                {ui.readableTextTitle}
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {ui.readableTextDesc}
            </p>
            <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F7F9FA] px-3.5 py-2.5 text-sm cursor-pointer">
              <span className="font-medium text-slate-800">
                {ui.largeTextToggleLabel}
              </span>
              <input
                type="checkbox"
                checked={hydrated && state.preferences.largeText}
                onChange={toggleLargeText}
                className="h-4 w-4 rounded accent-[#0F5C63]"
              />
            </label>
          </div>

          <VoiceGuidancePanel
            title={ui.voiceDemoTitle}
            items={demoVoiceItems}
            compact
          />
        </div>
      </section>

      {/* Plain-Language Medical Information Glossary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-bold text-slate-900">
              {ui.glossaryHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{ui.glossarySub}</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={ui.glossaryPlaceholder}
              aria-label={ui.glossaryPlaceholder}
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-[#0F5C63] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <div
              key={entry.term}
              className="rounded-xl border border-slate-200 bg-[#F7F9FA] p-4 space-y-1.5"
            >
              <h3 className="font-heading text-sm font-bold text-[#0F5C63]">
                {entry.term}
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">
                {entry.plainMeaning}
              </p>
              <p className="text-xs text-slate-600">
                <strong>Everyday picture:</strong> {entry.everydayExample}
              </p>
            </div>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-4">
            No glossary terms matched &ldquo;{glossaryQuery}&rdquo;.
          </p>
        )}
      </section>

      {/* Affordable Rehabilitation Resource Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <HandHeart className="h-5 w-5 text-[#8A5A2B]" />
          <h2 className="font-heading text-xl font-bold text-slate-900">
            {ui.affordableHeading}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {AFFORDABLE_RESOURCES.map((resource) => (
            <article
              key={resource.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8A5A2B]">
                {resource.category}
              </span>
              <h3 className="font-heading text-base font-bold text-slate-900">
                {resource.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {resource.description}
              </p>
              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {resource.practicalTips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0F5C63] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ClinicalCallout tone="neutral" title="Technology Complements Care">
          Affordable tools help make knee education easier to reach, but they do not replace qualified medical evaluation. Explore our{" "}
          <Link href="/injuries" className="font-semibold text-[#0F5C63] underline">
            {locale.nav.injuryEducation}
          </Link>{" "}
          for printable question lists to bring to public or private clinics.
        </ClinicalCallout>
      </section>
    </div>
  );
}
