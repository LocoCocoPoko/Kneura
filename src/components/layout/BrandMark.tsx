import React from "react";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#0F5C63" />
        <circle
          cx="32"
          cy="32"
          r="21"
          stroke="#B7E4E8"
          strokeWidth="2"
          strokeOpacity="0.5"
        />
        <path
          d="M24 17V30C24 31.6 25.2 32.8 26.8 32.8H30.5"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M33.5 31.2H37.2C38.8 31.2 40 32.4 40 34V47"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="4.5" fill="#7DD3D8" />
        <path
          d="M22 42.5C25.5 46 31 47.5 36.5 46"
          stroke="#B7E4E8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[15px] font-bold tracking-[0.12em] text-[#0F5C63]">
          KNEURA
        </span>
        {!compact && (
          <span className="hidden xl:block whitespace-nowrap text-[10.5px] font-medium tracking-[0.02em] text-slate-500 mt-0.5">
            Protect. Understand. Recover.
          </span>
        )}
      </span>
    </span>
  );
}
