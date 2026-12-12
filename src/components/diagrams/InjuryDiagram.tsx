import React from "react";
import type { InjurySlug } from "@/data/injuries";

export function InjuryDiagram({ slug }: { slug: InjurySlug }) {
  if (slug === "patellar-dislocation") {
    return (
      <svg
        viewBox="0 0 420 260"
        className="w-full h-auto"
        role="img"
        aria-label="Simplified anterior knee diagram showing lateral patellar shift relative to the femoral groove"
      >
        <rect x="0" y="0" width="420" height="260" rx="12" fill="#F7FAFB" />
        {/* Femur */}
        <path
          d="M158 24 L158 102 C158 122 142 132 146 146 C150 158 178 160 198 150 C206 146 214 146 222 150 C242 160 270 158 274 146 C278 132 262 122 262 102 L262 24 Z"
          fill="#EBF0F3"
          stroke="#475569"
          strokeWidth="1.75"
        />
        {/* Trochlear groove dashed guide */}
        <path
          d="M210 92 L210 148"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Tibia */}
        <path
          d="M148 172 C172 166 248 166 272 172 C274 188 262 196 258 214 L258 242 L162 242 L162 214 C158 196 146 188 148 172 Z"
          fill="#EBF0F3"
          stroke="#475569"
          strokeWidth="1.75"
        />
        {/* Normal patella ghost outline */}
        <ellipse
          cx="210"
          cy="122"
          rx="22"
          ry="26"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        {/* Laterally shifted patella */}
        <ellipse
          cx="256"
          cy="118"
          rx="22"
          ry="26"
          fill="#FEF2F2"
          stroke="#B91C1C"
          strokeWidth="2"
        />
        {/* MPFL stretched line */}
        <path
          d="M168 122 Q204 128 234 120"
          fill="none"
          stroke="#0F5C63"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Shift direction arrow */}
        <path
          d="M214 82 L248 82"
          stroke="#B91C1C"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M242 77 L250 82 L242 87"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Labels */}
        <text x="24" y="46" fontSize="11.5" fontWeight="600" fill="#1E293B">
          Femur (Thigh Bone)
        </text>
        <line x1="138" y1="42" x2="158" y2="48" stroke="#94A3B8" strokeWidth="1.2" />

        <text x="24" y="126" fontSize="11.5" fontWeight="600" fill="#0F5C63">
          Inner ligament (MPFL)
        </text>
        <line x1="150" y1="122" x2="178" y2="122" stroke="#0F5C63" strokeWidth="1.2" />

        <text x="24" y="218" fontSize="11.5" fontWeight="600" fill="#1E293B">
          Tibia (Shin Bone)
        </text>
        <line x1="126" y1="214" x2="160" y2="214" stroke="#94A3B8" strokeWidth="1.2" />

        <text x="292" y="84" fontSize="11.5" fontWeight="600" fill="#991B1B">
          Lateral shift
        </text>
        <text x="292" y="122" fontSize="11.5" fontWeight="600" fill="#991B1B">
          Patella (Kneecap)
        </text>
        <line x1="278" y1="118" x2="288" y2="118" stroke="#B91C1C" strokeWidth="1.2" />

        <text x="292" y="168" fontSize="10.5" fill="#475569">
          Dashed outline =
        </text>
        <text x="292" y="182" fontSize="10.5" fill="#475569">
          usual groove position
        </text>
      </svg>
    );
  }

  if (slug === "acl-injuries") {
    return (
      <svg
        viewBox="0 0 420 260"
        className="w-full h-auto"
        role="img"
        aria-label="Simplified knee diagram highlighting the anterior cruciate ligament crossing diagonally between femur and tibia"
      >
        <rect x="0" y="0" width="420" height="260" rx="12" fill="#F7FAFB" />
        {/* Femur */}
        <path
          d="M156 20 L156 96 C156 116 144 128 152 142 C160 156 184 156 196 140 C204 128 216 128 224 140 C236 156 260 156 268 142 C276 128 264 116 264 96 L264 20 Z"
          fill="#EBF0F3"
          stroke="#475569"
          strokeWidth="1.75"
        />
        {/* Tibia */}
        <path
          d="M148 176 C176 168 244 168 272 176 C272 192 260 202 256 218 L256 244 L164 244 L164 218 C160 202 148 192 148 176 Z"
          fill="#EBF0F3"
          stroke="#475569"
          strokeWidth="1.75"
        />
        {/* PCL background */}
        <path
          d="M188 134 L228 176"
          stroke="#94A3B8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* ACL highlighted */}
        <path
          d="M232 134 L192 176"
          stroke="#0F5C63"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Strain indicator ring */}
        <circle
          cx="212"
          cy="155"
          r="13"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="1.75"
          strokeDasharray="3 3"
        />
        {/* Labels */}
        <text x="24" y="54" fontSize="11.5" fontWeight="600" fill="#1E293B">
          Femur (Thigh Bone)
        </text>
        <line x1="138" y1="50" x2="156" y2="54" stroke="#94A3B8" strokeWidth="1.2" />

        <text x="24" y="156" fontSize="11.5" fontWeight="600" fill="#0F5C63">
          ACL (Diagonal Stabiliser)
        </text>
        <line x1="164" y1="152" x2="204" y2="156" stroke="#0F5C63" strokeWidth="1.4" />

        <text x="288" y="138" fontSize="11.5" fontWeight="600" fill="#64748B">
          PCL (Rear Ligament)
        </text>
        <line x1="226" y1="164" x2="284" y2="138" stroke="#94A3B8" strokeWidth="1.2" />

        <text x="288" y="176" fontSize="11" fill="#991B1B" fontWeight="600">
          Common sprain / tear zone
        </text>
        <line x1="225" y1="158" x2="284" y2="172" stroke="#B91C1C" strokeWidth="1.2" />

        <text x="24" y="220" fontSize="11.5" fontWeight="600" fill="#1E293B">
          Tibia (Shin Bone)
        </text>
        <line x1="126" y1="216" x2="162" y2="216" stroke="#94A3B8" strokeWidth="1.2" />
      </svg>
    );
  }

  // Meniscus Tears
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto"
      role="img"
      aria-label="Simplified schematic showing medial and lateral C-shaped meniscus cartilage cushions on the tibial plateau"
    >
      <rect x="0" y="0" width="420" height="260" rx="12" fill="#F7FAFB" />
      {/* Top-down tibial plateau oval */}
      <ellipse
        cx="210"
        cy="132"
        rx="106"
        ry="74"
        fill="#EBF0F3"
        stroke="#475569"
        strokeWidth="1.75"
      />
      {/* Medial meniscus (C-shape left) */}
      <path
        d="M196 76 C144 76 118 104 118 132 C118 160 144 188 196 188 C178 174 166 156 166 132 C166 108 178 90 196 76 Z"
        fill="#D6ECEE"
        stroke="#0F5C63"
        strokeWidth="2"
      />
      {/* Lateral meniscus (more circular C-shape right) */}
      <path
        d="M224 80 C272 80 298 104 298 132 C298 160 272 184 224 184 C244 170 256 154 256 132 C256 110 244 94 224 80 Z"
        fill="#D6ECEE"
        stroke="#0F5C63"
        strokeWidth="2"
      />
      {/* Example tear line on medial meniscus */}
      <path
        d="M132 154 L158 144"
        stroke="#B91C1C"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Labels */}
      <text x="148" y="34" fontSize="11.5" fontWeight="600" fill="#475569">
        Top-Down View of Tibial Surface
      </text>

      <text x="16" y="106" fontSize="11.5" fontWeight="600" fill="#0F5C63">
        Medial Meniscus
      </text>
      <text x="16" y="120" fontSize="10" fill="#475569">
        (Inner cushion)
      </text>
      <line x1="108" y1="108" x2="132" y2="112" stroke="#0F5C63" strokeWidth="1.2" />

      <text x="16" y="176" fontSize="11" fontWeight="600" fill="#991B1B">
        Example tear region
      </text>
      <line x1="124" y1="170" x2="144" y2="152" stroke="#B91C1C" strokeWidth="1.2" />

      <text x="314" y="108" fontSize="11.5" fontWeight="600" fill="#0F5C63">
        Lateral Meniscus
      </text>
      <text x="314" y="122" fontSize="10" fill="#475569">
        (Outer cushion)
      </text>
      <line x1="286" y1="114" x2="310" y2="110" stroke="#0F5C63" strokeWidth="1.2" />

      <text x="118" y="236" fontSize="10.5" fill="#475569">
        Outer rim carries richer blood supply than the inner edge.
      </text>
    </svg>
  );
}
