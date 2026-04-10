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
[ 이름, 관계, 캐릭터 뭐든 괜찮아요 _______ ]  ← 자유 입력 필드 (glass rounded-cloud)
추천  [ 다정한 엄마 ] [ 든든한 아빠 ] [ 공감 만렙 친구 ] ...  ← 추천 칩 가로 스크롤
```

- 자유 입력 필드: `glass rounded-cloud`, maxLength 40, 텍스트 실시간 반영
- 추천 칩 탭 시: 입력 필드에 레이블 채움 + store의 `persona` (아바타용) 동시 설정
- 선택된 칩: pink→purple 그라디언트 배경 + 흰 텍스트
- 미선택 칩: 반투명 흰 배경 + text-sub

---

### 추천 칩 목록 (프리셋)

| 레이블 | personaId (아바타용) |
|--------|---------------------|
| 다정한 엄마 | `mom` |
| 든든한 아빠 | `dad` |
| 공감 만렙 친구 | `friend_empathy` |
| 유쾌한 친구 | `friend_bright` |
| 해결사 친구 | `friend_thinker` |
| 팩폭 친구 | `friend_honest` |
| 반려견 | `dog` |

> 자유 입력 시 `persona`는 마지막 선택 칩 기준 유지 (기본값: `mom`)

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
| `src/store/emotionStore.ts` | `PersonaId`, `PersonaCategory` 타입 + 전역 상태 (`customPersonaText` 포함) |
| `src/constants/persona/images.ts` | `PERSONA_IMAGE_SOURCE` — 캐릭터 이미지 경로 맵 |
| `src/lib/personaPrompts.ts` | `customPersonaText` → AI system prompt 빌더 |

### 상태 관리 (`src/store/emotionStore.ts`)

```typescript
export type PersonaCategory = 'family' | 'friend' | 'pet'
// 'mbti'는 MBTI 탭 구현 시 추가 (현재 미사용, PersonaSelector가 customPersonaText 방식으로 교체됨)

export type PersonaId =
  | 'mom' | 'dad'
  | 'friend_empathy' | 'friend_bright' | 'friend_honest' | 'friend_thinker'
  | 'mbti_nf' | 'mbti_nt' | 'mbti_sf' | 'mbti_st'
  | 'dog'

interface EmotionState {
  persona: PersonaId
  personaCategory: PersonaCategory
  journalText: string
  customPersonaText: string        // 자유 입력 or 추천 칩 선택값 → AI에 전달
  setPersona: (persona: PersonaId) => void
  setPersonaCategory: (category: PersonaCategory) => void
  setJournalText: (text: string) => void
  setCustomPersonaText: (text: string) => void
  reset: () => void
}
```

### 애니메이션

- Framer Motion: 카테고리 탭 전환 (`AnimatePresence` + `x` slide), 카드 lift (`y: -4` spring), CTA fade-in/out, 배경 색감 변화
- CSS keyframes: `floatDot` (장식 도트), `twinkle` (Sparkle 아이콘)

---

## 6. 향후 방향

### 커스텀 페르소나 입력 기능

유저가 **고민을 들어줬으면 하는 대상**을 자유롭게 입력하면 AI가 해당 인물·캐릭터·성향을 추론해 그 사람처럼 응답하는 기능.

#### 입력 가능 유형

| 유형 | 예시 |
|------|------|
| 실존 인물 | "박지성", "오바마", "스티브 잡스" |
| 관계·특징 묘사 | "나를 10년 넘게 알아온 절친", "엄격하지만 따뜻한 스승", "돌아가신 할머니" |
| 성격·성향 | "ENFP 성향의 친구", "논리적이고 직설적인 사람", "말수 적지만 깊이 공감하는 사람" |
| 픽션 캐릭터 | "나루토", "헤르미온느 그레인저", "리바이 병장", "파판 클라우드" |

#### UX 구조 — 프리셋 + 자유 입력 통합

현재의 카테고리 탭·카드 선택 UI는 **그대로 유지**하되, 자유 입력 영역을 함께 제공한다.
기존 프리셋(엄마, 아빠, 친구 등)은 **"이런 사람에게 털어놓아 보세요"** 형태의 추천 예시로 기능하며, 입력 필드가 비어 있는 유저에게 방향을 제시하는 역할을 한다.

```
[ 누구에게 털어놓을까요? ]
─────────────────────────────────
  텍스트 입력 필드
  placeholder: "이름, 관계, 캐릭터 뭐든 괜찮아요"
─────────────────────────────────
추천  [ 다정한 엄마 ] [ 든든한 아빠 ] [ 공감 만렙 친구 ] [ 반려견 ] ...
      → 탭하면 입력 필드에 자동 채워짐
```

- 입력 필드가 비어 있을 때: 추천 칩이 "뭘 적을지 모르겠다"는 유저의 진입 장벽을 낮춤
- 추천 칩 탭 시: 해당 레이블이 입력 필드에 채워지고 바로 선택 완료 처리
- 직접 입력 시: 입력값을 `customPersonaText`로 저장, 프리셋 ID 대신 사용

#### UX 흐름

```
입력 필드에 텍스트 입력 (또는 추천 칩 선택)
  → customPersonaText로 저장
  → 결과 페이지 AI 공감 메시지 생성 시 system prompt에 동적 주입
  → "○○이라면 이렇게 말했을 것 같아요" 형태로 응답 생성
```

#### 상태 관리 확장 (예시)

```typescript
// emotionStore.ts 확장 시
interface EmotionState {
  // 기존 필드 유지
  customPersonaText: string
  setCustomPersonaText: (text: string) => void
}

// PersonaCategory 확장 시 (프리셋을 custom으로 통합하는 경우)
export type PersonaCategory = 'family' | 'friend' | 'pet' | 'custom'
```

#### 고려 사항

- 입력값이 비어있으면 CTA 비활성 처리 (현재 동작과 동일)
- 픽션 캐릭터·실존 인물 모두 허용 — AI가 공개된 정보·작품 내 묘사 기반으로 추론
- `personaPrompts.ts`의 `custom` 케이스는 고정 프롬프트 대신 입력값을 그대로 주입하는 동적 방식으로 처리

---

## 7. 디자인 제약

- CLAUDE.md 디자인 시스템 동일 적용
- 캐릭터 추가해도 결과 페이지 구조 변경 없음 (에세이 1 / 음악 2 / 영상 2 고정)
- 에러 상태: 붉은 색 사용 금지 → 비활성 처리 또는 부드러운 안내 메시지
