# 에세이 카드 — 무드 이미지 배경

> AI가 essay.mood를 선택 → 분위기에 맞는 이미지가 에세이 카드 배경으로 적용.

## 무드 카테고리 (6종)

| mood 키 | 분위기 | 파일 |
|---------|--------|------|
| `dawn`   | 새벽·시작·희망  | `/images/essay/essay-dawn.jpg` |
| `rain`   | 비·슬픔·고요    | `/images/essay/essay-rain.jpg` |
| `forest` | 숲·안정·위로    | `/images/essay/essay-forest.jpg` |
| `sea`    | 바다·넓음·해방  | `/images/essay/essay-sea.jpg` |
| `cloud`  | 구름·몽글·포근  | `/images/essay/essay-cloud.jpg` |
| `night`  | 밤·혼자·차분    | `/images/essay/essay-night.jpg` |

이미지 미존재 시 → 기존 그라디언트 fallback.

## AI 프롬프트 변경

`src/lib/personaPrompts.ts`의 `RESPONSE_FORMAT`:
```json
"essay": {
  "title": "위로 제목 (10자 내외)",
  "body": "시와 에세이가 합쳐진 짧은 산문 (2~3문장, 간결하지만 울림 있게)",
  "badge": "카드 뱃지 라벨",
  "mood": "dawn | rain | forest | sea | cloud | night 중 감정에 가장 가까운 하나"
}
```

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/constants/essayMoods.ts` | 신규: mood → 이미지 경로 매핑 테이블 |
| `src/lib/personaPrompts.ts` | `RESPONSE_FORMAT` essay에 `mood` 필드 추가 |
| `src/components/pages/result/EssayCard.tsx` | `imageUrl` prop → `mood` prop으로 교체 |
| `src/components/pages/result/ResultPage.tsx` | `essay.mood` 전달 |
| `public/images/essay/*.jpg` | 이미지 6장 (별도 준비) |

## ComfortResponse 타입 변경

```ts
essay: { title: string; body: string; badge: string; mood: string }
```
