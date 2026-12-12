import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

type CalloutTone = "neutral" | "clinical" | "caution" | "urgent" | "safe";

const TONE_STYLES: Record<
  CalloutTone,
  { container: string; title: string; icon: React.ReactNode }
> = {
  neutral: {
    container: "border-slate-200 border-l-slate-400 bg-[#F9FAFB] text-slate-600",
    title: "text-slate-900",
    icon: <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />,
  },
  clinical: {
    container: "border-slate-200 border-l-slate-400 bg-[#F9FAFB] text-slate-600",
    title: "text-slate-900",
    icon: <Info className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />,
  },
  caution: {
    container: "border-slate-200 border-l-slate-400 bg-[#F9FAFB] text-slate-600",
    title: "text-slate-900",
    icon: <AlertCircle className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />,
  },
  urgent: {
    container: "border-slate-200 border-l-slate-400 bg-[#F9FAFB] text-slate-600",
    title: "text-slate-900",
    icon: <AlertTriangle className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />,
  },
  safe: {
    container: "border-slate-200 border-l-slate-400 bg-[#F9FAFB] text-slate-600",
    title: "text-slate-900",
    icon: <CheckCircle2 className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />,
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
      className={`neutral-strip ${style.container} ${className}`}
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
