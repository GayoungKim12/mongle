# Version C — 순차 등장 연출 (완성도)

> 우선순위 1번. 코드 변경 최소, 앱 완성도 즉시 상승.

## 목표
결과 페이지 각 섹션이 순차적으로 fade-in되며 "읽어 내려가는 경험" 구현.
현재 거의 동시에 등장하는 구조를 개선.

---

## 변경 파일

| 파일 | 변경 내용 |
|------|----------|
| `src/components/pages/result/AiMessage.tsx` | delay 0.2s (현재 0.8s duration 유지) |
| `src/components/pages/result/EmotionTags.tsx` | delay 0.5s + `whileInView` 추가 |
| `src/components/pages/result/EssayCard.tsx` | delay 0.8s + `whileInView` 추가 |
| `src/components/pages/result/MediaCard.tsx` | music delay 1.1s, video 1.4s + `whileInView` |

---

## 구현 방식

`framer-motion`의 `whileInView` + `viewport={{ once: true }}`로 스크롤 진입 시 1회 등장.

```tsx
<motion.div
  initial={{ opacity: 0, y: 12 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
>
```

---

## 검증
1. 결과 페이지에서 스크롤을 내리며 각 섹션이 순서대로 등장하는지 확인
2. 빠르게 스크롤해도 애니메이션이 한 번만 실행되는지 확인
