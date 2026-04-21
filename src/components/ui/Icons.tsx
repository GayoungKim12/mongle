'use client'

import React, { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

/* ─── Navigation ─────────────────────────────────────────── */

export function IconHome({ size = 24, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M3 11L12 3l9 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10v10a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1V10" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="3" r="1.5" fill="currentColor" opacity="0.4" />
    </svg>
  )
}

export function IconPen({ size = 24, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...p}>
      <path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.5 5.5l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

export function IconArchive({ size = 24, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...p}>
      <rect x="2" y="3" width="20" height="5" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M4 8v12a2 2 0 002 2h12a2 2 0 002-2V8" stroke="currentColor" strokeWidth="2" />
      <path d="M9 13h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/* ─── Status Bar ─────────────────────────────────────────── */

export function IconSignal({ size = 16, ...p }: P) {
  return (
    <svg width={size} height={size * 0.875} viewBox="0 0 16 14" fill="currentColor" {...p}>
      <rect x="0" y="9" width="3" height="5" rx="1" opacity="0.3" />
      <rect x="4.5" y="6" width="3" height="8" rx="1" opacity="0.6" />
      <rect x="9" y="3" width="3" height="11" rx="1" opacity="0.9" />
      <rect x="13.5" y="0" width="2.5" height="14" rx="1" />
    </svg>
  )
}

export function IconBattery({ size = 22, ...p }: P) {
  return (
    <svg width={size} height={Math.round(size * 0.5)} viewBox="0 0 22 11" fill="none" {...p}>
      <rect x="0.75" y="0.75" width="17.5" height="9.5" rx="2.2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.5" y="2.5" width="13" height="6" rx="1.2" fill="currentColor" />
      <path d="M19.5 3.5v4a2.2 2.2 0 000-4z" fill="currentColor" />
    </svg>
  )
}

/* ─── Content ────────────────────────────────────────────── */

export function IconCloud({ size = 24, filled = true, ...p }: P & { filled?: boolean }) {
  return (
    <svg width={size} height={Math.round(size * 0.75)} viewBox="0 0 28 21" fill="none" {...p}>
      <path
        d="M7.5 19C4.5 19 2 16.6 2 13.5 2 10.5 4.3 8.1 7.2 7.9 7.5 5 9.9 3 13 3c1.9 0 3.6.9 4.8 2.3.7-.2 1.5-.3 2.2-.3 3.3 0 6 2.7 6 6 0 .3 0 .7-.1 1C27.2 12.8 28 14.3 28 16c0 1.7-1.3 3-3 3H7.5Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth="1.6"
      />
    </svg>
  )
}

export function IconCloudOutline({ size = 24, ...p }: P) {
  return (
    <svg width={size} height={Math.round(size * 0.75)} viewBox="0 0 29 21" fill="none" {...p}>
      <path
        d="M7.5 19C4.5 19 2 16.6 2 13.5 2 10.5 4.3 8.1 7.2 7.9 7.5 5 9.9 3 13 3c1.9 0 3.6.9 4.8 2.3.7-.2 1.5-.3 2.2-.3 3.3 0 6 2.7 6 6 0 .3 0 .7-.1 1C27.2 12.8 28 14.3 28 16c0 1.7-1.3 3-3 3H7.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IconHeadphones({ size = 20, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...p}>
      <path d="M3 10V8a7 7 0 0114 0v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="1" y="10" width="4" height="6" rx="2" fill="currentColor" />
      <rect x="15" y="10" width="4" height="6" rx="2" fill="currentColor" />
    </svg>
  )
}

export function IconVideo({ size = 20, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...p}>
      <rect x="1" y="3" width="18" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7.5 7l6.5 3-6.5 3V7z" fill="currentColor" />
    </svg>
  )
}

export function IconBook({ size = 20, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" {...p}>
      <path d="M10 17S7 15.5 4 16V4c3-.5 6 1 6 1s3-1.5 6-1v12c-3-.5-6 1-6 1z" stroke="currentColor" strokeWidth="1.7"
            strokeLinejoin="round" />
      <path d="M10 5v12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

/* ─── Decoration ─────────────────────────────────────────── */

export function IconSparkle({ size = 14, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" {...p}>
      <path d="M7 0l1.4 5.6L14 7l-5.6 1.4L7 14 5.6 8.4 0 7l5.6-1.4z" />
    </svg>
  )
}

export function IconSparkleRound({ size = 12, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="currentColor" {...p}>
      <circle cx="6" cy="6" r="2.5" />
      <rect x="5.2" y="0" width="1.6" height="4" rx="0.8" />
      <rect x="5.2" y="8" width="1.6" height="4" rx="0.8" />
      <rect x="0" y="5.2" width="4" height="1.6" rx="0.8" />
      <rect x="8" y="5.2" width="4" height="1.6" rx="0.8" />
    </svg>
  )
}

/* ─── Persona Illustrations ──────────────────────────────── */
/* Style: Korean webtoon flat illustration                    */
/* Key: oval face · arch closed eyes · open smile + teeth    */

/* Shared skin / hair / mouth constants (comments only) */

/* skin: #FFD4A8  hair: #1E1A16  mouth-bg: #D86060         */

export function PersonaMom({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* — shirt (lavender) */}
      <path d="M5 64 C5 54 15 50 32 49 C49 50 59 54 59 64Z" fill="#C4AEE4" />
      {/* — neck */}
      <rect x="27" y="43" width="10" height="10" rx="3" fill="#FFD4A8" />
      {/* — hair body (behind face) */}
      <ellipse cx="32" cy="22" rx="19" ry="21" fill="#1E1A16" />
      {/* — left side long hair */}
      <path d="M12 26 Q9 40 13 55 Q17 59 19 57 Q15 45 14 30Z" fill="#1E1A16" />
      {/* — low side ponytail (right, drawn behind face) */}
      <ellipse cx="51" cy="46" rx="7" ry="13" fill="#1E1A16" transform="rotate(-18 51 46)" />
      {/* — face (oval) */}
      <ellipse cx="32" cy="26" rx="16" ry="19" fill="#FFD4A8" />
      {/* — bangs */}
      <path d="M16 22 Q19 7 32 6 Q45 7 48 22 Q42 16 32 16 Q22 16 16 22Z" fill="#1E1A16" />
      {/* — closed happy eyes (∩ arches) */}
      <path d="M18 24 Q23 20 28 24" stroke="#1E1A16" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M36 24 Q41 20 46 24" stroke="#1E1A16" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* — lash ticks outer corners */}
      <path d="M18 24 L16 22.2" stroke="#1E1A16" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M46 24 L48 22.2" stroke="#1E1A16" strokeWidth="1.4" strokeLinecap="round" />
      {/* — nose dots */}
      <circle cx="30" cy="31" r="1.1" fill="rgba(195,130,100,0.50)" />
      <circle cx="34" cy="31" r="1.1" fill="rgba(195,130,100,0.50)" />
      {/* — rosy cheeks */}
      <ellipse cx="13" cy="29" rx="7.5" ry="5" fill="rgba(235,130,128,0.62)" />
      <ellipse cx="51" cy="29" rx="7.5" ry="5" fill="rgba(235,130,128,0.62)" />
      {/* — open mouth: pink interior */}
      <path d="M21 36 Q32 47 43 36 Q39 47 32 48 Q25 47 21 36Z" fill="#D86060" />
      {/* — teeth */}
      <path d="M21 36 Q32 43 43 36 Q39 41 32 42 Q25 41 21 36Z" fill="white" />
      {/* — hair clip accent */}
      <circle cx="47" cy="25" r="3" fill="#F4B8D0" stroke="white" strokeWidth="1" />
    </svg>
  )
}

export function PersonaDad({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* — shirt (blue) */}
      <path d="M5 64 C5 54 15 50 32 49 C49 50 59 54 59 64Z" fill="#7898C0" />
      {/* — polo collar hint */}
      <path d="M28 49 L32 53 L36 49" stroke="#5F7EA8" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* — neck */}
      <rect x="27" y="43" width="10" height="10" rx="3" fill="#FFD09A" />
      {/* — hair body */}
      <ellipse cx="32" cy="21" rx="19" ry="18" fill="#1E1A16" />
      {/* — short sides */}
      <rect x="12" y="22" width="7" height="13" rx="3.5" fill="#1E1A16" />
      <rect x="45" y="22" width="7" height="13" rx="3.5" fill="#1E1A16" />
      {/* — face */}
      <ellipse cx="32" cy="27" rx="17" ry="19" fill="#FFD09A" />
      {/* — bangs, slight part */}
      <path d="M14 21 Q17 8 32 7 Q47 8 50 21 Q43 15 32 15 Q21 15 14 21Z" fill="#1E1A16" />
      {/* — closed happy eyes */}
      <path d="M18 24 Q23 20 28 24" stroke="#1E1A16" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M36 24 Q41 20 46 24" stroke="#1E1A16" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* — lash ticks */}
      <path d="M18 24 L16 22.2" stroke="#1E1A16" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M46 24 L48 22.2" stroke="#1E1A16" strokeWidth="1.4" strokeLinecap="round" />
      {/* — nose dots */}
      <circle cx="30" cy="31" r="1.1" fill="rgba(185,120,90,0.50)" />
      <circle cx="34" cy="31" r="1.1" fill="rgba(185,120,90,0.50)" />
      {/* — cheeks */}
      <ellipse cx="13" cy="29" rx="7" ry="4.5" fill="rgba(228,128,125,0.55)" />
      <ellipse cx="51" cy="29" rx="7" ry="4.5" fill="rgba(228,128,125,0.55)" />
      {/* — open mouth */}
      <path d="M21 36 Q32 48 43 36 Q39 48 32 49 Q25 48 21 36Z" fill="#D86060" />
      <path d="M21 36 Q32 43 43 36 Q39 41 32 42 Q25 41 21 36Z" fill="white" />
    </svg>
  )
}

export function PersonaDog({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* — floppy ears */}
      <ellipse cx="11" cy="33" rx="10" ry="17" fill="#C49048" transform="rotate(14 11 33)" />
      <ellipse cx="11" cy="33" rx="6.5" ry="11" fill="#D4A860" transform="rotate(14 11 33)" />
      <ellipse cx="53" cy="33" rx="10" ry="17" fill="#C49048" transform="rotate(-14 53 33)" />
      <ellipse cx="53" cy="33" rx="6.5" ry="11" fill="#D4A860" transform="rotate(-14 53 33)" />
      {/* — head */}
      <ellipse cx="32" cy="30" rx="21" ry="20" fill="#E8C080" />
      {/* — muzzle */}
      <ellipse cx="32" cy="38" rx="13" ry="9" fill="#EED0A0" />
      {/* — fur tuft */}
      <path d="M26 12 Q32 7 38 12 Q35 15 32 13 Q29 15 26 12Z" fill="#C49048" />
      {/* — sparkly eyes */}
      <circle cx="22" cy="27" r="4.5" fill="#3A2A1A" />
      <circle cx="42" cy="27" r="4.5" fill="#3A2A1A" />
      <circle cx="23.8" cy="25.2" r="2" fill="white" />
      <circle cx="43.8" cy="25.2" r="2" fill="white" />
      <circle cx="22.5" cy="28" r="0.9" fill="white" opacity="0.5" />
      <circle cx="42.5" cy="28" r="0.9" fill="white" opacity="0.5" />
      {/* — nose */}
      <ellipse cx="32" cy="37" rx="5" ry="3.8" fill="#5A3A28" />
      <ellipse cx="30.8" cy="35.8" rx="1.6" ry="1.1" fill="rgba(255,255,255,0.4)" />
      {/* — open doggy mouth */}
      <path d="M25 42 Q29 50 32 46 Q35 50 39 42" stroke="#5A3A28" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* — cheeks */}
      <ellipse cx="13" cy="36" rx="7.5" ry="5" fill="rgba(235,130,128,0.58)" />
      <ellipse cx="51" cy="36" rx="7.5" ry="5" fill="rgba(235,130,128,0.58)" />
    </svg>
  )
}

