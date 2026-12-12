"use client";

import React, { useState } from "react";
import { Check, Copy, HelpCircle } from "lucide-react";

export function ClinicianQuestionsCard({
  injuryTitle,
  questions,
}: {
  injuryTitle: string;
  questions: readonly string[];
}) {
  const [checked, setChecked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const toggleQuestion = (q: string) => {
    setChecked((prev) =>
      prev.includes(q) ? prev.filter((item) => item !== q) : [...prev, q]
    );
  };

  const handleCopy = async () => {
    const listToCopy = checked.length > 0 ? checked : [...questions];
    const formatted = `Questions for my healthcare professional (${injuryTitle}):\n${listToCopy
      .map((q, i) => `${i + 1}. ${q}`)
      .join("\n")}`;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(formatted);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Clipboard may be unavailable in restricted contexts; fail gracefully.
    }
  };

  return (
    <section className="surface-section space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#6B7280]" />
          <h2 className="section-heading">
            Questions You Could Ask Your Healthcare Professional
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="secondary-button inline-flex items-center gap-1.5 cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>
            {copied
              ? "Copied to clipboard"
              : checked.length > 0
                ? `Copy ${checked.length} selected`
                : "Copy all questions"}
          </span>
        </button>
      </div>
      <p className="neutral-strip text-sm leading-6 text-[#6B7280]">
        Tick the questions most relevant to your next appointment so you can bring them to your doctor or physiotherapist.
      </p>
      <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
        {questions.map((question) => {
          const isChecked = checked.includes(question);
          return (
            <li key={question}>
              <label className="flex cursor-pointer items-start gap-3 py-3 text-sm leading-6 text-[#374151] hover:bg-[#F9FAFB]">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleQuestion(question)}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0F766E]"
                />
                <span>{question}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
