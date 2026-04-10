# 구현 계획: 커스텀 페르소나 입력 (Write 페이지)

> 관련 명세: `src/app/write/CLAUDE.md` Section 6

---

## 목표

유저가 고민을 털어놓을 대상을 자유롭게 입력할 수 있도록 한다.
기존 프리셋(엄마·아빠·친구·반려견)은 추천 칩으로 유지해 "뭘 적을지 모르겠다"는 유저의 진입 장벽을 낮춘다.

입력 가능 유형:
- 실존 인물 (예: "박지성", "오바마")
- 관계·특징 묘사 (예: "나를 10년 넘게 알아온 절친")
- 성격·성향 (예: "ENFP 성향의 친구")
- 픽션 캐릭터 (예: "나루토", "헤르미온느")

---

## 구현 범위

### 1. `src/store/emotionStore.ts`

```typescript
// PersonaCategory에 'custom' 추가
export type PersonaCategory = 'family' | 'friend' | 'pet' | 'custom'

// EmotionState에 customPersonaText 추가
interface EmotionState {
  ...
  customPersonaText: string
  setCustomPersonaText: (text: string) => void
}

// 초기값 및 reset
customPersonaText: '',
setCustomPersonaText: (customPersonaText) => set({ customPersonaText }),
reset: () => set({ ..., customPersonaText: '' }),
```

### 2. `src/components/pages/write/PersonaSelector.tsx`

현재 카테고리 탭 + 가로 스크롤 카드 UI를 **자유 입력 필드 + 추천 칩** 구조로 교체한다.

#### UI 구조

```
┌─────────────────────────────────────────┐
│  누구에게 털어놓을까요?                     │
│  [ 이름, 관계, 캐릭터 뭐든 괜찮아요 _____ ] │  ← 텍스트 입력 필드 (CloudLayer)
└─────────────────────────────────────────┘
추천  [ 다정한 엄마 ] [ 든든한 아빠 ] [ 공감 만렙 친구 ] [ 반려견 ] ...
      ← 가로 스크롤, 탭하면 입력 필드에 자동 채움
```

#### 동작 규칙

| 상황 | 동작 |
|------|------|
| 추천 칩 탭 | 입력 필드에 해당 레이블 채움 + customPersonaText 업데이트 |
| 직접 입력 | customPersonaText 실시간 업데이트 |
| 입력 필드 비어있음 | WritePage CTA 비활성 (기존 journalText 조건과 AND) |
| 선택된 칩 | 테두리/배경 강조 (현재 선택 표시) |

#### 추천 칩 목록 (기존 CATEGORY_MAP 활용)

```typescript
const PRESET_CHIPS = [
  { label: '다정한 엄마',      value: '다정한 엄마' },
  { label: '든든한 아빠',      value: '든든한 아빠' },
  { label: '공감 만렙 친구',   value: '공감 만렙 친구' },
  { label: '유쾌한 친구',      value: '유쾌한 친구' },
  { label: '해결사 친구',      value: '해결사 친구' },
  { label: '팩폭 친구',        value: '팩폭 친구' },
  { label: '반려견',           value: '반려견' },
]
```

### 3. `src/components/pages/write/WritePage.tsx`

- CTA 활성 조건 변경: `journalText.trim().length > 0` → `journalText.trim().length > 0 && customPersonaText.trim().length > 0`
- store에서 `customPersonaText` 추가 구독

---

## 변경 파일 목록

| 파일 | 변경 유형 |
|------|----------|
| `src/store/emotionStore.ts` | 수정 — customPersonaText, PersonaCategory 'custom' 추가 |
| `src/components/pages/write/PersonaSelector.tsx` | 수정 — UI 구조 전면 교체 |
| `src/components/pages/write/WritePage.tsx` | 수정 — CTA 활성 조건 변경 |
| `src/app/write/CLAUDE.md` | 수정 — 구현 완료 반영 |

---

## 구현 순서

1. `emotionStore.ts` — customPersonaText 상태 추가
2. `PersonaSelector.tsx` — 입력 필드 + 추천 칩 UI 구현
3. `WritePage.tsx` — CTA 조건 수정
4. `src/app/write/CLAUDE.md` — 명세 업데이트

---

## 디자인 제약

- 입력 필드: `CloudLayer` 컴포넌트 재사용, border 없음, placeholder는 부드러운 톤
- 추천 칩: `rounded-pill`, 선택 시 pink→purple 그라디언트 배경
- 에러 표시 금지 — 입력 비어있으면 CTA 숨김 처리 (기존 방식과 동일)
- 글자 수 제한: 칩 레이블 최대 20자
