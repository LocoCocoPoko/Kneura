import React from "react";

export function PreventionDiagram({ moduleId }: { moduleId: string }) {
  if (moduleId === "knee-warmups") {
    return (
      <svg viewBox="0 0 360 240" className="w-full h-auto" aria-hidden="true" focusable="false">
        <rect width="360" height="240" rx="20" fill="#F5FAFB" />
        <circle cx="82" cy="73" r="42" fill="#E9F5F7" />
        <circle cx="82" cy="73" r="28" fill="none" stroke="#CDE8EC" strokeWidth="1.5" />
        <path d="M36 207H324" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="190" cy="204" rx="55" ry="7" fill="#DCEDEF" />

        {/* Light fingertip support */}
        <path d="M282 89V207M268 207H296M271 89H293" fill="none" stroke="#8DB8C0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M280 93V207" stroke="#B9D6DA" strokeWidth="1.5" />

        {/* A relaxed, upright torso with a softly bent active knee */}
        <circle cx="161" cy="42" r="14" fill="#C7E9E6" />
        <path d="M148 39C150 27 170 24 176 37C169 34 160 35 151 43Z" fill="#0F766E" />
        <path d="M157 56L158 65" stroke="#0F766E" strokeWidth="8" strokeLinecap="round" />
        <path d="M148 65Q158 59 171 65L184 102Q184 111 174 119L147 108Q143 96 145 79Z" fill="#0F766E" />
        <path d="M151 72Q141 84 139 101" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" />
        <path d="M151 72Q141 84 139 101" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" />
        <path d="M169 71Q194 77 218 85L267 94" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M169 71Q194 77 218 85L267 94" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M267 94Q272 93 276 94" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" />

        {/* Steady leg */}
        <path d="M157 110Q164 113 173 115L174 157L177 194" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M157 110Q164 113 173 115L174 157L177 194" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M177 194Q185 194 192 199Q195 202 192 205H170Q169 200 177 194Z" fill="#38AFC3" />
        {/* Controlled bend */}
        <path d="M171 115Q188 125 202 144L194 173L216 194" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M171 115Q188 125 202 144L194 173L216 194" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M216 194Q224 194 231 199Q234 202 230 205H209Q208 200 216 194Z" fill="#38AFC3" />

        {/* Gentle range-of-motion arcs */}
        <path d="M222 128Q235 141 232 158" fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M231 123Q247 142 242 164" fill="none" stroke="#83D2DF" strokeWidth="2" strokeLinecap="round" />
        <path d="M219 156L226 157L223 150" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="202" cy="144" r="4" fill="#38AFC3" />
      </svg>
    );
  }

  if (moduleId === "strengthening-mobility") {
    return (
      <svg viewBox="0 0 360 240" className="w-full h-auto" aria-hidden="true" focusable="false">
        <rect width="360" height="240" rx="20" fill="#F5FAFB" />
        <circle cx="282" cy="66" r="42" fill="#E9F5F7" />
        <circle cx="282" cy="66" r="25" fill="none" stroke="#CDE8EC" strokeWidth="1.5" />
        <path d="M36 207H324" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="170" cy="204" rx="56" ry="7" fill="#DCEDEF" />

        {/* Chair set just behind the rising figure */}
        <path d="M225 111V157Q225 160 229 160H279M234 160V207M271 160V207M225 119H247" fill="none" stroke="#78AAB3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M225 111V157Q225 160 229 160H279" fill="none" stroke="#C6E3E6" strokeWidth="2" strokeLinecap="round" />

        {/* Leaning torso and head */}
        <circle cx="132" cy="48" r="14" fill="#C7E9E6" />
        <path d="M120 45C122 32 141 30 147 43C139 39 130 41 122 50Z" fill="#0F766E" />
        <path d="M132 62L137 71" stroke="#0F766E" strokeWidth="8" strokeLinecap="round" />
        <path d="M123 70Q132 64 145 71L171 102Q176 109 169 119L140 124Q130 115 126 100Z" fill="#0F766E" />
        <path d="M128 75Q151 80 169 88L198 95" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M128 75Q151 80 169 88L198 95" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M141 78Q164 84 183 101" fill="none" stroke="#0F766E" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M141 78Q164 84 183 101" fill="none" stroke="#C7E9E6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Legs transferring weight into a steady stand */}
        <path d="M148 116Q157 119 169 120L171 155L166 194" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M148 116Q157 119 169 120L171 155L166 194" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M166 194Q174 194 181 199Q184 202 181 205H160Q159 200 166 194Z" fill="#38AFC3" />
        <path d="M160 117Q177 120 192 139L203 171L208 194" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M160 117Q177 120 192 139L203 171L208 194" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M208 194Q216 194 223 199Q226 202 223 205H202Q201 200 208 194Z" fill="#38AFC3" />

        {/* Upward drive cue */}
        <path d="M250 145V91" fill="none" stroke="#38AFC3" strokeWidth="3" strokeLinecap="round" />
        <path d="M243 101L250 91L257 101" fill="none" stroke="#38AFC3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M239 150H260" stroke="#B4DDE2" strokeWidth="2" strokeLinecap="round" />
        <circle cx="192" cy="139" r="4" fill="#38AFC3" />
      </svg>
    );
  }

  if (moduleId === "stability-balance") {
    return (
      <svg viewBox="0 0 360 240" className="w-full h-auto" aria-hidden="true" focusable="false">
        <rect width="360" height="240" rx="20" fill="#F5FAFB" />
        <circle cx="82" cy="72" r="43" fill="#E9F5F7" />
        <circle cx="82" cy="72" r="27" fill="none" stroke="#CDE8EC" strokeWidth="1.5" />
        <path d="M36 207H324" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="172" cy="204" rx="43" ry="7" fill="#DCEDEF" />

        {/* Quiet hand support */}
        <path d="M280 81V207M267 207H293M269 81H291" fill="none" stroke="#8DB8C0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M278 84V207" stroke="#B9D6DA" strokeWidth="1.5" />

        {/* Alignment guide and stable base */}
        <path d="M166 57V193" fill="none" stroke="#57B9C9" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" opacity="0.75" />
        <path d="M143 202Q167 195 192 202" fill="none" stroke="#38AFC3" strokeWidth="3" strokeLinecap="round" />

        <circle cx="166" cy="40" r="14" fill="#C7E9E6" />
        <path d="M153 37C155 25 174 23 180 36C172 33 163 34 155 42Z" fill="#0F766E" />
        <path d="M162 54L163 63" stroke="#0F766E" strokeWidth="8" strokeLinecap="round" />
        <path d="M152 63Q163 58 175 64L183 103Q182 113 171 119L146 108Q144 95 146 78Z" fill="#0F766E" />

        {/* Relaxed balancing arm and lightly supported hand */}
        <path d="M153 71Q143 81 136 96L130 119" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M153 71Q143 81 136 96L130 119" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M174 71Q197 74 220 81L266 86" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M174 71Q197 74 220 81L266 86" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Lifted leg */}
        <path d="M155 110Q172 112 188 128L203 121L205 103" fill="none" stroke="#0F766E" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M155 110Q172 112 188 128L203 121L205 103" fill="none" stroke="#C7E9E6" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M205 103Q207 98 207 94" fill="none" stroke="#C7E9E6" strokeWidth="9" strokeLinecap="round" />
        {/* Grounded leg */}
        <path d="M158 111Q164 115 171 117L168 155L168 194" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M158 111Q164 115 171 117L168 155L168 194" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M168 194Q176 194 183 199Q186 202 183 205H162Q161 200 168 194Z" fill="#38AFC3" />
        <circle cx="188" cy="128" r="4" fill="#38AFC3" />
      </svg>
    );
  }

  if (moduleId === "recreational-football") {
    return (
      <svg viewBox="0 0 360 240" className="w-full h-auto" aria-hidden="true" focusable="false">
        <rect width="360" height="240" rx="20" fill="#F5FAFB" />
        <circle cx="79" cy="69" r="42" fill="#E9F5F7" />
        <path d="M36 207H324" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="177" cy="204" rx="49" ry="7" fill="#DCEDEF" />

        {/* Curved approach and controlled deceleration */}
        <path d="M310 76C295 99 277 119 254 136" fill="none" stroke="#65C5D2" strokeWidth="2.5" strokeDasharray="5 7" strokeLinecap="round" />
        <path d="M257 129L252 138L263 137" fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Athletic torso pitched forward, arms open for balance */}
        <circle cx="164" cy="43" r="14" fill="#C7E9E6" />
        <path d="M152 40C154 28 173 26 179 39C171 35 161 37 154 45Z" fill="#0F766E" />
        <path d="M163 57L165 66" stroke="#0F766E" strokeWidth="8" strokeLinecap="round" />
        <path d="M154 66Q165 61 177 67L190 101Q190 111 180 119L151 110Q147 98 149 81Z" fill="#0F766E" />
        <path d="M155 73Q139 79 126 92L111 96" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M155 73Q139 79 126 92L111 96" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M175 71Q194 63 210 57L224 49" fill="none" stroke="#0F766E" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M175 71Q194 63 210 57L224 49" fill="none" stroke="#C7E9E6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

        {/* Landing leg compresses gently through a bent knee */}
        <path d="M160 109Q172 114 183 123L168 156L178 188" fill="none" stroke="#0F766E" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M160 109Q172 114 183 123L168 156L178 188" fill="none" stroke="#C7E9E6" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M178 188Q186 190 193 196Q196 199 192 202H172Q170 196 178 188Z" fill="#38AFC3" />
        {/* Trailing leg follows through */}
        <path d="M175 111Q194 116 207 131L228 143L249 149" fill="none" stroke="#0F766E" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M175 111Q194 116 207 131L228 143L249 149" fill="none" stroke="#C7E9E6" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M249 149Q257 149 263 153" fill="none" stroke="#C7E9E6" strokeWidth="10" strokeLinecap="round" />

        {/* Soft landing ripples */}
        <path d="M145 199Q157 193 169 199M140 204Q155 197 171 204" fill="none" stroke="#57B9C9" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        <circle cx="183" cy="123" r="4" fill="#38AFC3" />

        {/* Football */}
        <g transform="translate(284 170) rotate(-25)">
          <circle cx="0" cy="0" r="18" fill="#D8F0F3" stroke="#0F766E" strokeWidth="2" />
          <path d="M0 -7L7 -2L4 6H-4L-7 -2Z" fill="#0F766E" />
          <path d="M0 -7V-18M7 -2L17 -6M4 6L10 15M-4 6L-10 15M-7 -2L-17 -6" fill="none" stroke="#38AFC3" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <path d="M270 191Q284 196 298 191" fill="none" stroke="#B6DCE1" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return null;
}
