# 결과 페이지 기능 명세

> 라우트: `/result`  
> 역할: write 페이지에서 선택한 페르소나가 AI 공감 메시지·감정 태그·에세이·미디어 추천을 순차적으로 전달하는 위로 화면

---

## 1. 페이지 구성

렌더링 순서 (순차 fade-in, 동시 렌더 금지):

| 순서 | 컴포넌트 | 섹션 타이틀 | 등장 딜레이 |
|------|----------|------------|------------|
| 1 | `AiMessage` | (타이틀 없음) 페르소나 아바타 + 말풍선 | 0s |
| 2 | `EmotionTags` | "지금 너의 감정 구름" | 0.3s |
| 3 | `EssayCard` | "너를 위한 위로 한 조각" | 0.6s |
| 4 | `MediaSection` (music) | "마음 환기 플레이리스트" | 0.9s |
| 5 | `MediaSection` (video) | "잠깐 쉬어갈 영상" | 1.1s |

---

## 2. 컴포넌트별 상세

### AiMessage

- 좌측: 페르소나 아바타 (w-12 h-12 원형, pink→purple 그라디언트 배경 + 흰 테두리 glow)
  - `PERSONA_IMAGE_SOURCE[persona]` 로 이미지 결정, fallback: `mom`
- 우측: 말풍선 (`glass`, `rounded-cloud`)
  - 애니메이션: `blur(6px) → blur(0px)` + `opacity 0 → 1` (duration 0.8s)
  - `whiteSpace: pre-line` — 줄바꿈(`\n`) 그대로 렌더
- 페르소나별 메시지는 현재 `PERSONA_MESSAGES` 하드코딩 (mom / dad / dog만 구현, 나머지 fallback mom)

### EmotionTags

- 섹션 아이콘: `IconCloudOutline` (accent-purple)
- 태그 pill: `rounded-[20px]`, 최대 개수 제한 없음
- 스타일 2종:
  - `highlight: true` → pink→purple 그라디언트 배경 + 흰 텍스트 + shadow
  - `highlight: false` → 반투명 흰 배경 + text-sub + 흰 border
- 애니메이션: `y: 8 → 0` + `opacity 0 → 1` (duration 0.6s, delay 0.3s)

### EssayCard

- 섹션 아이콘: `IconBook` (accent-purple)
- 카드 radius: `rounded-essay` (28px)
- 배경:
  - `imageUrl` 있음 → 워터컬러 이미지 위에 흰 그라디언트 오버레이 (`linear-gradient + url`)
  - `imageUrl` 없음 → pink 톤 그라디언트
- 구성 요소:
  - badge (optional): 우상단 플로팅 pill (`accent-blue` 배경)
  - title: `font-cute` 18px
  - body: 13px, leading-[1.6]
  - 장식: `IconSparkle`(우하단) + `IconSparkleRound`(좌상단) twinkle 애니메이션
- 애니메이션: `blur(8px) → blur(0px)` + `opacity 0 → 1` (duration 0.9s, delay 0.6s)
- **에세이는 1개 고정** (추가 렌더링 금지)

### MediaSection (music / video 공통)

- 파일: `MediaCard.tsx`, export명: `MediaSection`
- `items` 타입: `[MediaItem, MediaItem]` — **2개 고정 튜플** (추가 금지)
- 카드 레이아웃: 가로 스크롤 (`overflow-x-auto no-scrollbar`), flex gap-3
- 카드 스타일: `glass`, `rounded-media`, 최소 너비 145px
- 카드 내부 구성:
  - 썸네일 이미지 (h-80px, `rounded-[12px]`, object-cover) — optional
  - badge: 우상단 플로팅 pill (badgeColor 커스텀)
  - title: 13px bold
  - reason: 11px, accent-pink bold
- 인터랙션: `whileTap: scale 0.97` + `whileHover: y -4` (lift 효과)
- 음악 딜레이 0.9s / 영상 딜레이 1.1s

---

## 3. 데이터 현황 (AI 연동 완료)

모든 데이터는 `POST /api/comfort` 응답으로 동적 생성. 플레이스홀더 제거됨.

