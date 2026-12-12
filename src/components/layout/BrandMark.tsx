import React from "react";

export function BrandMark({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <span className="inline-flex select-none items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true" className={`shrink-0 ${light ? "text-white" : "text-slate-900"}`}>
        <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke={light ? "#FFFFFF" : "#E5E7EB"} strokeOpacity={light ? 0.4 : 1} />
        <path d="M11.5 7.5v6.3a2 2 0 0 0 2 2h1M17.5 16.2h1a2 2 0 0 1 2 2v6.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.4" stroke="currentColor" strokeWidth="1.4" />
        <path d="M9.5 22.5c2.3 2.2 5.5 3.2 9 2.4" stroke={light ? "#A5F3FC" : "#9CA3AF"} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-[14px] font-semibold tracking-[0.08em] ${light ? "text-white" : "text-slate-900"}`}>KNEURA</span>
        {!compact && <span className={`mt-1 text-[10px] ${light ? "text-white/75" : "text-slate-500"}`}>Protect. Understand. Recover.</span>}
      </span>
    </span>
  );
}
