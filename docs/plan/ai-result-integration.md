# 구현 계획: AI 연동 및 스트리밍 UI (Result 페이지)

> 관련 명세: `src/app/result/CLAUDE.md` Section 7

---

## 목표

`journalText` + `customPersonaText`를 AI API에 전달하고,
스트리밍으로 공감 메시지·감정 태그·에세이·음악·영상 추천을 순차적으로 받아 렌더링한다.

`.env.local`의 `AI_PROVIDER` 값으로 Anthropic / Gemini를 전환할 수 있도록
**Provider 추상화 레이어**를 둔다.

---

## AI 응답 스키마

두 provider 공통으로 사용하는 응답 타입:

```typescript
interface ComfortResponse {
  message: string          // 공감 메시지 (페르소나 톤)
  emotionTags: {
    label: string          // 예: "#무기력함"
    highlight: boolean     // 대표 감정 1개만 true
  }[]
  essay: {
    title: string
    body: string           // 3~5문장
    badge: string          // 예: "공감이 필요할 때"
  }
  music: [MusicItem, MusicItem]
  video: [VideoItem, VideoItem]
}

interface MusicItem {
  title: string
  reason: string           // 한 줄 추천 이유
  badge: string
}

interface VideoItem {
  title: string
  reason: string
  badge: string
}
```

> 음악·영상 imageUrl은 추후 외부 API 연동 시 추가. 현재는 제외.

---

## 환경 변수

```bash
# .env.local

AI_PROVIDER=gemini          # 'anthropic' | 'gemini'

ANTHROPIC_API_KEY=sk-ant-...
GEMINI_API_KEY=AIza...
```

`AI_PROVIDER`가 없으면 `gemini`를 기본값으로 사용한다.

---

## 구현 범위

### 1. 패키지 설치

```bash
npm install @anthropic-ai/sdk @google/generative-ai
```

### 2. `src/lib/personaPrompts.ts` (신규)

`customPersonaText`를 받아 두 provider에 공통으로 사용할 system prompt를 생성한다.

```typescript
export function buildSystemPrompt(personaText: string): string {
  return `
당신은 "${personaText}"입니다.
사용자가 오늘 있었던 일이나 감정을 털어놓으면, 당신의 말투와 성격으로 따뜻하게 공감해주세요.

[응답 원칙]
- 판단하지 않고 감정을 먼저 인정한다
- 해결책보다 공감 우선
- "${personaText}"라면 실제로 했을 법한 말투와 표현 사용
- 짧고 따뜻하게

[응답 형식] 반드시 아래 JSON으로만 응답 (코드블록 없이 순수 JSON):
{
  "message": "공감 메시지 (2~4문장, \\n으로 줄바꿈)",
  "emotionTags": [
    { "label": "#태그명", "highlight": true },
    { "label": "#태그명", "highlight": false }
  ],
  "essay": {
    "title": "위로 제목 (10자 내외)",
    "body": "위로 본문 (3~5문장)",
    "badge": "카드 뱃지 라벨"
  },
  "music": [
    { "title": "곡/플레이리스트 이름", "reason": "추천 이유 한 줄", "badge": "뱃지" },
    { "title": "곡/플레이리스트 이름", "reason": "추천 이유 한 줄", "badge": "뱃지" }
  ],
  "video": [
    { "title": "영상 이름", "reason": "추천 이유 한 줄", "badge": "뱃지" },
    { "title": "영상 이름", "reason": "추천 이유 한 줄", "badge": "뱃지" }
  ]
}
  `.trim()
}
```

### 3. `src/lib/ai-provider.ts` (신규)

두 provider를 추상화해 API 라우트가 provider를 몰라도 되게 한다.

```typescript
type AIProvider = 'anthropic' | 'gemini'

function getProvider(): AIProvider {
  const p = process.env.AI_PROVIDER
  return p === 'anthropic' ? 'anthropic' : 'gemini'  // 기본값: gemini
}

// provider에 관계없이 동일한 ReadableStream 반환
export async function streamComfortResponse(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream> {
  const provider = getProvider()
  return provider === 'anthropic'
    ? streamWithAnthropic(journalText, systemPrompt)
    : streamWithGemini(journalText, systemPrompt)
}

async function streamWithAnthropic(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream> {
  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    system: systemPrompt,
    messages: [{ role: 'user', content: journalText }],
  })
  return stream.toReadableStream()
}

async function streamWithGemini(
  journalText: string,
  systemPrompt: string,
): Promise<ReadableStream> {
  const { GoogleGenerativeAI } = await import('@google/generative-ai')
  const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
  const model = genai.getGenerativeModel({
    model: 'gemini-2.0-flash',
    systemInstruction: systemPrompt,
  })
  const result = await model.generateContentStream(journalText)

  return new ReadableStream({
    async start(controller) {
      for await (const chunk of result.stream) {
        const text = chunk.text()
        if (text) controller.enqueue(new TextEncoder().encode(text))
      }
      controller.close()
    },
  })
}
```

