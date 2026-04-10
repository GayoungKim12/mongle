# 쓰기 페이지 기능 명세

> 라우트: `/write`  
> 역할: 오늘 하루 감정·생각을 자유롭게 적고, 공감 캐릭터를 선택한 뒤 AI 결과 페이지로 이동

---

## 1. 페이지 구성

| 영역 | 내용 |
|------|------|
| 장식 | 상단 컬러 도트 3종 (float 애니메이션) |
| 헤더 | "누구에게 털어놓을까요?" + Sparkle 아이콘 |
| 서브헤더 | "오늘의 마음을 편하게 꺼내보세요" |
| 공감 셀렉터 | 카테고리 탭 + 캐릭터 가로 스크롤 카드 (textarea **위**에 위치) |
| 중앙 | 텍스트 입력 영역 (CloudLayer 글래스모피즘, border 없음) |
| Placeholder | "오늘 하루, 어떤 일이 있었나요?\n정리하지 않아도 괜찮아요.\n생각나는 대로 모두 쏟아내 보세요." |
| 글자 수 | 우하단 subtle 카운터 (`{count} / 1000`) |
| 하단 CTA | "내 마음 구름 띄우기" — CloudButtonBg SVG 커스텀 버튼 |

> **CTA 노출 방식**: 텍스트가 1자 이상일 때 `AnimatePresence`로 fade-in 등장, 비어있으면 DOM에서 제거 (disabled 처리 아님)

---

## 2. 공감 캐릭터 셀렉터

### UI 구조

```
[ 가족 ] [ 친구 ] [ 반려동물 ]    ← 카테고리 탭 (MBTI 미구현, 주석 처리)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
← scroll →
[ 캐릭터 카드 ] [ 캐릭터 카드 ] ...
```

- 카테고리 탭 선택 시 `AnimatePresence` + `x` slide 전환 (`x: 14 → 0 → -14`)
- 카드 가로 스크롤: `overflow-x-auto no-scrollbar` (native)
- 선택 카드: `y: -4` lift + spring animation (`stiffness: 380, damping: 18`)

---

### Category A — 가족 (Family)

| ID | 레이블 | AI 톤 가이드 |
|----|--------|------------|
| `mom` | 다정한 엄마 | 따뜻하게 감싸주는 포용. "다 괜찮아" 류의 말투 |
| `dad` | 든든한 아빠 | 짧지만 믿음직한 한마디. 과하지 않은 공감 |

### Category B — 친구 (Friends)

| ID | 레이블 | AI 톤 가이드 |
|----|--------|------------|
| `friend_empathy` | 공감 만렙 친구 | 감정을 거울처럼 반영. "맞아 진짜 그랬겠다" |
| `friend_bright` | 유쾌한 친구 | 가볍게 웃기며 분위기 환기. 밝은 에너지 |
| `friend_thinker` | 해결사 친구 | 문제를 같이 생각하고 방향을 잡아주는 느낌 |
| `friend_honest` | 팩폭 친구 | 따뜻하지만 솔직하게. 문제를 직시하도록 도움 |

### Category C — MBTI (미구현 / 주석 처리)

> 현재 `CATEGORIES` 배열 및 `CATEGORY_MAP`에서 주석 처리된 상태.  
> 구현 시 `PersonaCategory`에 `'mbti'` 추가 필요.

| ID | 레이블 | 배지 | AI 톤 가이드 |
|----|--------|------|------------|
| `mbti_nf` | 감성 공감형 | NF | 감정 우선, 깊이 공감, 철학적 위로 |
| `mbti_nt` | 논리 분석형 | NT | 상황 분석, 냉정하지만 명확한 인사이트 |
| `mbti_sf` | 현실 배려형 | SF | 실질적 도움 제안, 따뜻하고 현실적 |
| `mbti_st` | 직설 해결형 | ST | 행동 중심, 짧고 명확하게, 해결 지향 |

MBTI 카드 디자인:
- `IconPersonaCard` 대신 `MbtiPersonaCard` 사용 (타이포그래피 배지)
- 선택 시 gradient 배경 (`accent → #CDBFE3`)

### Category D — 반려동물 (Pet)

| ID | 레이블 | AI 톤 가이드 |
|----|--------|------------|
| `dog` | 반려견 | 판단 없이 그냥 옆에 있어주는 느낌 |

---

## 3. 입력 영역 UX

| 동작 | 처리 |
|------|------|
| 타이핑 중 | `getBgTint(length)`로 배경 색감 단계적 변화 (Framer Motion `animate`) |
| 포커스 시 | CloudLayer에 subtle glow (`box-shadow: 0 0 0 2px rgba(205,191,227,0.4)`) |
| 1000자 초과 | 입력 차단 (`e.target.value.length <= MAX_LENGTH` 조건) |
| 글자 수 표시 | `{count} / 1000` 우하단 표시 |

배경 색감 단계:
```
0자        → rgba(236,174,187, 0.00)
1~99자     → rgba(236,174,187, 0.06)
100~299자  → rgba(205,191,227, 0.10)
300자 이상  → rgba(181,203,232, 0.14)
```

---

## 4. 제출 흐름

1. 텍스트 비어있으면 CTA 버튼 DOM에서 제거 (에러 메시지 없이 처리)
2. 제출 시 `whileTap={{ scale: 0.96 }}` 탭 피드백 (구름 변환 애니메이션은 미구현)
3. `emotionStore`에 `journalText`, `persona`, `personaCategory` 저장 (store에서 유지)
4. `router.push('/result')`로 이동

---

## 5. 파일 구조

| 파일 | 역할 |
|------|------|
| `src/app/write/page.tsx` | 페이지 진입점 (WritePage import만) |
| `src/components/pages/write/WritePage.tsx` | 페이지 메인 컴포넌트 |
| `src/components/pages/write/PersonaSelector.tsx` | 카테고리 탭 + 가로 스크롤 카드 UI |
| `src/store/emotionStore.ts` | `PersonaId`, `PersonaCategory` 타입 + 전역 상태 |
| `src/constants/persona/images.ts` | `PERSONA_IMAGE_SOURCE` — 캐릭터 이미지 경로 맵 |
| `src/lib/personaPrompts.ts` | PersonaId → Claude system prompt 매핑 **(미구현)** |

### 상태 관리 (`src/store/emotionStore.ts`)

```typescript
export type PersonaCategory = 'family' | 'friend' | 'pet'
// 'mbti'는 MBTI 탭 구현 시 추가

export type PersonaId =
  | 'mom' | 'dad'
  | 'friend_empathy' | 'friend_bright' | 'friend_honest' | 'friend_thinker'
  | 'mbti_nf' | 'mbti_nt' | 'mbti_sf' | 'mbti_st'
  | 'dog'

interface EmotionState {
  persona: PersonaId
  personaCategory: PersonaCategory
  journalText: string
  setPersona: (persona: PersonaId) => void
  setPersonaCategory: (category: PersonaCategory) => void
  setJournalText: (text: string) => void
  reset: () => void
}
```

### 애니메이션

- Framer Motion: 카테고리 탭 전환 (`AnimatePresence` + `x` slide), 카드 lift (`y: -4` spring), CTA fade-in/out, 배경 색감 변화
- CSS keyframes: `floatDot` (장식 도트), `twinkle` (Sparkle 아이콘)

---

## 6. 디자인 제약

- CLAUDE.md 디자인 시스템 동일 적용
- 캐릭터 추가해도 결과 페이지 구조 변경 없음 (에세이 1 / 음악 2 / 영상 2 고정)
- 에러 상태: 붉은 색 사용 금지 → 비활성 처리 또는 부드러운 안내 메시지
