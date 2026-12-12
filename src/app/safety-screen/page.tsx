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
    <div className="product-page max-w-4xl mx-auto space-y-6">
      <header className="page-header space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Pre-Session Safety Gate</span>
        </div>
        <h1 className="page-title">
          Three-Outcome Safety Screening Gate
        </h1>
        <p className="page-subtitle">
          Complete this precautionary check before starting an exercise session. Urgent warning signs always take priority over all other selections.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="neutral-strip text-sm">
            Preparing safety screening gate...
          </div>
        }
      >
        <SafetyScreenContent />
      </Suspense>
    </div>
  );
}