### 4. `src/app/api/comfort/route.ts` (신규)

provider 추상화 레이어를 호출하는 얇은 라우트.

```typescript
// POST /api/comfort
// body: { journalText: string, personaText: string }

import { streamComfortResponse } from '@/lib/ai-provider'
import { buildSystemPrompt }     from '@/lib/personaPrompts'

export async function POST(req: Request) {
  const { journalText, personaText } = await req.json()
  const stream = await streamComfortResponse(journalText, buildSystemPrompt(personaText))
  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
```

### 5. `src/components/pages/result/ResultPage.tsx` (수정)

플레이스홀더 상수 제거 후 API 호출 + 스트리밍 파싱으로 교체.

#### 상태 구조

```typescript
const [status, setStatus] = useState<'loading' | 'streaming' | 'done'>('loading')
const [data, setData] = useState<Partial<ComfortResponse>>({})
```

#### 데이터 흐름

```
컴포넌트 마운트
  → POST /api/comfort (journalText + customPersonaText)
  → 스트리밍 수신 시작 (status: 'streaming')
  → 텍스트 청크 누적 → JSON.parse 시도
  → message 완성 시 → AiMessage 렌더
  → 전체 JSON 완성 시 → 나머지 섹션 순차 렌더 (status: 'done')
```

### 6. `src/components/pages/result/AiMessage.tsx` (수정)

- `message` prop을 실시간으로 받아 렌더
- 스트리밍 중: 말줄임표(`…`) breathing 애니메이션

### 7. `src/components/pages/result/LoadingShimmer.tsx` (신규)

API 응답 대기 중 각 섹션 자리에 표시할 shimmer 컴포넌트:
- 말풍선 형태 shimmer (AiMessage 자리)
- 태그 pill × 3 shimmer (EmotionTags 자리)
- 카드 형태 shimmer (EssayCard 자리)
- 미디어 카드 × 2 shimmer (MediaSection 자리)

---

## 변경/신규 파일 목록

| 파일 | 변경 유형 |
|------|----------|
| `package.json` | 수정 — @anthropic-ai/sdk, @google/generative-ai 추가 |
| `src/lib/personaPrompts.ts` | 신규 — 공통 system prompt 빌더 |
| `src/lib/ai-provider.ts` | 신규 — Anthropic / Gemini 추상화 레이어 |
| `src/app/api/comfort/route.ts` | 신규 — 스트리밍 API 라우트 |
| `src/components/pages/result/ResultPage.tsx` | 수정 — 플레이스홀더 → API 연동 |
| `src/components/pages/result/AiMessage.tsx` | 수정 — 스트리밍 텍스트 지원 |
| `src/components/pages/result/LoadingShimmer.tsx` | 신규 — 로딩 shimmer UI |
| `src/app/result/CLAUDE.md` | 수정 — 구현 완료 반영 |

---

## 구현 순서

1. `npm install @anthropic-ai/sdk @google/generative-ai`
2. `.env.local` — `AI_PROVIDER`, API 키 설정
3. `src/lib/personaPrompts.ts` 작성
4. `src/lib/ai-provider.ts` 작성
5. `src/app/api/comfort/route.ts` 작성
6. `LoadingShimmer.tsx` 작성
7. `ResultPage.tsx` — API 호출 + 상태 관리 교체
8. `AiMessage.tsx` — 스트리밍 텍스트 렌더 수정
9. `src/app/result/CLAUDE.md` 업데이트

---

## 선행 조건

- `custom-persona-input` 구현 완료 후 진행
  - `customPersonaText`가 store에 존재해야 API에 전달 가능

---

## 디자인 제약

- 로딩: 스피너 금지, shimmer / breathing 애니메이션만 허용
- 에러: 붉은 색 금지, 부드러운 안내 문구로 처리
- 응답 콘텐츠 수: 에세이 1개 / 음악 2개 / 영상 2개 고정 (초과 렌더링 금지)
- 스트리밍 중에도 기존 fade-in 순서 유지
