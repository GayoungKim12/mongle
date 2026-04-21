# Version D — 페르소나 등장 연출 (캐릭터 몰입)

> 우선순위 3번. 페르소나 아이덴티티 강화, 재방문 유도.

## 목표
현재 작은 아바타(48px)를 결과 페이지 최상단에 더 크게 등장시키고,
페르소나 이름·한 줄 소개 fade-in으로 "이 페르소나에게 위로받는" 몰입감 강화.

---

## 페르소나 테마 정의

```ts
// src/constants/persona/theme.ts
export const PERSONA_THEME: Record<PersonaId, { name: string; tagline: string; accent: string }> = {
  mom:            { name: '엄마',       tagline: '세상에서 가장 내 편',     accent: '#FADADD' },
  dad:            { name: '아빠',       tagline: '묵직하고 든든한 한마디',   accent: '#D6E8FF' },
  friend_empathy: { name: '공감 친구',  tagline: '완전히 이해해, 나라도 그랬을 거야', accent: '#E6D6FF' },
  friend_bright:  { name: '밝은 친구',  tagline: '같이 있어줄게, 조금씩 괜찮아질 거야', accent: '#FFF0D6' },
  friend_honest:  { name: '솔직한 친구', tagline: '포장 없이, 진심으로',     accent: '#D6F0E8' },
  friend_thinker: { name: '분석 친구',  tagline: '차분하게 같이 생각해보자', accent: '#E0D6FF' },
  dog:            { name: '반려견',     tagline: '그냥 여기 있을게, 항상 네 편', accent: '#FFF3D6' },
  // mbti 비활성화 유지
  mbti_nf: { name: '', tagline: '', accent: '#FADADD' },
  mbti_nt: { name: '', tagline: '', accent: '#FADADD' },
  mbti_sf: { name: '', tagline: '', accent: '#FADADD' },
  mbti_st: { name: '', tagline: '', accent: '#FADADD' },
}
```

---

## PersonaIntro 컴포넌트

```tsx
// src/components/pages/result/PersonaIntro.tsx
// 아바타 72px + 이름 + tagline, blur→clear fade-in
```

---

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/constants/persona/theme.ts` | 신규: 페르소나별 이름·태그라인·accent 색상 |
| `src/components/pages/result/PersonaIntro.tsx` | 신규: 인트로 컴포넌트 |
| `src/components/pages/result/ResultPage.tsx` | `<PersonaIntro />` 추가 (AiMessage 위) |
| `src/components/pages/result/AiMessage.tsx` | 아바타 중복 제거 또는 크기 축소 검토 |

---

## 검증
1. 각 페르소나 선택 후 결과 페이지 진입 → 해당 이름·태그라인 표시 확인
2. 인트로 → AiMessage 전환이 자연스러운지 확인
3. 커스텀 페르소나 입력 시 인트로 fallback 처리 확인
