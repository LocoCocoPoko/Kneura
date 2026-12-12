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
    <div className="product-page mx-auto max-w-5xl">
      <header className="page-header">
        <div className="mb-2 inline-flex items-center gap-2 text-xs font-medium text-[#6B7280]">
          <Languages className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ui.pillarBadge}</span>
        </div>
        <h1 className="page-title">{ui.pageTitle}</h1>
        <p className="page-subtitle mt-2">{ui.pageSubtitle}</p>
      </header>

      {/* Language, readable text comfort, and voice guidance */}
      <section className="surface-section grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
            <h2 className="section-heading">{ui.languageCardTitle}</h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563]">
            {ui.languageCardDesc}
          </p>

          <div className="grid grid-cols-1 border-y border-[#E5E7EB] sm:grid-cols-2 sm:gap-x-6">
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
                  aria-pressed={selected}
                  onClick={() => setLanguagePreference(lang.code)}
                  className={`border-b border-[#E5E7EB] py-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    selected ? "bg-[#F9FAFB]" : "bg-white hover:bg-[#F9FAFB]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-sm font-semibold ${selected ? "text-[#0F766E]" : "text-[#111827]"}`}>
                      {lang.name}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-[#6B7280]">
                      {lang.status === "active" ? ui.activeStatusLabel : ui.plannedStatusLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B7280]">{lang.nativeLabel}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{lang.note}</p>
                </button>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-[#6B7280]">{locale.translationDisclaimer}</p>
        </div>

        <div className="flex flex-col gap-6 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm lg:col-span-5">
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Type className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
              <h2 className="section-heading">{ui.readableTextTitle}</h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4B5563]">{ui.readableTextDesc}</p>
            <label className="neutral-strip flex cursor-pointer items-center justify-between gap-3 text-sm">
              <span className="font-medium text-[#111827]">{ui.largeTextToggleLabel}</span>
              <input
                type="checkbox"
                checked={hydrated && state.preferences.largeText}
                onChange={toggleLargeText}
                className="h-5 w-5 cursor-pointer rounded accent-[#0F766E]"
              />
            </label>
          </section>

          <VoiceGuidancePanel
            title={ui.voiceDemoTitle}
            items={demoVoiceItems}
            compact
          />
        </div>
      </section>

      {/* Plain-language medical information glossary */}
      <section className="surface-section space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div>
            <h2 className="section-heading">{ui.glossaryHeading}</h2>
            <p className="mt-1 text-sm text-[#6B7280]">{ui.glossarySub}</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" aria-hidden="true" />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={ui.glossaryPlaceholder}
              aria-label={ui.glossaryPlaceholder}
              className="w-full rounded-md border border-[#D1D5DB] bg-white py-2 pl-9 pr-3 text-sm text-[#111827] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/15"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <article key={entry.term} className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-[#111827]">{entry.term}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">{entry.plainMeaning}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                <strong className="font-medium text-[#4B5563]">Everyday picture:</strong> {entry.everydayExample}
              </p>
            </article>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <p className="rounded-xl border border-slate-200/90 bg-white p-5 text-sm text-[#6B7280] shadow-sm">
            No glossary terms matched &ldquo;{glossaryQuery}&rdquo;.
          </p>
        )}
      </section>

      {/* Affordable rehabilitation resource information */}
      <section className="surface-section space-y-5">
        <div className="flex items-center gap-2">
          <HandHeart className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
          <h2 className="section-heading">{ui.affordableHeading}</h2>
        </div>

        <div className="grid gap-x-6 gap-y-0 md:grid-cols-3">
          {AFFORDABLE_RESOURCES.map((resource) => (
            <article key={resource.title} className="guide-tile space-y-3">
              <span className="text-[11px] font-medium uppercase tracking-wide text-[#6B7280]">
                {resource.category}
              </span>
              <h3 className="text-base font-semibold text-[#111827]">{resource.title}</h3>
              <p className="text-sm leading-relaxed text-[#4B5563]">{resource.description}</p>
              <ul className="space-y-2 border-t border-[#E5E7EB] pt-3">
                {resource.practicalTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-[#4B5563]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B7280]" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ClinicalCallout tone="neutral" title="Technology Complements Care">
          Affordable tools help make knee education easier to reach, but they do not replace qualified medical evaluation. Explore our{" "}
          <Link href="/injuries" className="text-link font-medium">
            {locale.nav.injuryEducation}
          </Link>{" "}
          for printable question lists to bring to public or private clinics.
        </ClinicalCallout>
      </section>
    </div>
  );
}