/* ─── Cloud Button Shape ─────────────────────────────────── */

/**
 * 구름 형태 버튼 배경 SVG.
 * 부모 요소를 `relative`로 두고 `absolute inset-0 w-full h-full`로 사용.
 * 부모에 `filter: drop-shadow(...)` 적용 시 구름 외곽선에 맞는 그림자가 생성됨.
 */
export function CloudButtonBg({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 310 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {/* 세로 방향 글래스 fill: 상단 밝고 하단 살짝 더 투명 */}
        <linearGradient id="cloudGlassFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.52)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.20)" />
        </linearGradient>
        {/* 테두리 — 상단 밝고 하단 살짝 어둡게 */}
        <linearGradient id="cloudGlassBorder" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.70)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.50)" />
        </linearGradient>
      </defs>

      {/* 구름 본체 — 반투명 글래스 fill + 흰 테두리 */}
      <path
        d="M 24 70 C 4 70 2 50 14 42 C 12 22 34 16 54 26 C 56 6 78 0 98 14 C 114 2 140 0 160 14 C 176 2 204 0 224 14 C 240 4 264 12 276 28 C 290 28 304 46 302 60 C 308 74 292 78 278 72 Z"
        fill="url(#cloudGlassFill)"
        stroke="url(#cloudGlassBorder)"
        // strokeWidth="1.5"
      />

      {/* 봉우리 상단 내부 하이라이트 선 — 유리 질감 강조 */}
      <path
        d="M 54 26 C 56 6 78 0 98 14 C 114 2 140 0 160 14 C 176 2 204 0 224 14 C 240 4 264 12 276 28"
        stroke="rgba(255,255,255,0.42)"
        // strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

    </svg>
  )
}

