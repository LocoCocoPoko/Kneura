"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import type { ExerciseSlug } from "@/data/exercises";
import { SafetyScreenFlow } from "@/components/safety/SafetyScreenFlow";

const VALID_EXERCISES: readonly ExerciseSlug[] = [
  "sit-to-stand",
  "heel-raises",
  "mini-squats",
];

function SafetyScreenContent() {
  const searchParams = useSearchParams();
  const param = searchParams.get("exercise");
  const initialExercise: ExerciseSlug = VALID_EXERCISES.includes(
    param as ExerciseSlug
  )
    ? (param as ExerciseSlug)
    : "sit-to-stand";

  return <SafetyScreenFlow initialExerciseSlug={initialExercise} />;
}

export default function SafetyScreenPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <header className="space-y-2.5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#BDDDE0] bg-[#EAF4F5] px-3 py-1 text-xs font-semibold text-[#0F5C63]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Pre-Session Safety Gate</span>
        </div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Three-Outcome Safety Screening Gate
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Complete this precautionary check before starting an exercise session. Urgent warning signs always take priority over all other selections.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Preparing safety screening gate...
          </div>
        }
      >
        <SafetyScreenContent />
      </Suspense>
    </div>
  );
}
