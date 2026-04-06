# 쓰기 페이지 기능 명세

> 라우트: `/write`  
> 역할: 오늘 하루 감정·생각을 자유롭게 적고, 공감 캐릭터를 선택한 뒤 AI 결과 페이지로 이동

---

## 1. 페이지 구성

| 영역 | 내용 |
|------|------|
| 상단 | 오늘 날짜 (subtle, small) |
| 프롬프트 | "오늘은 어떤 하루였나요?" |
| 중앙 | 텍스트 입력 영역 (glassmorphism, border 없음) |
| Placeholder | "지금 머릿속 생각을 편하게 적어보세요…" |
| 글자 수 | 우하단 subtle 카운터 (예: `128 / 1000`) |
| 공감 셀렉터 | 카테고리 탭 + 캐릭터 가로 스크롤 카드 |
| 하단 CTA | "☁️ 구름 만들기" pill 버튼 |

---

## 2. 공감 캐릭터 셀렉터

### UI 구조

```
[ 가족 ] [ 친구 ] [ MBTI ] [ 반려동물 ]    ← 카테고리 탭
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
← scroll →
[ 캐릭터 카드 ] [ 캐릭터 카드 ] [ 캐릭터 카드 ] ...
```

- 카테고리 탭 선택 시 `AnimatePresence` slide 전환
- 카드 가로 스크롤: `overflow-x-scroll` (native)
- 선택 카드: gradient lift 효과 (`y: -4`, spring animation)

---

### Category A — 가족 (Family)

| ID | 이름 | AI 톤 가이드 |
|----|------|------------|
| `mom` | 다정한 엄마 | 따뜻하게 감싸주는 포용. "다 괜찮아" 류의 말투 |
| `dad` | 든든한 아빠 | 짧지만 믿음직한 한마디. 과하지 않은 공감 |

### Category B — 친구 (Friends)

| ID | 이름 | 유형 | AI 톤 가이드 |
|----|------|------|------------|
| `friend_empathy` | 공감 만렙 친구 | 감정형 | 감정을 거울처럼 반영. "맞아 진짜 그랬겠다" |
| `friend_bright` | 유쾌한 친구 | 활기형 | 가볍게 웃기며 분위기 환기. 밝은 에너지 |
| `friend_honest` | 직언 친구 | 현실형 | 따뜻하지만 솔직하게. 문제를 직시하도록 도움 |
| `friend_thinker` | 같이 고민하는 친구 | 내성형 | 말 없이 옆에 있어주는 느낌. 깊고 조용한 공감 |

### Category C — MBTI 공감 유형 (MBTI)

> NF·NT·SF·ST 4그룹 묶음. 16종 전체 선택이 아닌 성향 그룹 단위로 선택.

| ID | 이름 | 대표 유형 | AI 톤 가이드 |
|----|------|---------|------------|
| `mbti_nf` | 감성 공감형 | NF (INFJ·ENFJ·INFP·ENFP) | 감정 우선, 깊이 공감, 철학적 위로 |
| `mbti_nt` | 논리 분석형 | NT (INTJ·ENTJ·INTP·ENTP) | 상황 분석, 냉정하지만 명확한 인사이트 |
| `mbti_sf` | 현실 배려형 | SF (ISFJ·ESFJ·ISFP·ESFP) | 실질적 도움 제안, 따뜻하고 현실적 |
| `mbti_st` | 직설 해결형 | ST (ISTJ·ESTJ·ISTP·ESTP) | 행동 중심, 짧고 명확하게, 해결 지향 |

MBTI 카드 디자인:
- 아이콘 대신 타이포그래피 배지 (예: **NF**)
- 설명 한 줄 서브텍스트 (예: "감정을 먼저 들어줘요")

### Category D — 반려동물 (Pet)

| ID | 이름 | AI 톤 가이드 |
|----|------|------------|
| `dog` | 내편 강아지 | 판단 없이 그냥 옆에 있어주는 느낌 |

---

## 3. 입력 영역 UX

| 동작 | 처리 |
|------|------|
| 타이핑 중 | debounce로 배경 색감 부드럽게 변화 |
| 포커스 시 | 입력창 subtle glow 효과 |
| 1000자 초과 | 입력 차단 (trim) |
| 글자 수 표시 | `{count} / 1000` 우하단 fade-in |

---

## 4. 제출 흐름

1. 텍스트 비어있으면 CTA 비활성 (disabled 상태, 에러 메시지 없이 처리)
2. 제출 시 텍스트가 구름 형태로 변환되는 애니메이션
3. `emotionStore`에 `journalText`, `persona`, `personaCategory` 저장
4. `/result` 페이지로 이동

---

## 5. 기술 스택

### 상태 관리 (`src/store/emotionStore.ts`)

```typescript
export type PersonaCategory = 'family' | 'friend' | 'mbti' | 'pet'

export type PersonaId =
  | 'mom' | 'dad'
  | 'friend_empathy' | 'friend_bright' | 'friend_honest' | 'friend_thinker'
  | 'mbti_nf' | 'mbti_nt' | 'mbti_sf' | 'mbti_st'
  | 'dog'

interface EmotionState {
  persona: PersonaId
  personaCategory: PersonaCategory  // 탭 유지용
  journalText: string
  setPersona: (persona: PersonaId) => void
  setPersonaCategory: (category: PersonaCategory) => void
  setJournalText: (text: string) => void
  reset: () => void
}
```

### 관련 파일

| 파일 | 역할 |
|------|------|
| `src/app/write/page.tsx` | 페이지 진입점 |
| `src/components/write/PersonaSelector.tsx` | 카테고리 탭 + 가로 스크롤 카드 UI |
| `src/components/ui/Icons.tsx` | 캐릭터 SVG 아이콘 (friend × 4 추가, MBTI는 텍스트 배지) |
| `src/store/emotionStore.ts` | PersonaId 타입 확장, personaCategory 상태 추가 |
| `src/lib/personaPrompts.ts` | PersonaId → Claude system prompt 매핑 (API 연동 대비) |

### 애니메이션 라이브러리
- Framer Motion: 카테고리 탭 전환 (`AnimatePresence`), 카드 lift 효과
- CSS: 배경 색감 변화 (debounce + transition)

---

## 6. 디자인 제약

- CLAUDE.md 디자인 시스템 동일 적용
- 캐릭터 추가해도 결과 페이지 구조 변경 없음 (에세이 1 / 음악 2 / 영상 2 고정)
- 에러 상태: 붉은 색 사용 금지 → 비활성 처리 또는 부드러운 안내 메시지
