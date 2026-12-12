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
    <section className="rounded-2xl border border-[#BDDDE0] bg-[#F3F9FA] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#0F5C63]" />
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Questions You Could Ask Your Healthcare Professional
          </h2>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#BDDDE0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F5C63] hover:bg-[#EAF4F5] cursor-pointer"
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
      <p className="text-xs text-slate-600">
        Tick the questions most relevant to your next appointment so you can bring them to your doctor or physiotherapist.
      </p>
      <ul className="space-y-2.5">
        {questions.map((question) => {
          const isChecked = checked.includes(question);
          return (
            <li key={question}>
              <label className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-white p-3.5 text-sm text-slate-800 cursor-pointer hover:border-[#0F5C63]/40">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleQuestion(question)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#0F5C63]"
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
