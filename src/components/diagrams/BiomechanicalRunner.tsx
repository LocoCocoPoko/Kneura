import { useId } from "react";

type BiomechanicalRunnerProps = {
  isMalayalam?: boolean;
};

// Retain the hero's existing component API; this is illustrative art, not pose data.
export function BiomechanicalRunner({ isMalayalam = false }: BiomechanicalRunnerProps) {
  const rawId = useId();
  const id = `knee-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 420 430"
      className="h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-bone`} x1="141" y1="67" x2="307" y2="369" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#BDF8FF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${id}-arc`} x1="312" y1="183" x2="264" y2="313" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D5FCFF" />
          <stop offset="0.62" stopColor="#67E8F9" />
          <stop offset="1" stopColor="#FFD291" />
        </linearGradient>
        <radialGradient id={`${id}-aura`}>
          <stop stopColor="#67E8F9" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#5CE8F6" stopOpacity="0.18" />
          <stop offset="1" stopColor="#5CE8F6" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M2 1L8 5L2 9" stroke="#FFD291" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Concentric instrument rings and a precisely spaced radial scale. */}
      <circle cx="205" cy="218" r="158" stroke="#DDFBFF" strokeOpacity="0.1" strokeWidth="0.75" />
      <circle cx="205" cy="218" r="145" stroke="#DDFBFF" strokeOpacity="0.35" strokeWidth="0.9" />
      <circle cx="205" cy="218" r="126" stroke="#A5F3FC" strokeOpacity="0.15" strokeWidth="0.75" />
      <circle cx="205" cy="218" r="112" stroke="#DDFBFF" strokeOpacity="0.14" strokeWidth="0.75" />
      <g stroke="#DDFBFF">
        {Array.from({ length: 72 }, (_, index) => (
          <line
            key={index}
            x1="205"
            y1={index % 6 === 0 ? "82" : index % 2 === 0 ? "77" : "75"}
            x2="205"
            y2="73"
            strokeWidth={index % 6 === 0 ? "1.25" : "0.75"}
            strokeOpacity={index % 6 === 0 ? "0.7" : "0.28"}
            transform={`rotate(${index * 5} 205 218)`}
          />
        ))}
      </g>
      <path d="M37 218H53M357 218H373M205 50V66M205 370V386" stroke="#BDF8FF" strokeOpacity="0.4" strokeWidth="0.9" />

      {/* The femur reference is -110°; tibial rays at -18° and 58° give 92° and 168°. */}
      <path d="M205 218L155.407 81.745M205 218L281.838 340.967" stroke="#E8FDFF" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 5" />
      <path d="M205 218L342.903 173.193" stroke="#A5F3FC" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 5" />
      <path d="M177.980 143.764A79 79 0 0 1 246.864 284.996" stroke="#DDFBFF" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 5" />

      {/* Two continuous anatomical contours, with softly modeled cortical lines. */}
      <path
        d="M133 67C132 58 145 52 153 58C163 66 163 81 168 98L190 163C194 176 201 180 209 190C216 199 217 211 208 218C200 224 191 219 187 212C181 216 171 211 168 203C164 193 170 184 173 175C175 165 169 151 165 138L142 90C138 80 134 74 133 67Z"
        fill={`url(#${id}-bone)`}
        stroke="#F1FDFF"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M145 72C151 92 172 142 182 170C186 183 186 188 181 199M157 73C165 104 183 147 191 173C193 181 201 186 204 197" stroke="#C6F9FF" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
      <path d="M174 197C179 192 187 195 188 203M195 200C201 194 209 200 207 209" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" />
      <path
        d="M216 228C223 221 237 222 245 229C254 236 251 248 247 256C244 264 248 274 255 286L302 354C308 364 305 374 296 377C287 380 280 375 276 366L238 294C230 279 225 268 215 258C204 248 205 236 216 228Z"
        fill={`url(#${id}-bone)`}
        stroke="#F1FDFF"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M219 238C226 234 239 235 245 240M224 252C235 267 239 281 249 298L289 365M240 257C237 268 243 280 256 302L299 366" stroke="#C6F9FF" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
      <path d="M218 224Q229 218 240 223" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />

      {/* Highlight the 76° change between the two illustrative angle endpoints. */}
      <path d="M311.518 183.390A112 112 0 0 1 264.351 312.981" stroke={`url(#${id}-arc)`} strokeWidth="2.5" strokeLinecap="round" markerEnd={`url(#${id}-arrow)`} />
      <circle cx="311.518" cy="183.390" r="3.5" fill="#CFFAFE" />
      <circle cx="342.903" cy="173.193" r="3" fill="#CFFAFE" />
      <circle cx="281.838" cy="340.967" r="3" fill="#FFD291" />
      <g fontFamily="inherit" fontSize="14" fontWeight="500">
        <text x="352" y="164" fill="#DDFBFF">92°</text>
        <text x="295" y="345" fill="#FFE0B2">168°</text>
      </g>

      {/* Cyan energy halo, amber orbital accent, and a crisp shared target node. */}
      <circle cx="205" cy="218" r="55" fill={`url(#${id}-aura)`} />
      <circle cx="205" cy="218" r="16" fill="#67E8F9" fillOpacity="0.6" filter={`url(#${id}-glow)`} />
      <circle cx="205" cy="218" r="29" stroke="#CFFAFE" strokeOpacity="0.35" strokeWidth="0.9" />
      <circle cx="205" cy="218" r="22" stroke="#A5F3FC" strokeOpacity="0.6" strokeWidth="1.25" />
      <path d="M217.619 199.979A22 22 0 0 1 194 237.053" stroke="#FFD291" strokeWidth="2" strokeLinecap="round" />
      <circle cx="205" cy="218" r="11" fill="#A5F3FC" fillOpacity="0.22" stroke="#E5FDFF" strokeWidth="1.5" />
      <circle cx="205" cy="218" r="4.5" fill="#E8FEFF" />
      <path d="M168 218H180M230 218H242M205 181V193M205 243V255" stroke="#DDFBFF" strokeWidth="1" strokeLinecap="round" />

      <g stroke="#DDFBFF" strokeOpacity="0.55" strokeWidth="0.8" strokeLinecap="round">
        <path d="M74 112H113L153 122M287 290L314 279H348" />
      </g>
      <g fill="#E6FCFF" fontFamily="inherit" fontSize="10" fontWeight="500" letterSpacing={isMalayalam ? "0" : "1.8"}>
        <text x="74" y="102">{isMalayalam ? "തുടയെല്ല്" : "FEMUR"}</text>
        <text x="315" y="270">{isMalayalam ? "ടിബിയ" : "TIBIA"}</text>
      </g>
      <text x="205" y="415" textAnchor="middle" fill="#F2FEFF" fontFamily="inherit" fontSize="20" fontWeight="500" letterSpacing="0.4">92° → 168°</text>
    </svg>
  );
}
