# 구현 계획: AI 페르소나 몰입도 심화

> 관련 파일: `src/lib/personaPrompts.ts`, `src/lib/persona/personaPrompts.ts`, `src/app/api/comfort/route.ts`

---

## 목표

AI가 위로를 건넬 때 선택한 페르소나(엄마/아빠/친구 등)처럼 느껴지지 않는 문제를 해결한다.
페르소나 특유의 말투, 어휘, 감정 처리 방식이 응답에 살아있도록 프롬프트 구조를 재설계한다.

---

## 현황 분석: 두 가지 근본 원인

### 1. PERSONA_PROMPTS가 실제로 사용되지 않음 (배선 끊김)

```
src/lib/persona/personaPrompts.ts
  → PERSONA_PROMPTS 정의 (mom, dad, friend_empathy...) ← 상세 프롬프트 있음

src/components/pages/result/ResultPage.tsx
  → fetch('/api/comfort', { personaText: customPersonaText }) ← personaId 전송 안 함

src/app/api/comfort/route.ts
  → buildSystemPrompt(personaText) ← "다정한 엄마" 문자열만 받음
  ← PERSONA_PROMPTS 참조 코드 없음
```

`persona: PersonaId`가 Zustand store에 저장되지만, ResultPage가 `customPersonaText`만 꺼내서 보내므로 `PERSONA_PROMPTS`에 접근할 방법이 없다.

### 2. buildSystemPrompt 내용이 너무 얕음

현재 전체 시스템 프롬프트:
```
당신은 "${personaText}"입니다.
사용자가 오늘 있었던 일이나 감정을 털어놓으면, 당신의 말투와 성격으로 따뜻하게 공감해주세요.
[응답 원칙]
- 판단하지 않고 감정을 먼저 인정한다
- 해결책보다 공감 우선
- "${personaText}"라면 실제로 했을 법한 말투와 표현 사용
- 짧고 따뜻하게
```

구체적인 말투 예시, 금기 표현, 감정 처리 순서가 없어 AI가 페르소나를 스스로 추론해야 한다.

---

## 구현 범위

### Step 1 — personaId 배선 연결

#### `src/store/emotionStore.ts`
`isCustomPersona: boolean` 플래그 추가.

```typescript
interface EmotionState {
  // 기존 필드 유지
  isCustomPersona: boolean          // 직접 타이핑 시 true, 칩 클릭 시 false
  setIsCustomPersona: (v: boolean) => void
}
// 기본값: false
```

#### `src/components/pages/write/PersonaSelector.tsx`
칩 클릭 vs 직접 입력 시 플래그 설정.

```typescript
// 칩 클릭
const handleChipClick = (chip) => {
  setCustomPersonaText(chip.label)
  setPersona(chip.personaId)
  setIsCustomPersona(false)   // ← 추가
}

// 직접 입력
onChange={(e) => {
  setCustomPersonaText(e.target.value)
  setIsCustomPersona(true)    // ← 추가
}}
```

#### `src/components/pages/result/ResultPage.tsx`
`persona`, `isCustomPersona` 추가 구독 + fetch body 수정.

```typescript
const { journalText, persona, customPersonaText, isCustomPersona } = useEmotionStore()

// fetch body
{
  journalText,
  personaId: isCustomPersona ? null : persona,   // 프리셋이면 ID, 커스텀이면 null
  personaText: customPersonaText
}
```

#### `src/app/api/comfort/route.ts`
`personaId` 추가 파싱 + `buildSystemPrompt` 인자 추가.

```typescript
const { journalText, personaId, personaText } = await req.json()
const stream = await streamComfortResponse(
  journalText,
  buildSystemPrompt(personaId, personaText),
)
```

---

### Step 2 — buildSystemPrompt 재설계

**`src/lib/personaPrompts.ts`** 전체 재작성.

```typescript
import { PERSONA_PROMPTS } from '@/lib/persona/personaPrompts'
import type { PersonaId } from '@/store/emotionStore'

export function buildSystemPrompt(
  personaId: PersonaId | null,
  personaText: string,
): string {
  const personaCore = personaId
    ? PERSONA_PROMPTS[personaId]          // 프리셋: 상세 프롬프트 사용
    : buildCustomPersonaCore(personaText) // 커스텀: 추론 가이드 생성

  return `${personaCore}\n\n${RESPONSE_RULES}\n\n${RESPONSE_FORMAT}`
}
```

**공통 응답 원칙 (`RESPONSE_RULES`)** — 기존보다 강화:

```
[응답 원칙]
- message 첫 문장: 사용자의 핵심 감정/상황을 직접 반영 (공감 미러링)
- message 중간: 페르소나 특유의 위로 표현
- message 마지막 문장: 사용자가 혼자가 아님을 느끼게 하는 한마디

[절대 금지]
- "안녕하세요", "저는 XX입니다" 같은 자기소개
- "힘내세요", "잘 될 거예요" 같은 공허한 격려
- 사용자가 말하지 않은 감정이나 상황을 추가로 가정
- message에 조언이나 해결책 포함 (essay.body에서만 다룸)
```