/* ─── Friend Personas (Korean flat illustration style) ───── */

export function PersonaFriendEmpathy({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Shirt — rose pink */}
      <path d="M6 64 C6 55 16 51 32 50 C48 51 58 55 58 64Z" fill="#F0A8B8" />
      {/* Neck */}
      <rect x="26" y="43" width="12" height="9" rx="3" fill="#FFCCA0" />
      {/* Hair back — voluminous wavy */}
      <ellipse cx="32" cy="23" rx="21" ry="22" fill="#231A12" />
      {/* Long wavy sides */}
      <path d="M10 26 Q7 38 11 52 Q15 56 18 54 Q14 44 12 34Z" fill="#231A12" />
      <path d="M54 26 Q57 38 53 52 Q49 56 46 54 Q50 44 52 34Z" fill="#231A12" />
      {/* Face */}
      <ellipse cx="32" cy="28" rx="17" ry="18" fill="#FFCCA0" />
      {/* Bangs */}
      <path d="M15 22 Q17 8 32 7 Q47 8 49 22 Q43 17 32 17 Q21 17 15 22Z" fill="#231A12" />
      {/* Closed warm eyes */}
      <path d="M19 26 Q23 23 27 26" stroke="#231A12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M37 26 Q41 23 45 26" stroke="#231A12" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      {/* Lashes */}
      <path d="M19 26 L17.5 24.5" stroke="#231A12" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M27 26 L28.5 24.5" stroke="#231A12" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M37 26 L35.5 24.5" stroke="#231A12" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M45 26 L46.5 24.5" stroke="#231A12" strokeWidth="1.4" strokeLinecap="round" />
      {/* Very strong rosy cheeks */}
      <ellipse cx="14" cy="33" rx="8.5" ry="5.5" fill="rgba(236,174,187,0.82)" />
      <ellipse cx="50" cy="33" rx="8.5" ry="5.5" fill="rgba(236,174,187,0.82)" />
      {/* Big warm smile */}
      <path d="M21 37 Q32 46 43 37" stroke="#C47A7A" strokeWidth="2.3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function PersonaFriendBright({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Shirt — sunny yellow */}
      <path d="M6 64 C6 55 16 51 32 50 C48 51 58 55 58 64Z" fill="#F0CC50" />
      {/* Neck */}
      <rect x="26" y="43" width="12" height="9" rx="3" fill="#FFD4A0" />
      {/* Hair — slightly upswept/energetic */}
      <ellipse cx="32" cy="21" rx="20" ry="19" fill="#231A12" />
      {/* Top tuft */}
      <path d="M24 9 Q32 3 40 9 Q37 13 32 11 Q27 13 24 9Z" fill="#231A12" />
      {/* Short sides */}
      <rect x="11" y="22" width="8" height="16" rx="4" fill="#231A12" />
      <rect x="45" y="22" width="8" height="16" rx="4" fill="#231A12" />
      {/* Face */}
      <ellipse cx="32" cy="28" rx="17" ry="18" fill="#FFD4A0" />
      {/* Bangs */}
      <path d="M15 21 Q17 8 32 7 Q47 8 49 21 Q42 15 32 15 Q22 15 15 21Z" fill="#231A12" />
      {/* Open bright eyes */}
      <circle cx="23" cy="27" r="4" fill="#3A2A1A" />
      <circle cx="41" cy="27" r="4" fill="#3A2A1A" />
      <circle cx="24.6" cy="25.5" r="1.7" fill="white" />
      <circle cx="42.6" cy="25.5" r="1.7" fill="white" />
      <circle cx="23" cy="27.9" r="0.9" fill="white" opacity="0.5" />
      <circle cx="41" cy="27.9" r="0.9" fill="white" opacity="0.5" />
      {/* Sunny warm cheeks */}
      <ellipse cx="14" cy="33" rx="7.5" ry="5" fill="rgba(244,196,100,0.68)" />
      <ellipse cx="50" cy="33" rx="7.5" ry="5" fill="rgba(244,196,100,0.68)" />
      {/* Big grin */}
      <path d="M20 37 Q32 47 44 37" stroke="#C47A50" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function PersonaFriendHonest({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Shirt — sky blue */}
      <path d="M6 64 C6 55 16 51 32 50 C48 51 58 55 58 64Z" fill="#78AACC" />
      {/* Neck */}
      <rect x="26" y="43" width="12" height="9" rx="3" fill="#FFDAB0" />
      {/* Hair — neat, clean cut */}
      <ellipse cx="32" cy="21" rx="19" ry="18" fill="#231A12" />
      <rect x="12" y="22" width="7" height="14" rx="3.5" fill="#231A12" />
      <rect x="45" y="22" width="7" height="14" rx="3.5" fill="#231A12" />
      {/* Face */}
      <ellipse cx="32" cy="28" rx="17" ry="17" fill="#FFDAB0" />
      {/* Neat bangs */}
      <path d="M15 22 Q16 10 32 8 Q48 10 49 22 Q43 17 32 17 Q21 17 15 22Z" fill="#231A12" />
      {/* Glasses */}
      <rect x="16" y="24" width="13" height="9" rx="4.5" stroke="#6A5A4A" strokeWidth="1.8"
            fill="rgba(181,203,232,0.22)" />
      <rect x="35" y="24" width="13" height="9" rx="4.5" stroke="#6A5A4A" strokeWidth="1.8"
            fill="rgba(181,203,232,0.22)" />
      <path d="M29 28.5 L35 28.5" stroke="#6A5A4A" strokeWidth="1.8" />
      <path d="M12.5 26.5 L16 27.5" stroke="#6A5A4A" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M51.5 26.5 L48 27.5" stroke="#6A5A4A" strokeWidth="1.6" strokeLinecap="round" />
      {/* Direct eyes */}
      <circle cx="22.5" cy="28.5" r="2.8" fill="#3A2A1A" />
      <circle cx="41.5" cy="28.5" r="2.8" fill="#3A2A1A" />
      <circle cx="23.5" cy="27.4" r="1.1" fill="white" />
      <circle cx="42.5" cy="27.4" r="1.1" fill="white" />
      {/* Cool blue cheeks */}
      <ellipse cx="14" cy="35" rx="6.5" ry="4" fill="rgba(181,203,232,0.48)" />
      <ellipse cx="50" cy="35" rx="6.5" ry="4" fill="rgba(181,203,232,0.48)" />
      {/* Confident smile */}
      <path d="M24 38 Q32 43 40 38" stroke="#B07050" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function IconHistory({ size = 24, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...p}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PersonaFriendThinker({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Shirt — soft lavender */}
      <path d="M6 64 C6 55 16 51 32 50 C48 51 58 55 58 64Z" fill="#B0A0D8" />
      {/* Neck */}
      <rect x="26" y="43" width="12" height="9" rx="3" fill="#FFD8C0" />
      {/* Hair — long straight, center part */}
      <ellipse cx="32" cy="22" rx="20" ry="20" fill="#231A12" />
      {/* Long straight sides */}
      <rect x="9" y="26" width="9" height="28" rx="4.5" fill="#231A12" />
      <rect x="46" y="26" width="9" height="28" rx="4.5" fill="#231A12" />
      {/* Face */}
      <ellipse cx="32" cy="28" rx="17" ry="18" fill="#FFD8C0" />
      {/* Center-part bangs */}
      <path d="M15 22 Q20 9 32 8 Q44 9 49 22 Q42 15 32 15 Q22 15 15 22Z" fill="#231A12" />
      {/* Half-lidded thoughtful eyes */}
      <ellipse cx="23" cy="28" rx="3.5" ry="3" fill="#3A2A2A" />
      <ellipse cx="41" cy="28" rx="3.5" ry="3" fill="#3A2A2A" />
      {/* Droopy upper lids */}
      <path d="M19.5 26.5 Q23 24 26.5 26.5" stroke="#231A12" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M37.5 26.5 Q41 24 44.5 26.5" stroke="#231A12" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="23.5" cy="27.8" r="1.2" fill="white" />
      <circle cx="41.5" cy="27.8" r="1.2" fill="white" />
      {/* Soft lavender cheeks */}
      <ellipse cx="14" cy="33" rx="7" ry="4.5" fill="rgba(205,191,227,0.58)" />
      <ellipse cx="50" cy="33" rx="7" ry="4.5" fill="rgba(205,191,227,0.58)" />
      {/* Gentle smile */}
      <path d="M24 38 Q32 44 40 38" stroke="#9A7A90" strokeWidth="1.9" strokeLinecap="round" fill="none" />
    </svg>
  )
}


