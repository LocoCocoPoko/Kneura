import React from "react";
import type { ExerciseSlug } from "@/data/exercises";

export function ExerciseDiagram({ slug }: { slug: ExerciseSlug }) {
  if (slug === "sit-to-stand") {
    return (
      <svg
        viewBox="0 0 540 220"
        className="w-full h-auto"
        role="img"
        aria-label="Three-phase Sit-to-Stand demonstration: seated setup, forward lean rise, and upright standing"
      >
        <rect x="0" y="0" width="540" height="220" rx="12" fill="#F7FAFB" />
        {/* Floor line */}
        <line x1="24" y1="184" x2="516" y2="184" stroke="#CBD5E1" strokeWidth="1.75" />

        {/* Phase 1: Seated */}
        <g transform="translate(36, 0)">
          <text x="20" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
            1. Seated Setup
          </text>
          {/* Chair */}
          <path d="M26 112 L26 184 M26 144 L74 144 L74 184" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Stick figure seated */}
          <circle cx="52" cy="76" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M52 87 L52 138 L94 138 L96 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Arms */}
          <path d="M52 104 L76 122" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Knee alignment marker */}
          <circle cx="94" cy="138" r="5" fill="#0F5C63" />
          <text x="16" y="204" fontSize="10" fill="#475569">
            Feet flat, hip-width
          </text>
        </g>

        {/* Arrow 1->2 */}
        <path d="M168 118 L194 118 M188 113 L195 118 L188 123" stroke="#94A3B8" strokeWidth="1.75" strokeLinecap="round" fill="none" />

        {/* Phase 2: Forward Lean & Push */}
        <g transform="translate(206, 0)">
          <text x="8" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
            2. Controlled Rise
          </text>
          {/* Chair */}
          <path d="M22 112 L22 184 M22 144 L66 144 L66 184" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Figure leaning forward */}
          <circle cx="84" cy="70" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M80 81 L58 124 L94 142 L94 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M72 96 L102 106" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Upward vector */}
          <path d="M116 130 L116 96 M111 103 L116 95 L121 103" stroke="#0F5C63" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="94" cy="142" r="5" fill="#0F5C63" />
          <text x="6" y="204" fontSize="10" fill="#475569">
            Nose over toes, steady push
          </text>
        </g>

        {/* Arrow 2->3 */}
        <path d="M350 118 L376 118 M370 113 L377 118 L370 123" stroke="#94A3B8" strokeWidth="1.75" strokeLinecap="round" fill="none" />

        {/* Phase 3: Standing Tall */}
        <g transform="translate(390, 0)">
          <text x="8" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
            3. Upright Pause
          </text>
          {/* Chair behind */}
          <path d="M12 112 L12 184 M12 144 L48 144 L48 184" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Upright figure */}
          <circle cx="76" cy="52" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M76 63 L76 118 L76 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M76 80 L64 114" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="76" cy="148" r="5" fill="#0F5C63" />
          <text x="4" y="204" fontSize="10" fill="#475569">
            Balanced, then lower slowly
          </text>
        </g>
      </svg>
    );
  }

  if (slug === "heel-raises") {
    return (
      <svg
        viewBox="0 0 540 220"
        className="w-full h-auto"
        role="img"
        aria-label="Two-phase Heel Raises demonstration showing flat-foot start and slow controlled heel lift with counter support"
      >
        <rect x="0" y="0" width="540" height="220" rx="12" fill="#F7FAFB" />
        <line x1="24" y1="184" x2="516" y2="184" stroke="#CBD5E1" strokeWidth="1.75" />

        {/* Phase 1: Flat start */}
        <g transform="translate(64, 0)">
          <text x="16" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
            1. Supported Neutral Stance
          </text>
          {/* Counter support */}
          <path d="M124 106 L154 106 M136 106 L136 184" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Upright figure */}
          <circle cx="78" cy="54" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M78 65 L78 122 L78 182 L94 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M78 84 L126 106" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="78" cy="150" r="4.5" fill="#0F5C63" />
          <text x="20" y="204" fontSize="10" fill="#475569">
            Heels flat, light fingertip support
          </text>
        </g>

        <path d="M254 118 L286 118 M280 113 L287 118 L280 123" stroke="#94A3B8" strokeWidth="1.75" strokeLinecap="round" fill="none" />

        {/* Phase 2: Elevated heels */}
        <g transform="translate(314, 0)">
          <text x="12" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
            2. Controlled Heel Lift
          </text>
          {/* Counter support */}
          <path d="M124 106 L154 106 M136 106 L136 184" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Elevated figure */}
          <circle cx="78" cy="44" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
          <path d="M78 55 L78 112 L78 168 L94 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M78 74 L126 106" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Lift arrow */}
          <path d="M48 176 L48 152 M43 158 L48 151 L53 158" stroke="#0F5C63" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="78" cy="168" r="5" fill="#0F5C63" />
          <text x="10" y="204" fontSize="10" fill="#475569">
            Lift tall onto balls of feet, lower slowly
          </text>
        </g>
      </svg>
    );
  }

  // Mini Squats
  return (
    <svg
      viewBox="0 0 540 220"
      className="w-full h-auto"
      role="img"
      aria-label="Two-phase Mini Squats demonstration showing upright stance and shallow controlled knee bend with heels flat"
    >
      <rect x="0" y="0" width="540" height="220" rx="12" fill="#F7FAFB" />
      <line x1="24" y1="184" x2="516" y2="184" stroke="#CBD5E1" strokeWidth="1.75" />

      {/* Phase 1: Start */}
      <g transform="translate(64, 0)">
        <text x="20" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
          1. Upright Alignment
        </text>
        {/* Support chair back */}
        <path d="M126 104 L126 184 M126 142 L152 142 L152 184" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="78" cy="54" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
        <path d="M78 65 L78 122 L78 182 L94 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M78 84 L124 108" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="78" cy="150" r="4.5" fill="#0F5C63" />
        <text x="20" y="204" fontSize="10" fill="#475569">
          Shoulder-width stance, heels flat
        </text>
      </g>

      <path d="M254 118 L286 118 M280 113 L287 118 L280 123" stroke="#94A3B8" strokeWidth="1.75" strokeLinecap="round" fill="none" />

      {/* Phase 2: Shallow controlled bend */}
      <g transform="translate(314, 0)">
        <text x="8" y="28" fontSize="11" fontWeight="600" fill="#0F5C63">
          2. Shallow Mini-Bend
        </text>
        <path d="M132 104 L132 184 M132 142 L156 142 L156 184" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="80" cy="68" r="11" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
        <path d="M76 79 L60 126 L90 150 L82 182 L98 182" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M70 96 L130 108" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
        {/* Alignment plumb line */}
        <line x1="90" y1="150" x2="90" y2="184" stroke="#0F5C63" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="90" cy="150" r="5" fill="#0F5C63" />
        <text x="4" y="204" fontSize="10" fill="#475569">
          Hips slightly back, knees over mid-foot
        </text>
      </g>
    </svg>
  );
}
