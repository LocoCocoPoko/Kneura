import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, ShieldQuestion } from "lucide-react";
import type { SafetyStatus } from "@/lib/safety";

const STATUS_META: Record<
  SafetyStatus,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  UNSCREENED: {
    label: "Pre-session screening required",
    classes: "border-slate-200 bg-slate-100 text-slate-700",
    icon: <ShieldQuestion className="h-3.5 w-3.5 text-slate-600" />,
  },
  CONTINUE: {
    label: "CONTINUE — Cleared for clinician-approved plan",
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />,
  },
  PAUSE: {
    label: "PAUSE — Clinician contact required",
    classes: "border-amber-300 bg-amber-50 text-amber-900",
    icon: <AlertCircle className="h-3.5 w-3.5 text-amber-700" />,
  },
  URGENT_MEDICAL_ASSESSMENT: {
    label: "URGENT — Seek medical assessment",
    classes: "border-red-300 bg-red-50 text-red-800",
    icon: <AlertTriangle className="h-3.5 w-3.5 text-red-700" />,
  },
};

export function SafetyStatusBadge({ status }: { status: SafetyStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${meta.classes}`}
    >
      {meta.icon}
      <span>{meta.label}</span>
    </span>
  );
}
