import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, ShieldQuestion } from "lucide-react";
import type { SafetyStatus } from "@/lib/safety";

const STATUS_META: Record<
  SafetyStatus,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  UNSCREENED: {
    label: "Pre-session screening required",
    classes: "border-slate-300 bg-[#F9FAFB] text-slate-700",
    icon: <ShieldQuestion className="h-3.5 w-3.5 text-slate-500" />,
  },
  CONTINUE: {
    label: "CONTINUE — Cleared for clinician-approved plan",
    classes: "border-[#0F766E]/40 bg-[#F9FAFB] text-[#0F766E]",
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />,
  },
  PAUSE: {
    label: "PAUSE — Clinician contact required",
    classes: "border-amber-300 bg-[#F9FAFB] text-amber-900",
    icon: <AlertCircle className="h-3.5 w-3.5 text-amber-700" />,
  },
  URGENT_MEDICAL_ASSESSMENT: {
    label: "URGENT — Seek medical assessment",
    classes: "border-red-400 bg-[#FEF2F2] text-red-900",
    icon: <AlertTriangle className="h-3.5 w-3.5 text-red-700" />,
  },
};

export function SafetyStatusBadge({ status }: { status: SafetyStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-2 border-l-2 px-2.5 py-1 text-xs font-semibold ${meta.classes}`}
    >
      {meta.icon}
      <span>{meta.label}</span>
    </span>
  );
}