| 데이터 | 현황 |
|--------|------|
| 공감 메시지 | AI 동적 생성 (`customPersonaText` 톤 반영) |
| 감정 태그 | AI 동적 생성 (개수 가변, highlight 1개) |
| 에세이 | AI 동적 생성 (imageUrl 제외 — 추후 외부 API 연동) |
| 음악 2개 / 영상 2개 | AI 동적 생성 (imageUrl 제외) |

### 응답 타입

```typescript
interface ComfortResponse {
  message:     string
  emotionTags: { label: string; highlight: boolean }[]
  essay:       { title: string; body: string; badge: string }
  music:       [MediaItem, MediaItem]
  video:       [MediaItem, MediaItem]
}
interface MediaItem { title: string; reason: string; badge: string }
```

---

## 4. 상태 연동

- `useEmotionStore()`에서 `journalText`, `customPersonaText`, `persona` 읽음
- `journalText` 또는 `customPersonaText` 비어있으면 `/write`로 redirect
- `persona`: 결과 페이지 아바타 이미지용 (`AiMessage`)

### 데이터 흐름

```
컴포넌트 마운트
  → POST /api/comfort { journalText, personaText: customPersonaText }
  → 스트리밍 수신 → 청크 누적
  → 스트림 종료 후 JSON.parse (코드블록 자동 제거)
  → setData + setStatus('done') → 섹션 순차 fade-in
  → 파싱 실패 시 setStatus('error') → 부드러운 안내 문구
```

---

## 5. 파일 구조

| 파일 | 역할 |
|------|------|
| `src/app/result/page.tsx` | 페이지 진입점 |
| `src/components/pages/result/ResultPage.tsx` | 메인 컴포넌트 — API 호출 + 상태 관리 |
| `src/components/pages/result/AiMessage.tsx` | 페르소나 아바타 + 말풍선 |
| `src/components/pages/result/EmotionTags.tsx` | 감정 태그 목록 |
| `src/components/pages/result/EssayCard.tsx` | 에세이 카드 |
| `src/components/pages/result/MediaCard.tsx` | 음악·영상 미디어 섹션 (export명: `MediaSection`) |
| `src/components/pages/result/LoadingShimmer.tsx` | API 응답 대기 중 shimmer UI |
| `src/constants/persona/images.ts` | `PERSONA_IMAGE_SOURCE` — 아바타 이미지 경로 맵 |
| `src/lib/personaPrompts.ts` | `customPersonaText` → AI system prompt 빌더 |
| `src/lib/ai-provider.ts` | Anthropic / Gemini 추상화 레이어 |
| `src/app/api/comfort/route.ts` | `POST /api/comfort` 스트리밍 API 라우트 |

---

## 6. 애니메이션

| 컴포넌트 | 효과 | duration | delay |
|----------|------|----------|-------|
| AiMessage 말풍선 | blur 6→0 + opacity fade | 0.8s | 0s |
| EmotionTags | y 8→0 + opacity fade | 0.6s | 0.3s |
| EssayCard | blur 8→0 + opacity fade | 0.9s | 0.6s |
| MediaSection (music) | y 10→0 + opacity fade | 0.6s | 0.9s |
| MediaSection (video) | y 10→0 + opacity fade | 0.6s | 1.1s |
| MediaCard hover | y -4 lift | 0.25s (CSS) | — |
| EssayCard sparkle | twinkle keyframe | 3.5~4s loop | — |

---

## 7. 향후 방향

- 음악·영상 imageUrl: YouTube / Spotify 등 외부 API 연동으로 실제 썸네일 제공
- 스트리밍 중 message 필드 점진적 렌더 (현재는 전체 수신 후 렌더)
- AI Provider 전환: `.env.local`의 `AI_PROVIDER` 값으로 `gemini` ↔ `anthropic` 전환 가능

---

## 8. 디자인 제약

- CLAUDE.md 디자인 시스템 동일 적용
- 에세이 1개 / 음악 2개 / 영상 2개 고정 — 초과 렌더링 금지
- 에러 상태: 붉은 색 사용 금지 → 부드러운 안내 메시지로 처리
- 미디어 카드 tap: `scale 0.97` 이상 줄이지 않음 (과한 press 피드백 금지)
