import React from "react";
import { notFound } from "next/navigation";
import { INJURY_GUIDES, getInjuryBySlug } from "@/data/injuries";
import { InjuryDetailClient } from "@/components/injuries/InjuryDetailClient";

export function generateStaticParams() {
  return INJURY_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export default async function InjuryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getInjuryBySlug(slug);
  if (!guide) {
    notFound();
  }

  return (
    <InjuryDetailClient
      slug={guide.slug}
      diagramCaption={guide.diagramCaption}
      treatmentAndRehabPathways={guide.treatmentAndRehabPathways}
      questionsForClinician={guide.questionsForClinician}
    />
  );
}
