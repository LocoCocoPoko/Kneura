import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

type CalloutTone = "neutral" | "clinical" | "caution" | "urgent" | "safe";

const TONE_STYLES: Record<
  CalloutTone,
  { container: string; title: string; icon: React.ReactNode }
> = {
  neutral: {
    container: "border-slate-200 border-l-slate-500 bg-white text-slate-700",
    title: "text-slate-900",
    icon: <Info className="h-4 w-4 text-slate-600 shrink-0 mt-0.5" />,
  },
  clinical: {
    container: "border-[#BDDDE0] border-l-[#0F5C63] bg-[#F3F9FA] text-slate-700",
    title: "text-[#0F5C63]",
    icon: <Info className="h-4 w-4 text-[#0F5C63] shrink-0 mt-0.5" />,
  },
  caution: {
    container: "border-amber-200 border-l-amber-600 bg-amber-50/80 text-amber-950",
    title: "text-amber-900",
    icon: <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />,
  },
  urgent: {
    container: "border-red-300 border-l-red-700 bg-red-50 text-red-950",
    title: "text-red-900",
    icon: <AlertTriangle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />,
  },
  safe: {
    container: "border-emerald-200 border-l-emerald-700 bg-emerald-50/80 text-emerald-950",
    title: "text-emerald-900",
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />,
  },
};

export function ClinicalCallout({
  tone = "clinical",
  title,
  children,
  className = "",
}: {
  tone?: CalloutTone;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const style = TONE_STYLES[tone];
  return (
    <div
      className={`rounded-xl border border-l-[3.5px] p-4 ${style.container} ${className}`}
    >
      <div className="flex items-start gap-3">
        {style.icon}
        <div className="text-sm leading-relaxed space-y-1">
          {title && <p className={`font-semibold ${style.title}`}>{title}</p>}
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
