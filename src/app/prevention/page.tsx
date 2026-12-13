import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PREVENTION_MODULES } from "@/data/prevention";
import { EXERCISE_DISCLAIMER } from "@/lib/safety";
import { ClinicalCallout } from "@/components/ui/ClinicalCallout";

const PREVENTION_PHOTOS: Record<string, { src: string; alt: string }> = {
  "knee-warmups": {
    src: "/images/prevention/warmup.jpg",
    alt: "Group of athletes performing seated leg stretches before a sports competition.",
  },
  "strengthening-mobility": {
    src: "/images/prevention/strength.jpg",
    alt: "Athlete performing a controlled single-leg squat with a medicine ball.",
  },
  "stability-balance": {
    src: "/images/prevention/balance.jpg",
    alt: "Athlete holding a forward lunge on a beach, with both feet grounded.",
  },
  "recreational-football": {
    src: "/images/prevention/football.jpg",
    alt: "Purple-and-black soccer cleat kicking up grass on a green field.",
  },
  "injury-prevention-education": {
    src: "/images/prevention/recovery-pacing.jpg",
    alt: "Runners stopping to catch their breath and recover after a race.",
  },
};

function renderBoldLeadIn(text: string) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
    return (
      <>
        <strong className="font-semibold text-slate-900">
          {text.slice(0, colonIdx + 1)}
        </strong>{" "}
        <span className="text-slate-600">{text.slice(colonIdx + 1).trim()}</span>
      </>
    );
  }
  return <span className="text-slate-700">{text}</span>;
}

export default function PreventionPage() {
  return (
    <div className="product-page max-w-5xl mx-auto space-y-6 sm:space-y-8">
      <header className="page-header">
        <h1 className="page-title">
          Knee Injury Prevention &amp; Movement Preparation
        </h1>
        <p className="page-subtitle">
          Concise, scannable habits for resilient knees across daily movement, strength routines, and recreational football.
        </p>
      </header>

      <ClinicalCallout tone="clinical" title="Educational Guidance">
        {EXERCISE_DISCLAIMER}
      </ClinicalCallout>

      <div className="space-y-5">
        {PREVENTION_MODULES.map((mod) => {
          const photo = PREVENTION_PHOTOS[mod.id];
          return (
            <section
              key={mod.id}
              className={`grid gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 ${
                photo ? "md:grid-cols-[minmax(0,1fr)_260px]" : ""
              }`}
            >
              <div className="min-w-0 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                      {mod.category}
                    </p>
                    <h2 className="section-heading mt-0.5">{mod.title}</h2>
                  </div>
                  {mod.relatedExerciseSlug && (
                    <Link
                      href={`/exercises/${mod.relatedExerciseSlug}`}
                      className="secondary-button inline-flex min-h-[38px] items-center gap-1.5 text-xs"
                    >
                      <span>View Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <p className="text-sm leading-6 text-slate-700">{mod.summary}</p>

                <ul className="space-y-2">
                  {mod.keyFocusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/75 px-3 py-2 text-sm leading-5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{renderBoldLeadIn(point)}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs leading-5 text-slate-600">
                  <strong className="font-semibold text-slate-900">
                    Key takeaway:
                  </strong>{" "}
                  {mod.practicalNote}
                </div>
              </div>
              {photo && (
                <div className="order-first h-44 w-full overflow-hidden rounded-xl border border-slate-200/80 shadow-sm md:order-last md:self-start">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={800}
                    sizes="(min-width: 768px) 260px, 100vw"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </section>
          );
        })}
      </div>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
        <div className="space-y-1">
          <h2 className="section-heading">
            Ready to review foundational movements?
          </h2>
          <p className="text-sm leading-6 text-slate-500">
            Explore step-by-step demonstrations or complete the pre-session Safety Screening Gate before exercising.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/safety-screen"
            className="primary-button inline-flex min-h-[44px] items-center gap-2"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Open Safety Gate</span>
          </Link>
          <Link
            href="/exercises"
            className="secondary-button inline-flex min-h-[44px] items-center gap-1.5"
          >
            <span>Exercise Library</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <p className="text-xs text-slate-500">
        <a
          href="/images/prevention/ATTRIBUTION.md"
          className="underline underline-offset-4 hover:text-slate-700"
        >
          Photography credits and licenses
        </a>
      </p>
    </div>
  );
}
