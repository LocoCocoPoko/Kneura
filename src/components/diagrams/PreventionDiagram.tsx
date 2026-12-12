import React from "react";

export function PreventionDiagram({ moduleId }: { moduleId: string }) {
  const knownModule = [
    "knee-warmups",
    "strengthening-mobility",
    "stability-balance",
    "recreational-football",
    "injury-prevention-education",
  ].includes(moduleId);

  if (!knownModule) return null;

  return (
    <svg viewBox="0 0 360 240" className="w-full h-auto" aria-hidden="true" focusable="false">
      <rect width="360" height="240" rx="20" fill="#F5FAFB" />
      <circle cx="316" cy="42" r="46" fill="#E9F5F7" opacity="0.72" />
      <circle cx="316" cy="42" r="29" fill="none" stroke="#CDE8EC" strokeWidth="1.25" opacity="0.8" />

      {moduleId === "knee-warmups" && (
        <>
          {/* Two smooth joint segments pivot through a gentle range of motion. */}
          <path d="M139 48C157 68 171 91 181 115" fill="none" stroke="#0F766E" strokeWidth="24" strokeLinecap="round" />
          <path d="M139 48C157 68 171 91 181 115" fill="none" stroke="#C7E9E6" strokeWidth="15" strokeLinecap="round" />
          <path d="M181 137C198 158 218 177 244 192" fill="none" stroke="#0F766E" strokeWidth="24" strokeLinecap="round" />
          <path d="M181 137C198 158 218 177 244 192" fill="none" stroke="#C7E9E6" strokeWidth="15" strokeLinecap="round" />
          <path d="M181 137L265 137" fill="none" stroke="#38AFC3" strokeWidth="13" strokeLinecap="round" opacity="0.2" />
          <path d="M181 137L265 137" fill="none" stroke="#38AFC3" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" opacity="0.8" />
          <path d="M202 100A47 47 0 0 1 231 128" fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M213 91A61 61 0 0 1 251 129" fill="none" stroke="#83D2DF" strokeWidth="2" strokeLinecap="round" />
          <path d="M225 126L232 129L231 121" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="181" cy="126" r="29" fill="#67E8F9" opacity="0.12" />
          <circle cx="181" cy="126" r="21" fill="none" stroke="#8AD4DE" strokeWidth="1.25" />
          <circle cx="181" cy="126" r="13" fill="#D8F0F3" stroke="#0F766E" strokeWidth="2" />
          <circle cx="181" cy="126" r="4" fill="#38AFC3" />
        </>
      )}

      {moduleId === "strengthening-mobility" && (
        <>
          {/* A load-spreading beam distributes force across three supported joints. */}
          <rect x="63" y="82" width="234" height="14" rx="7" fill="#0F766E" />
          <rect x="72" y="85" width="216" height="5" rx="2.5" fill="#C7E9E6" />
          {[108, 180, 252].map((x) => (
            <g key={x}>
              <path d={`M${x} 43V70`} stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" />
              <path d={`M${x - 6} 64L${x} 71L${x + 6} 64`} fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${x} 101V123`} stroke="#0F766E" strokeWidth="16" strokeLinecap="round" />
              <path d={`M${x} 101V123`} stroke="#C7E9E6" strokeWidth="9" strokeLinecap="round" />
              <path d={`M${x} 151V174`} stroke="#0F766E" strokeWidth="16" strokeLinecap="round" />
              <path d={`M${x} 151V174`} stroke="#C7E9E6" strokeWidth="9" strokeLinecap="round" />
              <circle cx={x} cy="137" r="14" fill="#DDF3F5" stroke="#0F766E" strokeWidth="2" />
              <circle cx={x} cy="137" r="4" fill="#38AFC3" />
            </g>
          ))}
          <rect x="49" y="179" width="262" height="13" rx="6.5" fill="#0F766E" />
          <rect x="61" y="182" width="238" height="4" rx="2" fill="#C7E9E6" />
          <path d="M108 203H252" stroke="#B7DDE2" strokeWidth="2" strokeLinecap="round" />
          <path d="M134 198L126 203L134 208M226 198L234 203L226 208" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}

      {moduleId === "stability-balance" && (
        <>
          {/* A centered target projects to a broad, stable support footprint. */}
          <circle cx="180" cy="75" r="49" fill="#67E8F9" opacity="0.08" />
          <circle cx="180" cy="75" r="34" fill="none" stroke="#B8E1E6" strokeWidth="1.25" />
          <circle cx="180" cy="75" r="24" fill="none" stroke="#38AFC3" strokeWidth="1.5" opacity="0.8" />
          <circle cx="180" cy="75" r="13" fill="#D8F0F3" stroke="#0F766E" strokeWidth="2" />
          <circle cx="180" cy="75" r="4" fill="#38AFC3" />
          <path d="M180 96V176" stroke="#38AFC3" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />
          <path d="M130 108C119 126 121 145 139 157M230 108C241 126 239 145 221 157" fill="none" stroke="#83D2DF" strokeWidth="2" strokeDasharray="4 6" strokeLinecap="round" />
          <path d="M126 124L119 126L122 118M234 124L241 126L238 118" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="180" cy="184" rx="83" ry="17" fill="#DDF0F2" />
          <path d="M108 184C111 174 123 171 135 175C145 179 149 186 146 191C138 196 116 195 108 184Z" fill="#0F766E" />
          <path d="M214 184C217 174 229 171 241 175C251 179 255 186 252 191C244 196 222 195 214 184Z" fill="#0F766E" />
          <path d="M118 182L135 182M116 187L138 187M224 182L241 182M222 187L244 187" stroke="#BDE9ED" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="180" cy="176" r="5" fill="#38AFC3" stroke="#F5FAFB" strokeWidth="2" />
          <path d="M154 212H206" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {moduleId === "recreational-football" && (
        <>
          {/* Curved cutting paths and angled sole marks show controlled footwork. */}
          <path d="M56 179C96 174 109 144 141 132C169 122 190 127 213 143C238 161 254 157 282 135" fill="none" stroke="#BCE5E9" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
          <path d="M67 199C114 197 128 176 152 162C178 147 200 150 224 164" fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M215 156L225 164L212 167" fill="none" stroke="#38AFC3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M180 108A45 45 0 0 1 221 138" fill="none" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
          <path d="M213 133L221 140L223 130" fill="none" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(141 132) rotate(-34)">
            <path d="M-10 -25C-3 -30 5 -28 9 -21L12 8C13 17 7 25 0 25C-7 25 -13 17 -12 8L-9 -19Z" fill="#C7E9E6" stroke="#0F766E" strokeWidth="2" />
            <path d="M-7 -9H7M-8 -2H8M-8 5H8M-6 12H6" stroke="#38AFC3" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="translate(218 155) rotate(24)">
            <path d="M-10 -25C-3 -30 5 -28 9 -21L12 8C13 17 7 25 0 25C-7 25 -13 17 -12 8L-9 -19Z" fill="#DDF3F5" stroke="#0F766E" strokeWidth="2" />
            <path d="M-7 -9H7M-8 -2H8M-8 5H8M-6 12H6" stroke="#38AFC3" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="translate(292 181)">
            <circle r="17" fill="#D8F0F3" stroke="#0F766E" strokeWidth="2" />
            <path d="M0 -7L7 -2L4 6H-4L-7 -2Z" fill="#0F766E" />
            <path d="M0 -7V-17M7 -2L16 -6M4 6L10 14M-4 6L-10 14M-7 -2L-16 -6" fill="none" stroke="#38AFC3" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <path d="M34 213H326" stroke="#C8DCE0" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {moduleId === "injury-prevention-education" && (
        <>
          {/* Gradual match-load growth contrasts with an acute spike in the late zone. */}
          <rect x="267" y="48" width="61" height="154" rx="10" fill="#FFF0DC" opacity="0.72" />
          <path d="M48 201H323M48 201V48" fill="none" stroke="#AFCBD0" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M48 163H323M48 124H323M48 86H323" stroke="#DCEBED" strokeWidth="1" strokeDasharray="3 6" />
          <path d="M58 183C91 180 116 171 143 157C170 143 194 122 219 108C235 99 249 93 266 89" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 183C91 180 116 171 143 157C170 143 194 122 219 108C235 99 249 93 266 89" fill="none" stroke="#8AD4DE" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M252 95L277 53L301 127" fill="none" stroke="#D9903D" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M277 53V191" stroke="#E9B66F" strokeWidth="1.5" strokeDasharray="3 6" />
          <circle cx="58" cy="183" r="4" fill="#38AFC3" stroke="#F5FAFB" strokeWidth="2" />
          <circle cx="143" cy="157" r="4" fill="#38AFC3" stroke="#F5FAFB" strokeWidth="2" />
          <circle cx="219" cy="108" r="4" fill="#38AFC3" stroke="#F5FAFB" strokeWidth="2" />
          <circle cx="266" cy="89" r="5" fill="#0F766E" stroke="#F5FAFB" strokeWidth="2" />
          <circle cx="277" cy="53" r="5" fill="#F2BD73" stroke="#FFF8EE" strokeWidth="2" />
          <path d="M286 180A23 23 0 0 1 309 157" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" />
          <path d="M302 157L310 157L308 165" fill="none" stroke="#38AFC3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="297" cy="180" r="3" fill="#0F766E" />
        </>
      )}
    </svg>
  );
}
