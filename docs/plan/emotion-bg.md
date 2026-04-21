# Version B — 감정색 배경 전환 (몰입감)

> 우선순위 2번. 추가 API 없이 emotionTags만 활용.

## 목표
AI 응답 완료 시 emotionTags의 감정 키워드를 분석해 배경 그라디언트가 조용히 전환.
"앱이 내 감정을 읽었다"는 느낌.

---

## 감정-색상 매핑

```ts
// src/constants/emotionColors.ts
export const EMOTION_BG_MAP: Record<string, string> = {
  슬픔: 'linear-gradient(160deg, #DFF4FF 0%, #E6D6FF 100%)',
  외로움: 'linear-gradient(160deg, #DFF4FF 0%, #E6D6FF 100%)',
  불안: 'linear-gradient(160deg, #E6D6FF 0%, #CBB8FF 60%, #DFF4FF 100%)',
  걱정: 'linear-gradient(160deg, #E6D6FF 0%, #CBB8FF 60%, #DFF4FF 100%)',
  기쁨: 'linear-gradient(160deg, #FADADD 0%, #FFF0F3 100%)',
  안도: 'linear-gradient(160deg, #FADADD 0%, #FFF0F3 100%)',
  분노: 'linear-gradient(160deg, #F0D9FF 0%, #E6D6FF 100%)',
  답답: 'linear-gradient(160deg, #F0D9FF 0%, #E6D6FF 100%)',
}
// 기본값 (매칭 없을 때)
export const DEFAULT_EMOTION_BG = 'linear-gradient(160deg, #FADADD 0%, #E6D6FF 100%)'
```

---

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/constants/emotionColors.ts` | 신규: 감정 키워드 → 배경 색상 매핑 |
| `src/components/pages/result/ResultPage.tsx` | emotionTags highlight 태그 분석 → 배경 state → `motion.div` 래핑 |

---

## 구현 방식

```tsx
// ResultPage.tsx
const bgGradient = useMemo(() => {
  if (!data) return DEFAULT_EMOTION_BG
  const highlighted = data.emotionTags.find(t => t.highlight)
  const keyword = highlighted?.label.replace('#', '') ?? ''
  return Object.entries(EMOTION_BG_MAP).find(([k]) => keyword.includes(k))?.[1]
    ?? DEFAULT_EMOTION_BG
}, [data])

// 전체 페이지 래핑
<motion.div
  animate={{ background: bgGradient }}
  transition={{ duration: 3, ease: 'easeInOut' }}
  className="min-h-screen"
>
```

---

## 검증
1. 슬픔 관련 텍스트 입력 → 배경이 파랑-보라 계열로 전환되는지 확인
2. 기쁨 관련 텍스트 입력 → 핑크 계열로 전환되는지 확인
3. 전환 속도가 너무 빠르거나 급격하지 않은지 확인 (3~4초)
