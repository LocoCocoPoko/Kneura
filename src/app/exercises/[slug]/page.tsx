import React from "react";
import { notFound } from "next/navigation";
import { EXERCISE_GUIDES, getExerciseBySlug } from "@/data/exercises";
import { ExerciseDetailClient } from "@/components/exercises/ExerciseDetailClient";

export function generateStaticParams() {
  return EXERCISE_GUIDES.map((exercise) => ({ slug: exercise.slug }));
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = getExerciseBySlug(slug);
  if (!exercise) {
    notFound();
  }

  return (
    <ExerciseDetailClient
      slug={exercise.slug}
      phase2Supported={exercise.phase2Supported}
    />
  );
}
