import { useId } from "react";

type BiomechanicalRunnerProps = {
  isMalayalam?: boolean;
};

export function BiomechanicalRunner({
  isMalayalam = false,
}: BiomechanicalRunnerProps) {
  const rawId = useId();
  const id = `runner-${rawId.replace(/:/g, "")}`;
  void isMalayalam;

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
        <linearGradient id={`${id}-torso`} x1="169" y1="126" x2="235" y2="225" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9FCFF" stopOpacity="0.15" />
          <stop offset="1" stopColor="#48DDF5" stopOpacity="0.035" />
        </linearGradient>
        <linearGradient id={`${id}-limb`} x1="150" y1="140" x2="295" y2="352" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5FEFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#5CE5F8" stopOpacity="0.045" />
        </linearGradient>
        <linearGradient id={`${id}-joint`} x1="229" y1="248" x2="278" y2="292" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B8FAFF" />
          <stop offset="0.52" stopColor="#45DDF5" />
          <stop offset="1" stopColor="#04AEDD" />
        </linearGradient>
        <radialGradient id={`${id}-aura`} cx="0" cy="0" r="1" gradientTransform="matrix(0 40 -40 0 253 270)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#46E5FA" stopOpacity="0.42" />
          <stop offset="0.48" stopColor="#27D7F2" stopOpacity="0.14" />
          <stop offset="1" stopColor="#27D7F2" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-glow`} x="211" y="228" width="84" height="84" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id={`${id}-soft-glow`} x="239" y="256" width="28" height="28" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      {/* Fine orbital paths frame the motion without competing with the anatomy. */}
      <g stroke="#79E9F6" strokeLinecap="round">
        <path d="M35 273C43 184 104 98 184 63" strokeOpacity=".22" strokeWidth=".8" />
        <path d="M67 363C115 404 189 420 260 401" strokeOpacity=".2" strokeWidth=".8" />
        <path d="M305 61C365 103 395 167 396 235" strokeOpacity=".2" strokeWidth=".8" />
        <path d="M327 323C357 297 378 265 388 228" strokeOpacity=".25" strokeWidth=".8" />
        <ellipse cx="251" cy="269" rx="108" ry="39" transform="rotate(-37 251 269)" strokeOpacity=".18" strokeWidth=".8" />
        <ellipse cx="251" cy="269" rx="126" ry="54" transform="rotate(29 251 269)" strokeOpacity=".11" strokeWidth=".7" strokeDasharray="2 7" />
        <path d="M56 155h32M72 139v32M337 112h24M349 100v24M322 383h28M336 369v28" strokeOpacity=".31" strokeWidth=".8" />
      </g>
      <g fill="#8CF1FB">
        <circle cx="87" cy="122" r="1.7" fillOpacity=".72" />
        <circle cx="356" cy="153" r="1.5" fillOpacity=".64" />
        <circle cx="103" cy="386" r="1.6" fillOpacity=".56" />
        <circle cx="377" cy="303" r="1.3" fillOpacity=".7" />
      </g>

      {/* Head and neck */}
      <path
        d="M199 94c-8-5-12-14-11-24 1-14 10-25 24-27 13-2 25 7 27 20 1 7-1 13-5 18l-8 10-1 14 14 9-24 13-18-14 9-11-1-8-6 0Z"
        fill={`url(#${id}-limb)`}
        stroke="#E6FBFF"
        strokeOpacity=".9"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M204 90c5 3 12 3 18 0m-22-19c4-7 11-12 20-13m13 12 8 6-7 3" stroke="#75E9F7" strokeOpacity=".7" strokeWidth=".9" strokeLinecap="round" />
      <path d="m205 103-2 17m18-18 4 15" stroke="#86EAF6" strokeOpacity=".7" strokeWidth="1" strokeLinecap="round" />

      {/* Shoulder girdle, ribs, and tapered athletic torso */}
      <path
        d="m196 119-20 10c-8 4-14 12-15 21l-4 29c-1 10 4 19 13 24l19 9 30-1 22-14c8-5 11-14 9-23l-7-34c-2-8-8-14-16-17l-16-6-15 8Z"
        fill={`url(#${id}-torso)`}
        stroke="#E8FBFF"
        strokeOpacity=".92"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path d="M181 134c9 4 16 8 23 8 9 0 17-5 25-8m-43 13c9 8 17 11 25 11 9 0 17-5 27-12m-53 12c8 9 16 13 26 13 10 0 18-5 30-13m-56 15c9 9 18 13 28 13 9 0 17-4 28-12m-61 16 18 8 30-1 16-9" stroke="#8DECF6" strokeOpacity=".56" strokeWidth=".85" strokeLinecap="round" />
      <path d="m205 124 5 91m-18-76c-4 12-6 26-6 42m34-45c7 14 10 29 11 45" stroke="#B9F6FB" strokeOpacity=".44" strokeWidth=".8" strokeLinecap="round" />
      <path d="M173 132c-7 11-10 25-9 39m75-37c7 10 10 22 10 35" stroke="#42D7EC" strokeOpacity=".7" strokeWidth="1" strokeLinecap="round" />

      {/* Rear arm: softly modeled upper arm, forearm, and hand. */}
      <path
        d="m168 137-14 7c-7 4-13 10-17 18l-12 24c-3 7-2 14 4 19l7 5c5 3 11 2 15-2l20-22-9-9-15 12 13-25 18-12-10-15Z"
        fill={`url(#${id}-limb)`}
        stroke="#E6FBFF"
        strokeOpacity=".86"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="m154 149-14 16-12 25m6 14 18-15m-13-4 12 8m-8-18 10 7" stroke="#72E5F3" strokeOpacity=".62" strokeWidth=".9" strokeLinecap="round" />
      <circle cx="136" cy="207" r="3.1" fill="#C8F9FC" fillOpacity=".72" />
      <path d="m127 211-7 8m10-5-5 9m10-8-3 7" stroke="#D8FAFC" strokeOpacity=".76" strokeWidth="1" strokeLinecap="round" />

      {/* Lead arm bent forward at the elbow. */}
      <path
        d="m237 137 14 2c8 1 15 6 20 12l18 22c5 6 5 13 1 19l-7 9c-4 5-11 6-16 2l-22-17 8-12 17 10-17-20-19-8 3-19Z"
        fill={`url(#${id}-limb)`}
        stroke="#E6FBFF"
        strokeOpacity=".88"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="m251 148 15 8 17 21m-10 20-18-15m17 4-10 8m5-17-10 7" stroke="#72E5F3" strokeOpacity=".62" strokeWidth=".9" strokeLinecap="round" />
      <circle cx="283" cy="197" r="3.1" fill="#C8F9FC" fillOpacity=".72" />
      <path d="m290 201 8 8m-11-4 6 9m-11-7 4 8" stroke="#D8FAFC" strokeOpacity=".76" strokeWidth="1" strokeLinecap="round" />

      {/* Pelvis and hip articulation */}
      <path d="m184 211-9 12 8 14 21 7 24-7 12-13-7-14-23 5-26-4Z" fill={`url(#${id}-torso)`} stroke="#E8FBFF" strokeOpacity=".88" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="m184 218 18 8 20-3m-38 7 20 9 20-8" stroke="#80E8F5" strokeOpacity=".6" strokeWidth=".9" strokeLinecap="round" />
      <circle cx="190" cy="237" r="4.4" fill="#D5FAFD" fillOpacity=".85" />
      <circle cx="230" cy="231" r="4.4" fill="#D5FAFD" fillOpacity=".85" />

      {/* Trailing leg, extended behind. */}
      <path
        d="m185 231-20 7c-8 3-14 9-18 17l-12 24 20 16 23-14c8-5 14-12 18-21l10-19-21-10Z"
        fill={`url(#${id}-limb)`}
        stroke="#E9FCFF"
        strokeOpacity=".88"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="m168 243-17 29m5 20 19-13m-29-1 12 8m2-20 11 8" stroke="#7BE9F5" strokeOpacity=".62" strokeWidth=".9" strokeLinecap="round" />
      <path d="m155 288 13 9-13 35c-2 6-7 10-13 11l-24 4c-5 1-10-2-12-6-2-5 1-10 6-12l24-10 6-22 13-9Z" fill={`url(#${id}-limb)`} stroke="#E9FCFF" strokeOpacity=".9" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m145 301-8 28m-11 10 17-5m-29 7 11 6m4-11 13 3" stroke="#7BE9F5" strokeOpacity=".58" strokeWidth=".9" strokeLinecap="round" />
      <path d="m111 339-16 4c-6 2-10 6-11 11l-1 5c0 3 2 5 5 5h34c5 0 8-3 9-7l2-8-22-10Z" fill="#DDFBFF" fillOpacity=".12" stroke="#E9FCFF" strokeOpacity=".86" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="m89 357 39 1m-27-12-4 10m14-7-2 9" stroke="#73E4F2" strokeOpacity=".65" strokeWidth=".85" strokeLinecap="round" />

      {/* Forward leg: strong thigh plane, luminous knee, and long calf line. */}
      <path
        d="m224 230 20 2c9 1 17 6 22 14l13 21-18 22-23-11c-10-5-17-13-21-23l-9-15 16-10Z"
        fill={`url(#${id}-limb)`}
        stroke="#F0FDFF"
        strokeOpacity=".94"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path d="m232 241 18 15 17 20m-42-31 8 20 24 14m-22-26 17 2 16 14" stroke="#8DEBF6" strokeOpacity=".65" strokeWidth=".95" strokeLinecap="round" />
      <path d="m248 286 14 2 12 27 14 23c3 6 3 13-1 19l-7 10c-3 4-9 5-13 2l-7-5 5-15-18-25-13-24 14-14Z" fill={`url(#${id}-limb)`} stroke="#F0FDFF" strokeOpacity=".94" strokeWidth="1.45" strokeLinejoin="round" />
      <path d="m257 294 10 25 17 27m-30-28 17-7m-7 14 15-5m-22 8 13-4" stroke="#83EAF5" strokeOpacity=".66" strokeWidth=".95" strokeLinecap="round" />
      <path d="m276 356 5 12 20 5c6 2 11 6 14 11l3 6c1 3-1 6-4 6l-40-4c-5 0-9-4-9-9l1-13 10-14Z" fill="#DDFBFF" fillOpacity=".13" stroke="#F0FDFF" strokeOpacity=".92" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="m267 385 42 4m-28-13-3 10m15-7-1 10" stroke="#7DE6F3" strokeOpacity=".68" strokeWidth=".9" strokeLinecap="round" />

      {/* Knee glow and layered joint landmarks */}
      <circle cx="257" cy="274" r="36" fill={`url(#${id}-aura)`} />
      <circle cx="257" cy="274" r="18" fill="#46DDF4" fillOpacity=".5" filter={`url(#${id}-glow)`} />
      <path d="M244 259c4-5 10-7 16-5 6 2 10 7 11 13l2 9-7 13-13 2-10-8-2-12 3-12Z" fill={`url(#${id}-joint)`} fillOpacity=".28" stroke="#A9F7FC" strokeWidth="1.25" />
      <path d="M247 259c4 4 7 8 8 13 1 5 0 11-2 16m13-30c-4 4-7 9-8 14-1 5 1 10 4 15m-19-15 12 2 15-3m-14 17 11 2" stroke="#E5FEFF" strokeOpacity=".85" strokeWidth="1" strokeLinecap="round" />
      <circle cx="257" cy="274" r="9" fill="#26DDF4" fillOpacity=".45" filter={`url(#${id}-soft-glow)`} />
      <circle cx="257" cy="274" r="5.1" fill="#C7FBFF" stroke="#F2FFFF" strokeWidth="1.2" />
      <circle cx="257" cy="274" r="1.7" fill="#10BBD8" />
      <circle cx="241" cy="260" r="2.2" fill="#B9F8FC" />
      <circle cx="274" cy="288" r="1.8" fill="#8EF1FA" />
      <path d="M229 274h8m39 0h8m-27-27v7m0 40v7" stroke="#71EAF6" strokeOpacity=".83" strokeWidth=".8" strokeLinecap="round" />

      {/* Small focus indicators and motion tracery */}
      <g stroke="#77E9F6" strokeLinecap="round" strokeWidth=".8">
        <path d="m302 242 12-6m-9 15 16-2m-17 63 13 8m-22-87 8-10" strokeOpacity=".55" />
        <path d="m139 226-10 6m-2-14-9 1m214 77 9-4" strokeOpacity=".42" />
      </g>
      <g fill="#9AF3FB">
        <circle cx="315" cy="235" r="1.5" fillOpacity=".74" />
        <circle cx="324" cy="312" r="1.3" fillOpacity=".66" />
        <circle cx="117" cy="214" r="1.2" fillOpacity=".56" />
      </g>
    </svg>
  );
}
