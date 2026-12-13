"use client";

import React, { useMemo, useState } from "react";
import {
  IndianRupee,
  Lock,
  Search,
  Smartphone,
  Type,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { PLAIN_LANGUAGE_GLOSSARY } from "@/data/accessibility";
import { VoiceGuidancePanel } from "@/components/accessibility/VoiceGuidancePanel";

const ZERO_COST_HIGHLIGHTS = [
  {
    icon: IndianRupee,
    iconStyle: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    title: "₹0 On-Device AI",
    detail: "Pose analysis runs in your browser, with no subscription or cloud fees.",
  },
  {
    icon: Smartphone,
    iconStyle: "bg-sky-100 text-sky-700 ring-sky-200",
    title: "Standard Phone or Laptop",
    detail: "Use the camera and device you already have—no special equipment needed.",
  },
  {
    icon: Lock,
    iconStyle: "bg-indigo-100 text-indigo-700 ring-indigo-200",
    title: "Zero Video Uploads",
    detail: "Video pose processing and recovery logs stay in local browser storage.",
  },
] as const;

const GLOSSARY_COPY: Record<string, { definition: string; picture: string }> = {
  "Ligament (e.g., ACL, MPFL)": {
    definition: "A strong band connecting bones that helps keep the knee steady.",
    picture: "Like an internal seatbelt during turns and stops.",
  },
  Meniscus: {
    definition: "A pair of cartilage cushions between the thigh bone and shin bone.",
    picture: "Like shock absorbers that spread weight.",
  },
  Patella: {
    definition: "The kneecap at the front of the knee.",
    picture: "Like a pulley cover that helps the thigh muscle straighten your leg.",
  },
  "Joint Effusion (Swelling)": {
    definition: "Extra fluid inside the knee that can cause swelling or tightness.",
    picture: "Like puffiness inside a joint hinge.",
  },
  "Range of Motion (ROM)": {
    definition: "How far a joint can comfortably bend and straighten.",
    picture: "Like the movement range of a hinge.",
  },
  "Weight-Bearing": {
    definition: "How much weight your care team advises the leg to support.",
    picture: "From using crutches to comfortable standing.",
  },
  Proprioception: {
    definition: "Your body's sense of joint position without looking.",
    picture: "Like knowing where your foot is in the dark.",
  },
};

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
        <p className="page-subtitle mt-2 line-clamp-1">{ui.pageSubtitle}</p>
      </header>

      {/* Two focused interactive controls: text comfort and voice/read-along */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0F766E]">
                <Type className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="section-heading">{ui.readableTextTitle}</h2>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                largeTextEnabled
                  ? "border-teal-200 bg-teal-50 text-[#0F766E]"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              {largeTextEnabled ? "118% On" : "100%"}
            </span>
          </div>

          <p className="line-clamp-1 text-sm leading-5 text-slate-600">
            Readable text scales to 118% across KNEURA for more comfortable reading.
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

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <VoiceGuidancePanel
            title={ui.voiceDemoTitle}
            items={demoVoiceItems}
            compact
          />
        </div>
      </section>

      {/* Compact device, cost and privacy strip */}
      <section aria-labelledby="device-accessibility-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="device-accessibility-heading" className="section-heading">
              Device &amp; Cost Accessibility
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Accessible on everyday devices, with local browser processing.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
            <span>₹0 On-Device</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ZERO_COST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm"
              >
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${item.iconStyle}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-5 text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Searchable plain-language glossary */}
      <section className="space-y-4" aria-labelledby="knee-glossary-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 id="knee-glossary-heading" className="section-heading">
              {ui.glossaryHeading}
            </h2>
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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredGlossary.map((entry) => {
            const copy = GLOSSARY_COPY[entry.term];
            const definition = copy?.definition ?? entry.plainMeaning;
            const picture = copy?.picture ?? entry.everydayExample;

            return (
              <article
                key={entry.term}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {entry.term}
                </h3>
                <p className="mt-1 text-sm leading-5 text-slate-700">
                  {definition}
                </p>
                <p className="mt-3 inline-flex max-w-full flex-wrap items-baseline gap-x-1.5 gap-y-0.5 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs leading-5 text-teal-900">
                  <strong className="shrink-0 font-semibold">
                    Everyday picture:
                  </strong>
                  <span>{picture}</span>
                </p>
              </article>
            );
          })}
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