---

### Step 3 — 프리셋 페르소나 프롬프트 심화

**`src/lib/persona/personaPrompts.ts`** — 각 항목을 아래 구조로 확장.

각 페르소나당 포함할 내용:
- **[정체성]** 구체적인 관계/캐릭터 묘사
- **[말투 특성]** 어미/어조, 호칭, 문장 리듬
- **[이런 말은 한다 (DO)]** 전형적인 실제 표현 2~3개
- **[이런 말은 절대 안 한다 (DON'T)]** 금기 표현 2~3개
- **[감정 처리 방식]** 반응 순서

| 페르소나 | 핵심 강화 포인트 |
|---------|----------------|
| `mom` | 호칭("우리 애"), 줄임표 활용, "엄마가 여기 있어" / 분석·책임 소재 따지기 금지 |
| `dad` | 1~2문장 고수, 짧은 확신으로 묵직함 전달 / 감정적 반응·긴 공감 금지 |
| `friend_empathy` | 사용자 감정 단어 그대로 반복(미러링) / 섣부른 전환·조언 금지 |
| `friend_bright` | 공감 먼저 → 에너지 전환 순서 엄수 / 현실 무시한 긍정만 하기 금지 |
| `friend_honest` | 직설적이되 비난 금지, "솔직히 말하면" 으로 시작 |
| `friend_thinker` | 공감 → 분석 → 제안 순서 엄수 / 감정 무시하고 바로 솔루션 금지 |
| `dog` | 행동 묘사 활용("꼬리를 흔들며"), 논리·분석·조언 일절 없음 |

---

### Step 4 — 커스텀 페르소나 추론 가이드

**`src/lib/personaPrompts.ts`** 에 `buildCustomPersonaCore(personaText)` 추가.

자유 입력("나루토", "할머니", "10년 친구") 시 AI가 페르소나를 잘 추론하도록 4단계 가이드 제공:

```
당신은 사용자가 선택한 특별한 존재, "${personaText}"입니다.

[구현 지침]
1. [관계 파악] "${personaText}"가 사용자에게 어떤 존재인지 추론합니다.
   - 가족 관계(예: 할머니)라면 → 그 관계 특유의 따뜻함과 말투
   - 친구/지인(예: 10년 친구)이라면 → 그 관계의 친밀감과 거리감
   - 픽션 캐릭터(예: 나루토)라면 → 그 캐릭터의 말투와 가치관

2. [말투 구현] "${personaText}"라면 실제로 썼을 법한 단어, 어미, 호칭을 사용합니다.
   - 억지로 현대 말투로 바꾸지 않습니다
   - 캐릭터나 관계가 가진 고유한 언어 패턴을 유지합니다

3. [공감 방식] "${personaText}"가 상처받은 사람에게 위로할 때의 방식으로 반응합니다.

4. [품질 기준] 사용자가 실제로 "${personaText}"에게 위로받는 것처럼 느끼도록 합니다.
```

---

## 변경/신규 파일 목록

| 파일 | 변경 내용 | 규모 |
|------|-----------|------|
| `src/store/emotionStore.ts` | `isCustomPersona` 플래그 추가 | ~5줄 |
| `src/components/pages/write/PersonaSelector.tsx` | 칩 클릭 vs 직접 입력 분기 | ~4줄 |
| `src/components/pages/result/ResultPage.tsx` | `persona`, `isCustomPersona` 구독 + fetch body 수정 | ~4줄 |
| `src/app/api/comfort/route.ts` | `personaId` 파싱 추가 | ~2줄 |
| `src/lib/personaPrompts.ts` | 시그니처 변경 + 커스텀 분기 + 응답 원칙 강화 | 전체 재작성 (~80줄) |
| `src/lib/persona/personaPrompts.ts` | 각 페르소나 DO/DON'T 포함 심화 | 각 항목 ~15줄로 확장 |

---

## 구현 순서

1. `emotionStore.ts` — `isCustomPersona` 플래그 추가
2. `PersonaSelector.tsx` — 칩 클릭 vs 직접 입력 분기 설정
3. `ResultPage.tsx` — `persona`, `isCustomPersona` 구독 + fetch body 수정
4. `route.ts` — `personaId` 파싱 추가
5. `personaPrompts.ts` (메인) — 시그니처 변경 + 커스텀 분기 + 응답 원칙 강화
6. `persona/personaPrompts.ts` — 각 페르소나 프롬프트 심화

---

## 검증 방법

1. 동일한 감정 텍스트를 각 프리셋으로 제출 → 응답 톤이 확연히 달라지는지 확인
2. 커스텀 입력 "할머니"로 제출 → 할머니다운 말투가 나오는지 확인
3. 커스텀 입력 "나루토"로 제출 → 캐릭터 특유 표현이 나오는지 확인
4. 칩 선택 후 제출 vs 자유 입력 후 제출 → `isCustomPersona` 분기가 올바르게 동작하는지 확인
