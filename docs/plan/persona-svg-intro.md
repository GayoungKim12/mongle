# 페르소나 인트로 — SVG 일러스트로 교체

> PNG 파일 의존 제거, Icons.tsx의 SVG 컴포넌트 활용.

## 현재 문제
- `PersonaIntro`에서 `/public/images/*.png` 사용
- 커스텀 페르소나 입력 시 `mom` 이미지로 fallback → 어색함

## 해결
`Icons.tsx`에 이미 정의된 SVG 컴포넌트 사용:
`PersonaMom`, `PersonaDad`, `PersonaDog`,
`PersonaFriendEmpathy`, `PersonaFriendBright`, `PersonaFriendHonest`, `PersonaFriendThinker`

커스텀 페르소나 입력 시 → 이미지 영역 없이 이름·태그라인만 표시.

## SVG 매핑 테이블

```ts
// src/constants/persona/svgMap.ts
export const PERSONA_SVG: Partial<Record<PersonaId, ComponentType<{ size?: number }>>> = {
  mom:            PersonaMom,
  dad:            PersonaDad,
  friend_empathy: PersonaFriendEmpathy,
  friend_bright:  PersonaFriendBright,
  friend_honest:  PersonaFriendHonest,
  friend_thinker: PersonaFriendThinker,
  dog:            PersonaDog,
}
```

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/constants/persona/svgMap.ts` | 신규: PersonaId → SVG 컴포넌트 매핑 |
| `src/components/pages/result/PersonaIntro.tsx` | `next/image` → SVG 컴포넌트로 교체, 커스텀 시 이미지 미표시 |

## 커스텀 페르소나 처리
```tsx
const SvgComponent = isCustomPersona ? null : PERSONA_SVG[persona]

// SvgComponent가 있으면 렌더, 없으면 이름만
{SvgComponent && <SvgComponent size={72} />}
```
